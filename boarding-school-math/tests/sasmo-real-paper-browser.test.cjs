"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const test = require("node:test");
const { chromium } = require("playwright");
const catalog = require("../competition/sasmo-mock-catalog.js");
const session = require("../assessment/sasmo-local-paper-session.js");
const readiness = require("../assessment/sasmo-mock-readiness.js");
const privateStudio = require("../scripts/serve-private-sasmo-studio.cjs");

const root = path.resolve(__dirname, "..", "..");
let server;
let browser;
let baseUrl;
const privatePaper = process.env.GFIELD_SASMO_2019_G6_PDF;
const privatePack = process.env.GFIELD_SASMO_2019_G6_PACK;
const hasPrivatePaper = Boolean(privatePaper && fs.existsSync(privatePaper) && privatePack && fs.existsSync(privatePack));
const paper2023 = process.env.GFIELD_SASMO_2023_G6_PDF;
const pack2023 = process.env.GFIELD_SASMO_2023_G6_PACK;
const hasPrivate2023 = Boolean(paper2023 && pack2023 && fs.existsSync(paper2023) && fs.existsSync(pack2023));
const privateStudentReview = process.env.GFIELD_SASMO_2019_G6_STUDENT_REVIEW;
const privateTeacherReview = process.env.GFIELD_SASMO_2019_G6_TEACHER_REVIEW;
const hasPrivateStudio = Boolean(hasPrivatePaper && privateStudentReview && fs.existsSync(privateStudentReview) && privateTeacherReview && fs.existsSync(privateTeacherReview));

function type(file) {
  if (file.endsWith(".html")) return "text/html; charset=utf-8";
  if (file.endsWith(".css")) return "text/css; charset=utf-8";
  if (file.endsWith(".json")) return "application/json; charset=utf-8";
  return "text/javascript; charset=utf-8";
}

function verifiedPack() {
  const form = catalog.getForm("sasmo-2019-g6-baseline-a");
  return {
    schemaVersion: "gfield-private-sasmo-diagnostic-v2",
    paper: {
      programId: "sasmo",
      year: 2019,
      levelId: "G6",
      sourceType: "third-party-public-reference",
      sourcePageUrl: "https://www.k12mathcontests.com/download/sasmo/2019/primary6",
      sourceFingerprintSha256: form.sourceFingerprintSha256,
      rightsState: "private-reference-only"
    },
    items: form.items.map(function (entry, index) {
      const multipleChoice = index < 15;
      return {
        itemId: `sasmo-2019-g6-q${String(index + 1).padStart(2, "0")}`,
        sourceLocator: `private question ${index + 1}`,
        axisId: entry.axisId,
        skillId: entry.skillId,
        responseType: multipleChoice ? "multiple-choice" : "numeric-exact",
        primaryErrorType: "reasoning-error",
        answerProof: { answerProof: "published-solution-plus-independent", publishedSolutionLocator: `private solution ${index + 1}`, independentSolveMethod: "independent check", independentSolveConfirmed: true },
        privateScoring: { answerKind: multipleChoice ? "option-id" : "numeric-exact", answerValue: multipleChoice ? "B" : String(index + 1) }
      };
    })
  };
}

function syntheticPublicPack(formId) {
  const form = catalog.getForm(formId);
  const round = catalog.roundInfo(form.year);
  return {
    schemaVersion: session.PACK_SCHEMA_VERSION,
    paper: {
      programId: "sasmo", year: form.year, levelId: "G6", sourceType: "verified-private-reference",
      sourcePageUrl: "https://example.invalid/synthetic-sasmo-paper.pdf",
      sourceFingerprintSha256: form.sourceFingerprintSha256, rightsState: "private-reference-only"
    },
    items: form.items.map(function (entry, index) {
      const multipleChoice = index < 15;
      return {
        itemId: `sasmo-${form.year}-g6-q${String(index + 1).padStart(2, "0")}`,
        sourceLocator: form.year === 2020 ? `p. ${round.questionPages[index]}, Q${index + 1}` : `synthetic question ${index + 1}`,
        axisId: entry.axisId, skillId: entry.skillId,
        responseType: multipleChoice ? "multiple-choice" : "numeric-exact",
        primaryErrorType: "reasoning-error",
        answerProof: form.year === 2020
          ? { answerProof: "publisher-solution-transcription", publishedSolutionLocator: `p. ${round.solutionPages[index]}, Q${index + 1}` }
          : { answerProof: "printed-key-transcription", printedKeyLocator: `synthetic key Q${index + 1}`, correctionVerified: index + 1 === 22 },
        privateScoring: { answerKind: multipleChoice ? "option-id" : "numeric-exact", answerValue: multipleChoice ? "B" : String(index + 1) }
      };
    })
  };
}

function syntheticEvidence(formId, wrongNumbers, blankNumbers) {
  const pack = formId === session.FORM_ID ? verifiedPack() : syntheticPublicPack(formId);
  const responses = pack.items.map(function (item) { return item.privateScoring.answerValue; });
  (wrongNumbers || []).forEach(function (number) {
    const index = number - 1;
    responses[index] = index < 15 ? pack.items[index].privateScoring.answerValue === "A" ? "B" : "A" : "0";
  });
  (blankNumbers || []).forEach(function (number) { responses[number - 1] = ""; });
  return session.analyze(pack, responses, { catalog, readiness }).localEvidence;
}

test.before(async function () {
  server = http.createServer(function (request, response) {
    const file = path.resolve(root, `.${decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname)}`);
    if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { response.writeHead(404); response.end(); return; }
    response.writeHead(200, { "content-type": type(file) });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise(function (resolve) { server.listen(0, "127.0.0.1", resolve); });
  baseUrl = process.env.GFIELD_SASMO_QA_ORIGIN
    ? new URL("/boarding-school-math/", process.env.GFIELD_SASMO_QA_ORIGIN).href
    : `http://127.0.0.1:${server.address().port}/boarding-school-math/`;
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE || undefined });
});

test.after(async function () {
  await browser.close();
  await new Promise(function (resolve) { server.close(resolve); });
});

test("worked steps can turn PDF pages and show only the current calculation", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 }, reducedMotion: "reduce" });
  try {
    await page.route("**/competition/sasmo-worked-review.js?*", route => route.fulfill({
      contentType: "text/javascript",
      body: `
        const text = { ko: "도형", en: "Diagram", "zh-Hans": "图" };
        const next = { ko: "다음 쪽 도형", en: "Diagram on the next page", "zh-Hans": "下一页的图" };
        window.GFIELDSASMOWorkedReview = { 2022: { 3: {
          title: text, hint: text, crop: [10, 10, 85, 85],
          steps: [
            { page: 2, title: next, text: next, marks: ["M10 10 H80"], math: ["<mn>10</mn>"] },
            { page: 2, title: next, text: next, marks: ["M10 10 H60"], math: ["<mn>20</mn>"] },
            { page: 2, title: next, text: next, marks: ["M10 10 H40"], math: ["<mn>30</mn>"], showOnlyStepMath: true }
          ],
          practice: { question: text, answer: "4" }
        } } };
      `
    }));
    await page.goto(`${baseUrl}sasmo-real-paper.html`);
    await page.evaluate(() => {
      const board = window.GFIELDSASMOPaperBoard.create(document.getElementById("paper-board"), "ko");
      board.open({
        year: 2022,
        pdf: {
          async getPage(number) {
            return {
              getViewport() { return {}; },
              render({ canvasContext }) {
                canvasContext.fillStyle = number === 1 ? "#ff0000" : "#0000ff";
                canvasContext.fillRect(0, 0, canvasContext.canvas.width, canvasContext.canvas.height);
                return { promise: Promise.resolve(), cancel() {} };
              }
            };
          }
        },
        page: () => 1, answer: () => "A", printedKey: () => false
      }, 3);
    });
    const board = page.locator("#paper-board");
    const stage = name => board.locator(`[data-board="${name}"]`);
    const pixel = () => stage("canvas").evaluate(canvas => Array.from(canvas.getContext("2d").getImageData(0, 0, 1, 1).data));
    await stage("source").waitFor();
    assert.deepEqual(await pixel(), [255, 0, 0, 255]);
    assert.match(await stage("count").innerText(), /원본 1쪽/);
    await stage("next").click();
    await stage("source").waitFor();
    assert.deepEqual(await pixel(), [0, 0, 255, 255]);
    const highlight = stage("marks").locator("path");
    assert.equal(await highlight.count(), 1);
    assert.equal(await highlight.evaluate(path => getComputedStyle(path).strokeDasharray), "none");
    await board.getByRole("button", { name: "English", exact: true }).click();
    assert.match(await stage("count").innerText(), /Paper page 2/);
    assert.equal(await stage("step-text").innerText(), "Diagram on the next page");
    assert.deepEqual(await stage("ink").locator("math").allTextContents(), ["10"]);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await stage("next").click();
    await highlight.waitFor({ state: "attached" });
    assert.equal(await highlight.evaluate(async path => {
      await Promise.all(path.getAnimations().map(animation => animation.finished));
      return getComputedStyle(path).strokeDasharray;
    }), "none");
    assert.deepEqual(await stage("ink").locator("math").allTextContents(), ["10", "20"]);
    await stage("next").click();
    assert.deepEqual(await stage("ink").locator("math").allTextContents(), ["30"]);
    await stage("previous").click();
    assert.deepEqual(await stage("ink").locator("math").allTextContents(), ["10", "20"]);
    await stage("previous").click();
    await stage("previous").click();
    await stage("source").waitFor();
    assert.deepEqual(await pixel(), [255, 0, 0, 255]);
    assert.match(await stage("count").innerText(), /Paper page 1/);
  } finally { await page.close(); }
});

test("public SASMO history opens only a saved queued question after both synthetic files match", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", function (error) { pageErrors.push(error.message); });
  const legacy = JSON.parse(JSON.stringify(syntheticEvidence(session.FORM_ID, [], [])));
  legacy.schemaVersion = "gfield-competition-evidence-v1";
  delete legacy.reviewQueue;
  const evidence2020 = syntheticEvidence("sasmo-2020-g6-local-a", [1, 16], [3]);
  const evidence2023 = syntheticEvidence("sasmo-2023-g6-local-a", [2], [4]);
  const attempts = [legacy, evidence2020, evidence2023];
  const digestTable = Object.fromEntries(catalog.availableFor("G6").map(function (form) {
    return [form.year, { source: form.sourceFingerprintSha256, pack: form.packFingerprintSha256 }];
  }));
  const externalRequests = [];
  page.on("request", function (request) {
    if (new URL(request.url()).origin !== new URL(baseUrl).origin) externalRequests.push(request.url());
  });
  await page.addInitScript(function (fixture) {
    if (!sessionStorage.getItem("sasmo-history-fixture-initialised")) {
      localStorage.setItem("gmap-local-learning-record-v1:competition-first-attempts-v2", JSON.stringify({
        schemaVersion: "gfield-competition-first-attempts-v2", programId: "sasmo", attempts: fixture.attempts
      }));
      sessionStorage.setItem("sasmo-history-fixture-initialised", "1");
    }
    const nativeDigest = crypto.subtle.digest.bind(crypto.subtle);
    function digestBuffer(hex) {
      return Uint8Array.from(hex.match(/.{2}/g), function (byte) { return parseInt(byte, 16); }).buffer;
    }
    Object.defineProperty(crypto.subtle, "digest", {
      configurable: true,
      value: async function (algorithm, input) {
        const bytes = input instanceof ArrayBuffer ? new Uint8Array(input) : new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
        const text = new TextDecoder().decode(bytes);
        const pdfMatch = /^%PDF-SYNTHETIC:(\d{4})$/.exec(text);
        if (pdfMatch && fixture.digests[pdfMatch[1]]) return digestBuffer(fixture.digests[pdfMatch[1]].source);
        if (text.startsWith("{")) {
          try {
            const value = JSON.parse(text);
            const year = String(value.paper?.year || "");
            if (value.schemaVersion === "gfield-private-sasmo-diagnostic-v2" && fixture.digests[year]) return digestBuffer(fixture.digests[year].pack);
          } catch (_error) {}
        }
        return nativeDigest(algorithm, input);
      }
    });
  }, { attempts, digests: digestTable });
  await page.route("**/vendor/pdfjs/pdf.min.js?*", function (route) {
    route.fulfill({
      contentType: "text/javascript",
      body: `window.pdfjsLib = {
        GlobalWorkerOptions: {},
        getDocument: function () {
          return { promise: Promise.resolve({
            numPages: 20,
            async getPage(number) {
              return {
                getViewport: function ({ scale }) { return { width: 600 * scale, height: 800 * scale }; },
                render: function () { return { promise: Promise.resolve(), cancel: function () {} }; }
              };
            },
            destroy: async function () {}
          }) };
        }
      };`
    });
  });

  try {
    await page.goto(`${baseUrl}sasmo-real-paper.html?year=2023&locale=zh-Hans`, { waitUntil: "networkidle" });
    assert.equal(await page.locator("#paper-history").isVisible(), true);
    const oldRound = page.locator('.paper-history-record[data-year="2019"]');
    assert.match(await oldRound.innerText(), /70 \/ 70/);
    assert.equal(await oldRound.locator(".paper-history-queue").count(), 0);
    const recentCounts = await page.locator('.paper-history-record[data-year="2020"] .paper-history-counts').innerText();
    assert.match(recentCounts, /答错 2题/u);
    assert.match(recentCounts, /未作答 1题/u);
    await page.locator('.paper-history-record[data-year="2020"] > summary').click();
    const crossRound = page.locator('.paper-history-record[data-year="2020"] a[href*="reviewQuestion=1&locale"]');
    assert.equal(await crossRound.count(), 1);
    const targetUrl = new URL(await crossRound.getAttribute("href"), page.url());
    assert.equal(targetUrl.searchParams.get("year"), "2020");
    assert.equal(targetUrl.searchParams.get("reviewQuestion"), "1");
    assert.equal(targetUrl.searchParams.get("locale"), "zh-Hans");
    await crossRound.click();
    await page.waitForURL(/year=2020.*locale=zh-Hans/u);
    await page.waitForFunction(function () { return document.activeElement?.id === "paper-file"; });
    assert.match(await page.locator("#answer-status").innerText(), /第1题/);
    assert.equal(await page.locator("#score-button").isDisabled(), true);

    await page.locator("#paper-file").setInputFiles({ name: "wrong-round.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-SYNTHETIC:2023") });
    await page.waitForTimeout(300);
    const wrongPaperState = await page.evaluate(function () {
      return { file: document.getElementById("paper-file").files.length, label: document.getElementById("paper-file-name").innerText, state: document.getElementById("source-state").dataset.state, empty: document.getElementById("paper-empty").innerText };
    });
    assert.match(wrongPaperState.label, /원본 불일치|文件不匹配/u, JSON.stringify({ wrongPaperState, pageErrors }));
    assert.equal(await page.locator("#paper-board").isVisible(), false);
    await page.locator("#paper-file").setInputFiles({ name: "synthetic-2020.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-SYNTHETIC:2020") });
    await page.locator("#source-state[data-state=waiting]").waitFor();
    await page.waitForFunction(function () { return document.activeElement?.id === "pack-file"; });
    const wrongPack = syntheticPublicPack("sasmo-2023-g6-local-a");
    await page.locator("#pack-file").setInputFiles({ name: "wrong-round.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(wrongPack)) });
    await page.locator("#source-state[data-state=error]").waitFor();
    assert.equal(await page.locator("#paper-board").isVisible(), false);
    const pack2020 = syntheticPublicPack("sasmo-2020-g6-local-a");
    await page.locator("#pack-file").setInputFiles({ name: "synthetic-2020.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(pack2020)) });
    const board = page.locator("#paper-board");
    await board.waitFor({ state: "visible" });
    assert.equal(await board.getAttribute("data-question"), "1");
    assert.equal(await board.locator('[data-board="answer"]').isHidden(), true);
    assert.equal(await page.locator("#results").isHidden(), true);
    assert.equal(await page.locator("#score-button").isEnabled(), true);
    await board.locator('[data-board="close"]').click();
    await board.waitFor({ state: "hidden" });
    await page.waitForFunction(function () { return document.activeElement.matches(".paper-history-record[data-year='2020'] > summary"); });

    await page.locator('.paper-history-record[data-year="2020"] > summary').click();
    await page.locator("input[name=q17]").fill("123");
    const beforeSameRound = page.url();
    await page.locator('.paper-history-record[data-year="2020"] button').filter({ hasText: "3" }).click();
    await board.waitFor({ state: "visible" });
    assert.equal(await board.getAttribute("data-question"), "3");
    assert.equal(page.url(), beforeSameRound);
    await board.locator('[data-board="close"]').click();
    assert.equal(await page.locator("input[name=q17]").inputValue(), "123");
    assert.equal(await page.locator("#pdf-stage").isVisible(), true);

    await page.locator('label:has(input[name=q1][value="C"])').click();
    await page.locator("input[name=q17]").fill("123/");
    const savedBeforeReload = await page.evaluate(() => localStorage.getItem("gmap-local-learning-record-v1:competition-first-attempts-v2"));
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await page.locator("input[name=q17]").inputValue(), "");
    assert.equal(await page.locator("#score-button").isDisabled(), true);
    await page.locator("#pack-file").setInputFiles({ name: "synthetic-2020.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(pack2020)) });
    assert.equal(await page.locator("input[name=q17]").inputValue(), "");
    await page.locator("#paper-file").setInputFiles({ name: "synthetic-2020.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-SYNTHETIC:2020") });
    await page.locator("#source-state[data-state=ready]").waitFor();
    assert.equal(await page.locator('input[name=q1][value="C"]').isChecked(), true);
    assert.equal(await page.locator("input[name=q17]").inputValue(), "123/");
    assert.equal(await page.evaluate(() => localStorage.getItem("gmap-local-learning-record-v1:competition-first-attempts-v2")), savedBeforeReload);

    const plan = await context.newPage();
    await plan.goto(`${baseUrl}learning-plan.html?goal=sasmo-primary6&audience=teacher&locale=zh-Hans`, { waitUntil: "networkidle" });
    assert.equal(await plan.locator("#review-queue").isVisible(), true);
    assert.equal(await plan.locator(".review-item a").count(), 2);
    const planHref = new URL(await plan.locator(".review-item a").first().getAttribute("href"), plan.url());
    assert.equal(planHref.searchParams.get("year"), "2023");
    assert.ok(planHref.searchParams.has("reviewQuestion"));
    assert.equal(planHref.searchParams.get("locale"), "zh-Hans");
    assert.equal(planHref.searchParams.get("audience"), "teacher");
    assert.equal(planHref.searchParams.has("token"), false);
    await plan.close();

    page.once("dialog", dialog => dialog.accept());
    await page.locator("#clear-session").click();
    assert.equal(await page.locator("#paper-history").isHidden(), true);
    assert.equal(new URL(page.url()).searchParams.has("reviewQuestion"), false);
    assert.equal(await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-first-attempts-v2"); }), null);
    await page.locator("#paper-file").setInputFiles({ name: "synthetic-2020.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-SYNTHETIC:2020") });
    await page.locator("#pack-file").setInputFiles({ name: "synthetic-2020.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(pack2020)) });
    await page.locator("#source-state[data-state=ready]").waitFor();
    assert.equal(await page.locator('input[name=q1][value="C"]').isChecked(), false);
    assert.equal(await page.locator("input[name=q17]").inputValue(), "");
    await page.goto(`${baseUrl}sasmo-real-paper.html?year=2023&reviewQuestion=1&locale=zh-Hans`, { waitUntil: "networkidle" });
    assert.equal(await page.locator("#paper-board").isVisible(), false);
    assert.equal(new URL(page.url()).searchParams.has("reviewQuestion"), false);
    assert.deepEqual(externalRequests, []);
  } finally {
    await context.close();
  }
});

test("a verified local paper scores in-browser, stores only answer-safe evidence, and drives the learning plan", { skip: !hasPrivatePaper }, async function () {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${baseUrl}sasmo-real-paper.html`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#score-button").isDisabled(), true);
  const pack = JSON.parse(fs.readFileSync(privatePack, "utf8"));
  await page.locator("#pack-file").setInputFiles(privatePack);
  assert.equal(await page.locator("#score-button").isDisabled(), true);
  await page.locator("#paper-file").setInputFiles(privatePaper);
  await page.locator("#source-state[data-state=ready]").waitFor();
  assert.match(await page.locator(".intro-copy").innerText(), /제3자 공개 보관본/);
  assert.match(await page.locator("#source-state p").innerText(), /제3자 공개 보관본의 파일 지문/);
  assert.equal(await page.locator("#paper-empty").isVisible(), false);
  assert.equal(await page.locator("#pdf-stage").isVisible(), true);
  assert.equal(await page.locator("#score-button").isEnabled(), true);
  for (let number = 1; number <= 15; number += 1) await page.locator(`label:has(input[name=q${number}][value=${pack.items[number - 1].privateScoring.answerValue}])`).click();
  for (let number = 16; number <= 25; number += 1) await page.locator(`input[name=q${number}]`).fill(pack.items[number - 1].privateScoring.answerValue);
  await page.locator("#score-button").click();
  await page.locator("#results:not([hidden])").waitFor();
  assert.equal(await page.locator("#raw-score").innerText(), "70");
  assert.equal(await page.locator("#section-score-summary").innerText(), "A영역 30 / 30 · B영역 40 / 40");
  assert.equal(await page.locator("#priority-title").innerText(), "영역별 자동 처방은 검수 대기 중입니다.");
  assert.match(await page.locator("#axis-boundary").innerText(), /나머지 21문항/);
  assert.match(await page.locator("#axis-boundary").innerText(), /자동 약점 처방에는 사용하지 않습니다/);
  assert.equal(await page.locator(".axis-card").filter({ hasText: "규칙과 대수" }).locator("header span").innerText(), "2 / 2");
  assert.match(await page.locator(".question-chip").nth(8).textContent(), /표현 해석 검수 필요 · 영역 진단 제외/);
  assert.match(await page.locator(".question-chip").nth(14).textContent(), /문항 규칙 검수 필요 · 영역 진단 제외/);
  assert.match(await page.locator(".question-chip").nth(18).textContent(), /점수만 반영 · 영역 진단 제외/);
  assert.match(await page.locator(".question-chip").nth(20).textContent(), /0 포함 범위 검수 필요 · 영역 진단 제외/);
  assert.match(await page.locator(".prediction-boundary").innerText(), /최초 응시 1\/3회 기록/);
  assert.equal(await page.locator(".axis-card").count(), 6);
  assert.equal(await page.locator(".question-chip").count(), 25);
  assert.equal(await page.locator(".question-chip.has-review-link").count(), 0);
  assert.match(await page.locator(".question-chip").nth(0).textContent(), /Section A · 객관식 · 배점 2점 · 이번 득점 \+2점/u);
  assert.match(await page.locator(".question-chip").nth(0).textContent(), /영역 가분류 · .* · 검수 중/u);
  assert.match(await page.locator(".question-chip").nth(0).textContent(), /풀이 방법을 한 문장으로 설명해 보세요/u);
  assert.doesNotMatch(await page.locator("body").innerHTML(), /answerValue|privateScoring|publishedSolutionLocator/u);
  const saved = await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-evidence"); });
  assert.ok(saved);
  const parsed = JSON.parse(saved);
  assert.equal(parsed.schemaVersion, "gfield-competition-evidence-v6");
  assert.deepEqual(parsed.reviewQueue, []);
  assert.equal(parsed.axes.reduce(function (total, axis) { return total + axis.itemCount; }, 0), 25);
  assert.equal(parsed.diagnosticAxes.reduce(function (total, axis) { return total + axis.itemCount; }, 0), 21);
  assert.deepEqual(parsed.diagnosticExcludedQuestionNumbers, [9, 15, 19, 21]);
  assert.deepEqual(parsed.scoreOnlyQuestionNumbers, [19]);
  assert.deepEqual(parsed.reviewRequiredQuestionNumbers, [9, 15, 21]);
  assert.equal(parsed.priorityAxis, null);
  assert.doesNotMatch(saved, /answerValue|sourceLocator|privateScoring|publishedSolutionLocator/);
  const firstSeries = await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-first-attempts-v2"); });
  assert.ok(firstSeries);
  assert.doesNotMatch(firstSeries, /answerValue|sourceLocator|privateScoring|publishedSolutionLocator|sourcePageUrl/);
  const wrongNineteen = pack.items[18].privateScoring.answerValue === "0" ? "1" : "0";
  await page.locator("input[name=q19]").fill(wrongNineteen);
  await page.locator("#score-button").click();
  assert.equal(await page.locator("#raw-score").innerText(), "66");
  assert.equal(await page.locator("#section-score-summary").innerText(), "A영역 30 / 30 · B영역 36 / 40");
  assert.match(await page.locator(".question-chip").nth(18).textContent(), /Section B · 단답형 · 배점 4점 · 이번 득점 0점/u);
  assert.match(await page.locator(".question-chip").nth(18).textContent(), /점수에는 반영되지만 강점·약점 판단에는 사용하지 않습니다/u);
  assert.equal(await page.locator(".axis-card").filter({ hasText: "규칙과 대수" }).locator("header span").innerText(), "2 / 2");
  assert.equal(await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-first-attempts-v2"); }), firstSeries);
  await page.locator("input[name=q19]").fill(pack.items[18].privateScoring.answerValue);
  const wrongTwentyOne = pack.items[20].privateScoring.answerValue === "0" ? "1" : "0";
  await page.locator("input[name=q21]").fill(wrongTwentyOne);
  await page.locator("#score-button").click();
  assert.equal(await page.locator("#raw-score").innerText(), "66");
  assert.equal(await page.locator(".axis-card").filter({ hasText: "조합과 논리" }).locator("header span").innerText(), "3 / 3");
  assert.equal(await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-first-attempts-v2"); }), firstSeries);
  await page.locator("input[name=q21]").fill(pack.items[20].privateScoring.answerValue);
  const wrongFifteen = pack.items[14].privateScoring.answerValue === "A" ? "B" : "A";
  await page.locator(`label:has(input[name=q15][value=${wrongFifteen}])`).click();
  await page.locator("#score-button").click();
  assert.equal(await page.locator("#raw-score").innerText(), "67");
  assert.match(await page.locator(".question-chip").nth(14).textContent(), /Section A · 객관식 · 배점 2점 · 이번 득점 −1점/u);
  assert.equal(await page.locator(".axis-card").filter({ hasText: "규칙과 대수" }).locator("header span").innerText(), "2 / 2");
  await page.locator(`label:has(input[name=q15][value=${pack.items[14].privateScoring.answerValue}])`).click();
  const wrongLetter = pack.items[0].privateScoring.answerValue === "A" ? "B" : "A";
  await page.locator(`label:has(input[name=q1][value=${wrongLetter}])`).click();
  await page.locator("#score-button").click();
  assert.equal(await page.locator("#raw-score").innerText(), "67");
  assert.match(await page.locator(".question-chip").nth(0).textContent(), /처음 막힌 단계를 표시하세요/u);
  assert.match(await page.locator(".prediction-boundary").innerText(), /다시 풀었습니다/);
  assert.equal(await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-first-attempts-v2"); }), firstSeries);
  await page.locator("#paper-file").setInputFiles([]);
  assert.equal(await page.locator("#score-button").isDisabled(), true);
  assert.equal(await page.locator("#paper-empty").isVisible(), true);
  assert.equal(await page.locator("#pdf-stage").isVisible(), false);
  await page.locator("#plan-link").click();
  await page.waitForURL(/learning-plan\.html/);
  assert.equal(await page.locator("#plan-state").innerText(), "기출 점수 연결");
  assert.match(await page.locator("#prediction-copy").innerText(), /실제 점수 70 \/ 70/);
  assert.match(await page.locator("#prediction-copy").innerText(), /영역 판정 재검수 중/);
  assert.equal(await page.locator("#review-queue").isHidden(), true);
  await context.close();
});

test("a mixed first attempt carries only its neutral review queue into the learning plan", { skip: !hasPrivatePaper }, async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
  const page = await context.newPage();
  const pack = JSON.parse(fs.readFileSync(privatePack, "utf8"));
  await page.goto(`${baseUrl}sasmo-real-paper.html`, { waitUntil: "networkidle" });
  await page.locator("#pack-file").setInputFiles(privatePack);
  await page.locator("#paper-file").setInputFiles(privatePaper);
  await page.locator("#source-state[data-state=ready]").waitFor();
  for (let number = 1; number <= 15; number += 1) {
    if (number === 2) continue;
    const answer = number === 1
      ? pack.items[0].privateScoring.answerValue === "A" ? "B" : "A"
      : pack.items[number - 1].privateScoring.answerValue;
    await page.locator(`label:has(input[name=q${number}][value=${answer}])`).click();
  }
  for (let number = 16; number <= 25; number += 1) {
    const answer = number === 16
      ? pack.items[15].privateScoring.answerValue === "0" ? "1" : "0"
      : pack.items[number - 1].privateScoring.answerValue;
    await page.locator(`input[name=q${number}]`).fill(answer);
  }
  await page.locator("#score-button").click();
  await page.locator("#results:not([hidden])").waitFor();
  assert.equal(await page.locator("#raw-score").innerText(), "61");
  assert.equal(await page.locator("#section-score-summary").innerText(), "A영역 25 / 30 · B영역 36 / 40");
  const saved = JSON.parse(await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-evidence"); }));
  assert.equal(saved.schemaVersion, "gfield-competition-evidence-v6");
  assert.deepEqual(saved.reviewQueue, [
    { questionNumber: 1, sectionId: "A", outcome: "incorrect", pointsEarned: -1, diagnosticEligibility: "eligible", reviewCommentCode: "locate-first-divergence" },
    { questionNumber: 2, sectionId: "A", outcome: "blank", pointsEarned: 0, diagnosticEligibility: "eligible", reviewCommentCode: "identify-starting-barrier" },
    { questionNumber: 16, sectionId: "B", outcome: "incorrect", pointsEarned: 0, diagnosticEligibility: "eligible", reviewCommentCode: "locate-first-divergence" }
  ]);
  assert.doesNotMatch(JSON.stringify(saved.reviewQueue), /answer|axis|skill|error|source|locator/i);
  await page.locator("#plan-link").click();
  await page.waitForURL(/learning-plan\.html/u);
  assert.equal(await page.locator("#review-queue-title").innerText(), "최초 응시 다시 보기 3문항");
  assert.equal(await page.locator("#review-queue-list li").count(), 3);
  assert.match(await page.locator("#review-queue-copy").innerText(), /약점 영역을 판정한 목록이 아닙니다/u);
  assert.equal(await page.locator("#priority-legend").innerText(), "영역 판정 전 직접 선택할 학습 영역");
  assert.deepEqual(await page.evaluate(function () { return [document.documentElement.scrollWidth, document.documentElement.clientWidth]; }), [390, 390]);
  await context.close();
});

test("the token-gated local studio auto-connects verified files and opens the exact student lesson", { skip: !hasPrivateStudio }, async function () {
  const token = "C".repeat(32);
  const studio = privateStudio.createPrivateSasmoStudio({
    repositoryRoot: root,
    token,
    paperFile: privatePaper,
    packFile: privatePack,
    studentReviewFile: privateStudentReview,
    teacherReviewFile: privateTeacherReview
  });
  await new Promise(function (resolve) { studio.server.listen(0, privateStudio.HOST, resolve); });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  try {
    const studioUrl = `http://${privateStudio.HOST}:${studio.server.address().port}/boarding-school-math/sasmo-real-paper.html?runtime=local-private&token=${token}&audience=student`;
    await page.goto(studioUrl, { waitUntil: "networkidle" });
    await page.locator("#source-state[data-state=ready]").waitFor();
    assert.equal(await page.locator("body").getAttribute("data-audience"), "student");
    assert.equal(await page.locator("#paper-file").isDisabled(), true);
    assert.equal(await page.locator("#pack-file").isDisabled(), true);
    assert.equal(await page.locator("#runtime-note").isVisible(), true);
    assert.match(await page.locator("#source-state").innerText(), /문항별 복습의 검증값/u);

    const pack = JSON.parse(fs.readFileSync(privatePack, "utf8"));
    for (let number = 1; number <= 15; number += 1) await page.locator(`label:has(input[name=q${number}][value=${pack.items[number - 1].privateScoring.answerValue}])`).click();
    for (let number = 16; number <= 25; number += 1) await page.locator(`input[name=q${number}]`).fill(pack.items[number - 1].privateScoring.answerValue);
    await page.locator("#score-button").click();
    await page.locator("#results:not([hidden])").waitFor();
    await page.locator("#question-review-summary").click();
    assert.equal(await page.locator(".question-chip.has-review-link").count(), 25);
    const href = await page.locator('.question-chip.has-review-link[href*="q=6"]').getAttribute("href");
    assert.ok(href);
    assert.match(href, new RegExp(`/__gfield_private/${token}/review/student\\.html\\?q=6$`, "u"));
    assert.doesNotMatch(href, /(?:[A-Za-z]:\\|file:\/\/)/u);

    const review = await context.newPage();
    await review.goto(href, { waitUntil: "load" });
    assert.equal(await review.locator('.lesson[data-item="6"]').isVisible(), true);
    assert.equal(await review.locator(".lesson:visible").count(), 1);
    assert.equal(await review.locator('.question-link[data-go="6"]').getAttribute("aria-current"), "page");
    assert.equal(await review.locator(".teacher-note").count(), 0);
    assert.equal(new URL(review.url()).searchParams.get("q"), "6");

    const teacherPage = await context.newPage();
    await teacherPage.goto(studioUrl.replace("audience=student", "audience=teacher"), { waitUntil: "networkidle" });
    await teacherPage.locator("#source-state[data-state=ready]").waitFor();
    assert.equal(await teacherPage.locator("body").getAttribute("data-audience"), "teacher");
    assert.match(await teacherPage.locator("#question-review-summary").innerText(), /교사용/u);
    await teacherPage.locator("#score-button").click();
    await teacherPage.locator("#results:not([hidden])").waitFor();
    await teacherPage.locator("#question-review-summary").click();
    assert.match(await teacherPage.locator(".question-chip").first().innerText(), /Section A · 객관식 · 배점 2점 · 이번 득점 0점/u);
    assert.match(await teacherPage.locator(".question-chip").first().innerText(), /시간 부족인지 시작 방법을 찾지 못했는지 풀이 흔적으로 구분하세요/u);
    assert.doesNotMatch(await teacherPage.locator("body").innerHTML(), /answerValue|privateScoring|publishedSolutionLocator/u);
    const teacherHref = await teacherPage.locator('.question-chip.has-review-link[href*="q=21"]').getAttribute("href");
    assert.ok(teacherHref);
    assert.match(teacherHref, new RegExp(`/__gfield_private/${token}/review/teacher\\.html\\?q=21$`, "u"));
    const teacherReview = await context.newPage();
    await teacherReview.goto(teacherHref, { waitUntil: "load" });
    assert.equal(await teacherReview.locator('.lesson[data-item="21"]').isVisible(), true);
    assert.equal(await teacherReview.locator('.lesson[data-item="21"] .teacher-note').count(), 1);
    assert.equal(await teacherReview.locator('.lesson[data-item="21"] .review-boundary[data-review-state="review-required"]').count(), 1);
  } finally {
    await context.close();
    await new Promise(function (resolve) { studio.server.close(resolve); });
  }
});

test("the local studio carries one verified score into student and teacher learning materials", { skip: !hasPrivateStudio }, async function () {
  const token = "D".repeat(32);
  const studio = privateStudio.createPrivateSasmoStudio({
    repositoryRoot: root,
    token,
    paperFile: privatePaper,
    packFile: privatePack,
    studentReviewFile: privateStudentReview,
    teacherReviewFile: privateTeacherReview
  });
  await new Promise(function (resolve) { studio.server.listen(0, privateStudio.HOST, resolve); });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  function track(page) {
    page.on("pageerror", function (error) { errors.push(`page:${error.message}`); });
    page.on("console", function (message) { if (message.type() === "error") errors.push(`console:${message.text()}`); });
    return page;
  }
  try {
    const base = `http://${privateStudio.HOST}:${studio.server.address().port}`;
    const paper = track(await context.newPage());
    await paper.goto(`${base}/boarding-school-math/sasmo-real-paper.html?runtime=local-private&token=${token}&audience=student`, { waitUntil: "networkidle" });
    await paper.locator("#source-state[data-state=ready]").waitFor();
    const pack = JSON.parse(fs.readFileSync(privatePack, "utf8"));
    for (let number = 1; number <= 15; number += 1) await paper.locator(`label:has(input[name=q${number}][value=${pack.items[number - 1].privateScoring.answerValue}])`).click();
    for (let number = 16; number <= 25; number += 1) await paper.locator(`input[name=q${number}]`).fill(pack.items[number - 1].privateScoring.answerValue);
    await paper.locator("#score-button").click();
    await paper.locator("#results:not([hidden])").waitFor();

    const planHref = await paper.locator("#plan-link").getAttribute("href");
    assert.ok(planHref);
    const planUrl = new URL(planHref);
    assert.equal(planUrl.searchParams.get("runtime"), "local-private");
    assert.equal(planUrl.searchParams.get("token"), token);
    assert.equal(planUrl.searchParams.get("audience"), "student");

    const studentPlan = track(await context.newPage());
    await studentPlan.goto(planHref, { waitUntil: "networkidle" });
    assert.equal(await studentPlan.locator("#plan-state").innerText(), "기출 점수 연결");
    assert.equal(await studentPlan.locator("#teacher-pack").isHidden(), true);
    assert.equal(await studentPlan.locator("#teacher-grid").getByRole("link").count(), 0);
    assert.match(await studentPlan.locator("#prediction-copy").innerText(), /실제 점수 70 \/ 70/u);
    assert.match(await studentPlan.locator("#prediction-copy").innerText(), /영역 판정 재검수 중/u);
    assert.equal(await studentPlan.locator("#priority-legend").innerText(), "영역 판정 전 직접 선택할 학습 영역");
    assert.equal(await studentPlan.locator("#teacher-title").innerText(), "선택한 영역을 한 수업 세트로 엽니다.");
    const returnHref = new URL(await studentPlan.locator("#diagnostic-action").getAttribute("href"), studentPlan.url());
    assert.equal(returnHref.searchParams.get("token"), token);
    assert.equal(returnHref.searchParams.get("audience"), "student");

    const conceptHrefValue = await studentPlan.locator('#today-blocks a[href*="concept-learning.html"]').getAttribute("href");
    assert.ok(conceptHrefValue);
    const conceptHref = new URL(conceptHrefValue, studentPlan.url()).href;
    const concept = track(await context.newPage());
    await concept.goto(conceptHref, { waitUntil: "networkidle" });
    assert.match(await concept.locator(".lesson-lineage").innerText(), /6\.G\.A/u);
    const workbookHrefValue = await concept.locator('[data-clinic-action="workbook"]').getAttribute("href");
    assert.ok(workbookHrefValue);
    const workbookHref = new URL(workbookHrefValue, concept.url()).href;

    const studentWorkbook = track(await context.newPage());
    await studentWorkbook.goto(workbookHref, { waitUntil: "networkidle" });
    await studentWorkbook.locator('#print-book[data-ready="true"]').waitFor();
    assert.equal(await studentWorkbook.locator("body").getAttribute("data-audience"), "student");
    assert.equal(await studentWorkbook.locator(".book-problem").count(), 36);
    assert.equal(await studentWorkbook.locator(".teacher-key").count(), 0);

    const teacherPlanHrefValue = await studentPlan.locator("#teacher-workspace-link").getAttribute("href");
    assert.ok(teacherPlanHrefValue);
    const teacherPlanHref = new URL(teacherPlanHrefValue, studentPlan.url()).href;
    const teacherPlan = track(await context.newPage());
    await teacherPlan.goto(teacherPlanHref, { waitUntil: "networkidle" });
    assert.equal(await teacherPlan.locator("body").getAttribute("data-audience"), "teacher");
    assert.equal(await teacherPlan.locator("#teacher-pack").isVisible(), true);
    assert.equal(await teacherPlan.locator("#plan-state").innerText(), "기출 점수 연결");
    const teacherPackCopy = await teacherPlan.locator("#teacher-grid").innerText();
    assert.match(teacherPackCopy, /36문항 전체의 정답·풀이·관찰 포인트/u);
    assert.match(teacherPackCopy, /정답을 분리한 36문항 수업·독립 연습/u);
    assert.match(teacherPackCopy, /8문항 재확인/u);
    const teacherReturn = new URL(await teacherPlan.locator("#diagnostic-action").getAttribute("href"), teacherPlan.url());
    assert.equal(teacherReturn.searchParams.get("token"), token);
    assert.equal(teacherReturn.searchParams.get("audience"), "teacher");
    const teacherWorkbookHrefValue = await teacherPlan.locator("#teacher-grid a").filter({ hasText: "교사용 지도서 열기" }).getAttribute("href");
    assert.ok(teacherWorkbookHrefValue);
    const teacherWorkbookHref = new URL(teacherWorkbookHrefValue, teacherPlan.url()).href;

    const teacherWorkbook = track(await context.newPage());
    await teacherWorkbook.goto(teacherWorkbookHref, { waitUntil: "networkidle" });
    await teacherWorkbook.locator('#print-book[data-ready="true"]').waitFor();
    assert.equal(await teacherWorkbook.locator("body").getAttribute("data-audience"), "teacher");
    assert.equal(await teacherWorkbook.locator(".book-problem").count(), 36);
    assert.equal(await teacherWorkbook.locator(".teacher-key").count(), 36);
    await teacherWorkbook.locator(".book-page").nth(2).evaluate(function (page) {
      page.scrollIntoView({ block: "start" });
    });
    const [toolbarBox, lessonPageBox] = await Promise.all([
      teacherWorkbook.locator(".workbook-toolbar").boundingBox(),
      teacherWorkbook.locator(".book-page").nth(2).boundingBox()
    ]);
    assert.ok(toolbarBox && lessonPageBox);
    assert.ok(lessonPageBox.y >= toolbarBox.y + toolbarBox.height,
      `teacher workbook page starts at ${lessonPageBox.y}px under a toolbar ending at ${toolbarBox.y + toolbarBox.height}px`);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
    await new Promise(function (resolve) { studio.server.close(resolve); });
  }
});

test("the setup, OMR, and result remain usable at 390px without horizontal overflow", { skip: !hasPrivatePaper }, async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(`${baseUrl}sasmo-real-paper.html`, { waitUntil: "networkidle" });
  assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth <= window.innerWidth; }), true);
  const pack = JSON.parse(fs.readFileSync(privatePack, "utf8"));
  await page.locator("#pack-file").setInputFiles(privatePack);
  await page.locator("#paper-file").setInputFiles(privatePaper);
  await page.locator("#source-state[data-state=ready]").waitFor();
  await page.locator(`label:has(input[name=q1][value=${pack.items[0].privateScoring.answerValue}])`).click();
  await page.locator("#score-button").click();
  await page.locator("#results:not([hidden])").waitFor();
  await page.locator("#question-review-summary").click();
  assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth <= window.innerWidth; }), true);
  assert.equal(await page.locator(".choice-group label").first().evaluate(function (node) { return node.getBoundingClientRect().height >= 34; }), true);
  assert.match(await page.locator(".question-chip").nth(1).innerText(), /02 · 미응답/u);
  assert.match(await page.locator(".question-chip").nth(1).innerText(), /시간을 정해 다시 시도하고, 시작하지 못한 이유를 적으세요/u);
  const [firstCard, secondCard] = await Promise.all([
    page.locator(".question-chip").nth(0).boundingBox(),
    page.locator(".question-chip").nth(1).boundingBox()
  ]);
  assert.ok(firstCard && secondCard);
  assert.equal(Math.round(firstCard.x), Math.round(secondCard.x));
  assert.ok(firstCard.width <= 390 && secondCard.width <= 390);
  await context.close();
});

test("the score-only boundary and intro remain readable at a narrow 320px width", async function () {
  const context = await browser.newContext({ viewport: { width: 320, height: 700 } });
  const page = await context.newPage();
  await page.goto(`${baseUrl}sasmo-real-paper.html`, { waitUntil: "networkidle" });
  assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth <= window.innerWidth; }), true);
  assert.match(await page.locator(".intro-copy").innerText(), /자동 약점 처방에 사용하지 않습니다/);
  assert.equal(await page.locator(".format-facts dd").last().innerText(), "검수 중");
  await context.close();
});

test("a cleared file selection cannot be revived by an older asynchronous read", { skip: !hasPrivatePaper }, async function () {
  const page = await browser.newPage();
  await page.addInitScript(function () {
    const original = File.prototype.arrayBuffer;
    File.prototype.arrayBuffer = async function () {
      await new Promise(function (resolve) { setTimeout(resolve, 250); });
      return original.call(this);
    };
  });
  await page.goto(`${baseUrl}sasmo-real-paper.html`, { waitUntil: "networkidle" });
  await page.locator("#paper-file").setInputFiles(privatePaper);
  await page.locator("#paper-file").setInputFiles([]);
  await page.locator("#pack-file").setInputFiles(privatePack);
  await page.locator("#pack-file").setInputFiles([]);
  await page.waitForTimeout(350);
  assert.equal(await page.locator("#pdf-stage").isVisible(), false);
  assert.equal(await page.locator("#paper-empty").isVisible(), true);
  assert.equal(await page.locator("#score-button").isDisabled(), true);
  assert.equal(await page.locator("#source-state[data-state=ready]").count(), 0);
  await page.close();
});

test("a different PDF is rejected before OMR input and cannot create a real-paper record", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${baseUrl}sasmo-real-paper.html`, { waitUntil: "networkidle" });
  await page.locator("#pack-file").setInputFiles({ name: "sasmo-2019-g6-diagnostic.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(verifiedPack())) });
  await page.locator("#source-state[data-state=error]").waitFor();
  assert.match(await page.locator("#source-state").innerText(), /PACK_FINGERPRINT_MISMATCH/);
  const otherPdf = await page.pdf({ format: "A4" });
  await page.locator("#paper-file").setInputFiles({ name: "another-year.pdf", mimeType: "application/pdf", buffer: otherPdf });
  await page.locator("#paper-empty strong").filter({ hasText: "이 회차의 원본 PDF가 아닙니다." }).waitFor();
  assert.match(await page.locator("#paper-empty strong").innerText(), /원본 PDF가 아닙니다/);
  assert.equal(await page.locator("#score-button").isDisabled(), true);
  assert.equal(await page.evaluate(function () { return localStorage.getItem("gmap-local-learning-record-v1:competition-first-attempts-v2"); }), null);
  await page.close();
});

test("2023 SASMO Grade 6 imports its protected paper, scores on the 85-point scale and saves a distinct first attempt", { skip: !hasPrivate2023 }, async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  try {
    const pack = JSON.parse(fs.readFileSync(pack2023, "utf8"));
    const answers = pack.items.map(item => item.privateScoring.answerValue);
    const pageUrl = `${baseUrl}sasmo-real-paper.html?year=2023&audience=teacher`;
    await page.goto(pageUrl);
    const older = session.analyze(verifiedPack(), Array(25).fill(""), { catalog, readiness }).localEvidence;
    assert.equal(await page.evaluate(evidence => GFIELDLocalLearningRecord.storage.saveCompetitionFirstAttempt(evidence).saved, older), true);
    const score = page.locator("#score-button");
    await page.locator("#pack-file").setInputFiles(pack2023);
    assert.equal(await score.isDisabled(), true);
    await page.locator("#paper-file").setInputFiles(paper2023);
    await page.locator("#source-state[data-state=ready]").waitFor();
    assert.match(await page.locator("#page-indicator").innerText(), /1 \/ 17/);
    assert.equal(await page.locator("#format-max-score").innerText(), "85");
    for (let index = 0; index < 15; index += 1) {
      const wrong = answers[index] === "A" ? "B" : "A";
      await page.locator(`label:has(input[name=q${index + 1}][value=${wrong}])`).click();
    }
    await score.click();
    assert.equal(await page.locator("#raw-score").innerText(), "0");
    assert.match(await page.locator("#section-score-summary").innerText(), /기본 15점.*A영역 -15 \/ 30.*B영역 0 \/ 40/);
    assert.match(await page.locator(".prediction-boundary").innerText(), /최초 응시 2\/3회 기록/);
    for (const [index, answer] of answers.entries()) {
      const field = `input[name=q${index + 1}]`;
      if (index < 15) await page.locator(`label:has(${field}[value=${answer}])`).click();
      else await page.locator(field).fill(answer);
    }
    await score.click();
    assert.equal(await page.locator("#raw-score").innerText(), "85");
    assert.equal(await page.locator("#score-total").evaluate(node => getComputedStyle(node).display), "inline");
    if (process.env.GFIELD_SASMO_QA_CAPTURE) {
      await page.locator(".score-overview").screenshot({ path: process.env.GFIELD_SASMO_QA_CAPTURE });
    }
    assert.match(await page.locator(".prediction-boundary").innerText(), /저장된 최초 점수/);
    await page.locator(".teacher-evidence > summary").click();
    await page.getByRole("link", { name: "22번 정정 보기", exact: true }).click();
    assert.match(await page.locator("#page-indicator").innerText(), /17 \/ 17/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    const records = await page.evaluate(() => GFIELDLocalLearningRecord.storage.getComparableCompetitionSeries(GFIELDSASMOMockCatalog, "G6"));
    assert.deepEqual(records.map(record => [record.year, record.score.rawScore]), [[2019, 0], [2023, -15]]);
    assert.equal(records[1].diagnosticState, "taxonomy-review-pending");
    assert.doesNotMatch(JSON.stringify(records), /answerValue|privateScoring|printedKeyLocator/);
    await page.goto(`${baseUrl}learning-plan.html?goal=sasmo-primary6`);
    assert.match(await page.locator("#plan-description").innerText(), /2023 SASMO Grade 6.*0 \/ 85점/);
    assert.match(await page.locator("#diagnostic-action").getAttribute("href"), /year=2023/);
    await page.goto(pageUrl);
    await page.locator("#paper-rounds a").filter({ hasText: "2019" }).click();
    await page.waitForURL(/year=2019/);
    await page.locator("#pack-file").setInputFiles(pack2023);
    await page.locator("#source-state[data-state=error]").waitFor();
    assert.equal(await score.isDisabled(), true);
  } finally { await page.close(); }
});

const paper2020 = process.env.GFIELD_SASMO_2020_G6_PDF;
const pack2020 = process.env.GFIELD_SASMO_2020_G6_PACK;
const hasPrivate2020 = Boolean(paper2020 && pack2020 && fs.existsSync(paper2020) && fs.existsSync(pack2020));

test("2020 SASMO Grade 6 links 25 official solutions and makes the third distinct score count", { skip: !hasPrivate2020 || !hasPrivate2023 }, async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  try {
    await page.goto(`${baseUrl}sasmo-real-paper.html?year=2020`);
    const blank = Array(25).fill("");
    const newerPack = JSON.parse(fs.readFileSync(pack2023, "utf8"));
    const newerWrong = newerPack.items.map((item, index) => index < 15
      ? (item.privateScoring.answerValue === "A" ? "B" : "A")
      : "");
    const prior = [
      session.analyze(verifiedPack(), blank, { catalog, readiness }).localEvidence,
      session.analyze(newerPack, newerWrong, { catalog, readiness }).localEvidence
    ];
    assert.deepEqual(await page.evaluate(rows => rows.map(row => GFIELDLocalLearningRecord.storage.saveCompetitionFirstAttempt(row).saved), prior), [true, true]);

    const score = page.locator("#score-button");
    assert.equal(await page.getByRole("link", { name: /공식 해설 보기/ }).count(), 0);
    await page.locator("#paper-file").setInputFiles(paper2023);
    await page.getByText("원본 불일치 · 다시 선택", { exact: true }).waitFor();
    assert.equal(await score.isDisabled(), true);
    await page.locator("#pack-file").setInputFiles(pack2020);
    assert.equal(await score.isDisabled(), true);
    await page.locator("#paper-file").setInputFiles(paper2020);
    await page.locator("#source-state[data-state=ready]").waitFor();
    assert.match(await page.locator("#page-indicator").innerText(), /1 \/ 13/);
    assert.equal(await page.locator("#start-points-rule").innerText(), "기본점수 15점");

    const pack = JSON.parse(fs.readFileSync(pack2020, "utf8"));
    const answers = pack.items.map(item => item.privateScoring.answerValue);
    async function fill(questionNumber, value) {
      const field = `input[name=q${questionNumber}]`;
      if (questionNumber <= 15) await page.locator(`label:has(${field}[value=${value}])`).click();
      else await page.locator(field).fill(value);
    }
    for (const [index, answer] of answers.entries()) {
      const value = index === 0 ? (answer === "A" ? "B" : "A")
        : index === 15 ? (answer === "0" ? "1" : "0") : answer;
      await fill(index + 1, value);
    }
    await score.click();
    assert.equal(await page.locator("#raw-score").innerText(), "78");
    assert.match(await page.locator("#section-score-summary").innerText(), /기본 15점.*A영역 27 \/ 30.*B영역 36 \/ 40/);
    assert.match(await page.locator(".prediction-boundary").innerText(), /3회 기준 예상 0–72점 \/ 85점/);
    await page.locator(".teacher-evidence > summary").click();

    const publisher = "https://simcc.org/wp-content/uploads/2025/03/2020-SASMO-G6.pdf";
    const solutionPages = [14,14,14,15,15,15,16,16,16,17,18,18,18,19,19,20,20,21,22,22,23,23,24,24,25];
    const officialLinks = page.getByRole("link", { name: /공식 해설 보기/ });
    assert.deepEqual(await officialLinks.evaluateAll(links => links.map(link => link.href)), solutionPages.map(number => `${publisher}#page=${number}`));
    assert.equal(await officialLinks.first().getAttribute("target"), "_blank");
    await page.locator(".question-chip").last().getByRole("link", { name: "시험지에서 보기" }).click();
    assert.match(await page.locator("#page-indicator").innerText(), /13 \/ 13/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);

    await fill(1, answers[0]);
    await fill(16, answers[15]);
    await score.click();
    assert.equal(await page.locator("#raw-score").innerText(), "85");
    assert.match(await page.locator(".prediction-boundary").innerText(), /저장된 최초 점수/);
    const rows = await page.evaluate(() => GFIELDLocalLearningRecord.storage.getComparableCompetitionSeries(GFIELDSASMOMockCatalog, "G6"));
    assert.deepEqual(rows.map(row => [row.year, row.score.rawScore]), [[2019, 0], [2023, -15], [2020, 63]]);
    assert.equal(rows[2].diagnosticState, "taxonomy-review-pending");
    assert.equal(rows[2].priorityAxis, null);
    assert.doesNotMatch(JSON.stringify(rows), /answerValue|privateScoring|publishedSolutionLocator|sourcePageUrl/);

    await page.locator("#plan-link").click();
    await page.waitForURL(/learning-plan\.html/);
    assert.match(await page.locator("#prediction-copy").innerText(), /78 \/ 85점.*3회 기준 예상 0–72점 \/ 85점/);
    assert.match(await page.locator("#diagnostic-action").getAttribute("href"), /year=2020/);
  } finally { await page.close(); }
});

test("2020 SASMO board crops the verified paper and keeps annotations, explanation, and similar problems in sync", { skip: !hasPrivate2020 }, async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 }, reducedMotion: "reduce" });
  const paperErrors = [];
  page.on("pageerror", error => paperErrors.push(error.message));
  const captureDir = process.env.GFIELD_SASMO_BOARD_CAPTURES;
  try {
    const board = page.locator("#paper-board");
    const stage = name => board.locator(`[data-board="${name}"]`);
    await page.goto(`${baseUrl}sasmo-real-paper.html?year=2020`);
    assert.equal(await page.locator("#paper-board-links").isHidden(), true);
    await page.locator("#paper-file").setInputFiles(paper2020);
    await page.locator("#pack-file").setInputFiles(pack2020);
    await page.locator("#source-state[data-state=ready]").waitFor();
    assert.equal(await page.locator("#paper-board-links").isHidden(), true);
    await page.locator("#score-button").click();
    await page.locator("#paper-board-links").getByRole("button", { name: "16번 그림판서 열기" }).click();
    await board.locator("[data-board=source]:not([hidden])").waitFor();
    assert.equal(await board.getAttribute("data-question"), "16");
    assert.equal(await board.getAttribute("data-step"), "-1");
    assert.equal(await stage("answer").innerText(), "");
    assert.equal(await stage("marks").locator("path").count(), 0);
    const canvasSample = await stage("canvas").evaluate(canvas => {
      const image = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
      const dark = image.filter((channel, index) => index % 4 === 0 && channel < 150).length;
      return { width: canvas.width, height: canvas.height, dark };
    });
    assert.deepEqual([canvasSample.width, canvasSample.height], [775, 250]);
    assert.ok(canvasSample.dark > 150, "the crop contains rendered problem ink");
    await stage("next").click();
    assert.match(await stage("step-title").innerText(), /인수의 개수/);
    assert.equal(await stage("marks").locator("path").count(), 2);
    const firstMark = await stage("marks").locator("path").first().getAttribute("d");
    await stage("next").click();
    assert.notEqual(await stage("marks").locator("path").first().getAttribute("d"), firstMark);
    await board.getByRole("button", { name: "English", exact: true }).click();
    assert.match(await stage("step-title").innerText(), /Pair each 2 with a 3/);
    assert.equal(await board.getAttribute("data-step"), "1");
    await stage("next").click();
    assert.match(await stage("answer").innerText(), /Answer \d+/);
    await stage("practice-toggle").click();
    await stage("input").fill("3");
    await stage("check").click();
    assert.equal(await stage("feedback").getAttribute("data-result"), "retry");
    await stage("input").fill("2");
    await stage("check").click();
    assert.equal(await stage("feedback").getAttribute("data-result"), "correct");
    await stage("practice-toggle").click();
    assert.equal(await stage("answer").isVisible(), true);
    await stage("previous").click();
    assert.equal(await stage("answer").innerText(), "");

    await stage("questions").getByRole("button", { name: "Question 18", exact: true }).click();
    await board.locator("[data-board=source]:not([hidden])").waitFor();
    assert.equal(await board.getAttribute("data-step"), "-1");
    assert.deepEqual(await stage("canvas").evaluate(canvas => [canvas.width, canvas.height]), [975, 260]);
    await board.getByRole("button", { name: "中文（新加坡）", exact: true }).click();
    await stage("next").click();
    assert.match(await stage("step-title").innerText(), /分数的差/);
    assert.ok(await stage("ink").locator("mfrac").count() >= 3);
    assert.equal(await stage("marks").locator("path").count(), 2);
    await stage("next").click();
    await stage("next").click();
    assert.equal(await stage("answer").isVisible(), true);
    assert.equal(await board.evaluate(node => node.scrollWidth <= node.clientWidth), true);
    if (captureDir) await board.screenshot({ path: path.join(captureDir, "sasmo-2020-board-320.png") });
    await page.setViewportSize({ width: 740, height: 360 });
    const landscape = await board.evaluate(node => {
      const rect = selector => node.querySelector(selector).getBoundingClientRect();
      return {
        fits: node.getBoundingClientRect().bottom <= innerHeight,
        railLeft: rect("[data-board=questions]").right <= rect(".paper-board-sheet").left,
        panelRight: rect(".paper-board-sheet").right <= rect(".paper-board-copy").left,
        noHorizontalScroll: node.querySelector(".paper-board-content").scrollWidth <= node.querySelector(".paper-board-content").clientWidth,
        inkVisible: rect("[data-board=ink]").bottom <= rect(".paper-board-content").bottom
      };
    });
    assert.deepEqual(landscape, { fits: true, railLeft: true, panelRight: true, noHorizontalScroll: true, inkVisible: true });
    if (captureDir) await board.screenshot({ path: path.join(captureDir, "sasmo-2020-board-landscape.png") });
    await page.setViewportSize({ width: 1280, height: 800 });
    await board.getByRole("button", { name: "한국어", exact: true }).click();
    if (captureDir) await board.screenshot({ path: path.join(captureDir, "sasmo-2020-board-desktop.png") });
    const beforePractice = await page.evaluate(() => JSON.stringify(GFIELDLocalLearningRecord.storage.getComparableCompetitionSeries(GFIELDSASMOMockCatalog, "G6")));
    await stage("practice-toggle").click();
    await stage("numerator").fill("14");
    await stage("denominator").fill("00");
    await stage("check").click();
    assert.equal(await stage("feedback").getAttribute("data-result"), "invalid");
    await stage("denominator").fill("256");
    await stage("check").click();
    assert.equal(await stage("feedback").getAttribute("data-result"), "correct");
    await board.getByRole("button", { name: "English", exact: true }).click();
    assert.equal(await stage("numerator").inputValue(), "14");
    assert.match(await stage("feedback").innerText(), /^Correct\./);
    assert.equal(await page.evaluate(() => JSON.stringify(GFIELDLocalLearningRecord.storage.getComparableCompetitionSeries(GFIELDSASMOMockCatalog, "G6"))), beforePractice);
    await page.keyboard.press("Escape");
    assert.equal(await board.isHidden(), true);
    assert.equal(await stage("answer").innerText(), "");
    assert.deepEqual(paperErrors, []);
  } finally { await page.close(); }
});

test("2020 SASMO boards reveal the sequence, school clues, and vote comparison one step at a time", { skip: !hasPrivate2020 }, async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 }, reducedMotion: "reduce" });
  const captureDir = process.env.GFIELD_SASMO_BOARD_CAPTURES;
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));

  try {
    await page.goto(`${baseUrl}sasmo-real-paper.html?year=2020`);
    await page.locator("#paper-file").setInputFiles(paper2020);
    await page.locator("#pack-file").setInputFiles(pack2020);
    await page.locator("#source-state[data-state=ready]").waitFor();
    await page.locator("#score-button").click();
    const board = page.locator("#paper-board");
    const stage = name => board.locator(`[data-board="${name}"]`);
    const waitForCrop = () => board.locator("[data-board=source]:not([hidden])").waitFor();
    const next = async () => {
      await stage("next").click();
      await waitForCrop();
    };
    const dimensions = () => stage("canvas").evaluate(canvas => [canvas.width, canvas.height]);
    const answerField = stage("answer");
    const table = stage("table").locator("table");
    await page.locator("#paper-board-links").getByRole("button", { name: "2번 그림판서 열기", exact: true }).click();
    await waitForCrop();
    assert.deepEqual(await dimensions(), [725, 413]);
    assert.equal(await answerField.isHidden(), true);
    await next();
    assert.deepEqual(await dimensions(), [725, 143]);
    assert.equal(await stage("marks").locator("path").count(), 2);
    await next();
    assert.equal(await stage("marks").locator("path").count(), 5);
    assert.equal(await stage("ink").locator("msup").count(), 5);
    await board.getByRole("button", { name: "English", exact: true }).click();
    assert.match(await stage("step-text").innerText(), /squares/);
    await next();
    assert.match(await answerField.innerText(), /^Answer [A-E]$/);
    assert.match(await stage("ink").locator("math").last().textContent(), /92/);
    await stage("practice-toggle").click();
    await stage("input").fill("50");
    await stage("check").click();
    assert.equal(await stage("feedback").getAttribute("data-result"), "correct");
    await stage("practice-toggle").click();
    for (let i = 0; i < 3; i += 1) await stage("previous").click();
    await waitForCrop();
    assert.deepEqual(await dimensions(), [725, 413]);

    await stage("questions").getByRole("button", { name: "Question 14", exact: true }).click();
    await waitForCrop();
    assert.deepEqual(await dimensions(), [1150, 785]);
    assert.equal(await table.count(), 0);
    await next();
    assert.deepEqual(await dimensions(), [1103, 320]);
    assert.equal(await table.locator("tbody tr").count(), 5);
    assert.equal(await table.getByText("Bright", { exact: true }).count(), 2);
    assert.equal(await table.getByText("Primary 4", { exact: true }).count(), 0);
    await next();
    assert.equal(await table.getByText("Primary 4", { exact: true }).count(), 2);
    assert.equal(await table.locator("tbody tr.paper-board-table-marked").count(), 0);
    await next();
    const highlighted = table.locator("tbody tr.paper-board-table-marked");
    assert.match(await highlighted.innerText(), /Asher.*[\s\S]*Light.*[\s\S]*Primary 6/);
    assert.match(await answerField.innerText(), /^Answer [A-E]$/);
    if (captureDir) await board.screenshot({ path: path.join(captureDir, "sasmo-2020-board-q14-portrait.png") });
    await page.setViewportSize({ width: 740, height: 360 });
    assert.equal(await table.evaluate(node => node.getBoundingClientRect().bottom <= node.closest(".paper-board-content").getBoundingClientRect().bottom), true);
    assert.equal(await answerField.evaluate(node => node.getBoundingClientRect().bottom <= node.closest(".paper-board-content").getBoundingClientRect().bottom), true);
    await page.waitForFunction(() => {
      const rail = document.querySelector("#paper-board .paper-board-questions");
      const button = rail.querySelector('[aria-current="true"]').getBoundingClientRect();
      const bounds = rail.getBoundingClientRect();
      const content = rail.closest(".paper-board-content").getBoundingClientRect();
      return button.top >= Math.max(bounds.top, content.top) - 1 &&
        button.bottom <= Math.min(bounds.bottom, content.bottom) + 1;
    }, undefined, { timeout: 1500 });
    if (captureDir) await board.screenshot({ path: path.join(captureDir, "sasmo-2020-board-q14-landscape.png") });
    await stage("practice-toggle").click();
    assert.equal(await stage("practice-clues").locator("li").count(), 4);
    const choices = stage("choices-field");
    assert.equal(await choices.getByRole("radio").count(), 6);
    await choices.getByText("C", { exact: true }).click();
    await stage("check").click();
    assert.equal(await stage("feedback").getAttribute("data-result"), "retry");
    await choices.getByText("D", { exact: true }).click();
    await stage("check").click();
    assert.equal(await stage("feedback").getAttribute("data-result"), "correct");
    await board.getByRole("button", { name: "中文（新加坡）", exact: true }).click();
    assert.equal(await choices.getByRole("radio", { name: "D", exact: true }).isChecked(), true);
    assert.match(await stage("feedback").innerText(), /答对了/);
    await stage("practice-toggle").click();

    await stage("questions").getByRole("button", { name: "第22题", exact: true }).click();
    await waitForCrop();
    assert.equal(await stage("questions").locator("[aria-current=true]").evaluate(node => node.getBoundingClientRect().bottom <= node.closest(".paper-board-content").getBoundingClientRect().bottom + 1), true);
    assert.equal(await table.count(), 0);
    await next();
    assert.match(await stage("ink").innerText(), /100/);
    await next();
    assert.equal(await table.locator("tbody tr").count(), 1);
    assert.match(await table.locator("tbody tr").first().innerText(), /同票[\s\S]*134[\s\S]*134/);
    assert.equal(await answerField.isHidden(), true);
    await next();
    assert.equal(await table.locator("tbody tr").count(), 2);
    assert.match(await table.locator("tbody tr.paper-board-table-marked").innerText(), /胜出[\s\S]*135[\s\S]*133/);
    if (captureDir) await board.screenshot({ path: path.join(captureDir, "sasmo-2020-board-q22-landscape.png") });
    await page.setViewportSize({ width: 1280, height: 800 });
    await board.getByRole("button", { name: "한국어", exact: true }).click();
    if (captureDir) await board.screenshot({ path: path.join(captureDir, "sasmo-2020-board-q22-desktop.png") });
    await stage("practice-toggle").click();
    await stage("input").fill("101");
    await stage("check").click();
    assert.equal(await stage("feedback").getAttribute("data-result"), "retry");
    await stage("input").fill("29");
    await stage("check").click();
    assert.equal(await stage("feedback").getAttribute("data-result"), "correct");
    await page.keyboard.press("Escape");
    assert.equal(await board.isHidden(), true);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});

test("2020 SASMO boards handle four more arithmetic lessons from the result list", { skip: !hasPrivate2020 }, async function () {
  const page = await browser.newPage({ viewport: { width: 740, height: 360 }, reducedMotion: "reduce" });
  const captureDir = process.env.GFIELD_SASMO_BOARD_CAPTURES;
  const pack = JSON.parse(fs.readFileSync(pack2020, "utf8"));
  try {
    await page.goto(`${baseUrl}sasmo-real-paper.html?year=2020`);
    await page.locator("#paper-file").setInputFiles(paper2020);
    await page.locator("#pack-file").setInputFiles(pack2020);
    await page.locator("#source-state[data-state=ready]").waitFor();
    await page.locator("#score-button").click();
    const links = page.locator("#paper-board-links");
    assert.deepEqual(await links.getByRole("button").allTextContents(), Array.from({ length: 25 }, (_, index) => (index + 1) + "번"));

    const board = page.locator("#paper-board");
    const stage = name => board.locator(`[data-board="${name}"]`);
    const waitForCrop = () => board.locator("[data-board=source]:not([hidden])").waitFor();
    const cases = [
      { number: 1, width: 925, ink: "1", practice: "16" },
      { number: 3, width: 1150, ink: "4", practice: "23" },
      { number: 8, width: 998, ink: "9", practice: "6" },
      { number: 12, width: 1155, ink: "2", practice: "3" }
    ];
    for (const row of cases) {
      await links.getByRole("button", { name: `${row.number}번 그림판서 열기`, exact: true }).click();
      await waitForCrop();
      assert.equal(await stage("canvas").evaluate(canvas => canvas.width), row.width);
      assert.equal(await stage("answer").isHidden(), true);
      for (let step = 0; step < 3; step += 1) {
        await stage("next").click();
        await waitForCrop();
        assert.ok(await stage("marks").locator("path").count() > 0);
        if (row.number === 3 && step === 1) {
          assert.equal(await stage("table").locator("tbody tr").count(), 3);
          assert.match(await stage("table").innerText(), /12 → 15/);
          if (captureDir) await board.screenshot({ path: path.join(captureDir, "sasmo-2020-board-q03-landscape.png") });
        }
      }
      const answer = pack.items[row.number - 1].privateScoring.answerValue;
      assert.equal(await stage("answer").innerText(), `정답 ${answer}`);
      assert.ok((await stage("ink").locator("math").last().textContent()).endsWith(row.ink));
      const contentFits = await board.evaluate(node => {
        const content = node.querySelector(".paper-board-content");
        return content.scrollWidth <= content.clientWidth;
      });
      assert.equal(contentFits, true);
      await stage("practice-toggle").click();
      await stage("input").fill(row.practice);
      await stage("check").click();
      assert.equal(await stage("feedback").getAttribute("data-result"), "correct");
      await page.keyboard.press("Escape");
      assert.equal(await board.isHidden(), true);
    }
  } finally { await page.close(); }
});

test("2020 SASMO boards align seven original crops with explanations and similar problems", { skip: !hasPrivate2020 }, async function () {
  const page = await browser.newPage({ viewport: { width: 740, height: 360 }, reducedMotion: "reduce" });
  const captureDir = process.env.GFIELD_SASMO_BOARD_CAPTURES;
  const pack = JSON.parse(fs.readFileSync(pack2020, "utf8"));
  const cases = [
    { number: 4, practice: "942", exercise: /반지름|radius|半径/u, fraction: true },
    { number: 5, practice: "7", exercise: /타일|tiles|瓷砖/u },
    { number: 6, practice: "25", exercise: /퍼센트|percentage|百分/u, fraction: true, shapes: "rect", count: 5 },
    { number: 7, practice: "4", exercise: /구덩이|hole|洞/u, fraction: true },
    { number: 13, practice: "12", exercise: /둘레|perimeters|周长/u, shapes: "rect.shade", count: 2 },
    { number: 17, practice: "8", exercise: /대각선|diagonals|对角线/u, shapes: "line", count: 2, steps: 6 },
    { number: 23, practice: "18", exercise: /직각|right angles|直角/u, fraction: true, shapes: "path", count: 2 }
  ];
  const locales = [
    { key: "ko", answer: "정답" },
    { key: "en", answer: "Answer" },
    { key: "zh-Hans", answer: "答案" }
  ];
  try {
    await page.goto(`${baseUrl}sasmo-real-paper.html?year=2020`);
    await page.locator("#paper-file").setInputFiles(paper2020);
    await page.locator("#pack-file").setInputFiles(pack2020);
    await page.locator("#source-state[data-state=ready]").waitFor();
    await page.locator("#score-button").click();
    const links = page.locator("#paper-board-links");
    const board = page.locator("#paper-board");
    const stage = name => board.locator(`[data-board="${name}"]`);
    const waitForCrop = () => board.locator("[data-board=source]:not([hidden])").waitFor();
    const locale = key => board.locator(`[data-board-locale="${key}"]`).click();
    for (const row of cases) {
      await links.getByRole("button", { name: `${row.number}번 그림판서 열기`, exact: true }).click();
      await waitForCrop();
      assert.equal(await stage("answer").isHidden(), true);
      assert.equal(await stage("marks").locator("path").count(), 0);
      const marks = [];
      for (let index = 0; index < (row.steps || 3); index += 1) {
        await stage("next").click();
        await waitForCrop();
        assert.equal(await board.getAttribute("data-step"), String(index));
        assert.equal(await stage("answer").isHidden(), index < (row.steps || 3) - 1);
        const paths = await stage("marks").locator("path").evaluateAll(nodes => nodes.map(node => node.getAttribute("d")));
        assert.ok(paths.length, `Q${row.number}, step ${index + 1}`);
        assert.notDeepEqual(paths, marks.at(-1));
        marks.push(paths);
        if (row.number === 4 && index === 1) {
          assert.equal(paths.length, 4);
          assert.equal(await stage("diagram").locator("path").count(), 4);
        }
        if (row.number === 5 && index > 0) {
          assert.equal(await stage("diagram").locator("rect.blue, rect.warm").count(), index === 1 ? 6 : 10);
        }
        if (row.number === 17) {
          assert.equal(await stage("table").locator("tbody tr").count(), index + 1);
        }
      }
      if (row.number === 17) {
        assert.deepEqual(await stage("table").locator("tbody td").allTextContents(), ["11", "12", "6", "6", "3", "4"]);
      }
      if (row.number === 23) {
        assert.ok(marks[0].some(mark => mark.includes("M420 510 V533")));
        assert.ok(marks[0].some(mark => mark.includes("M423 539 V547")));
      }
      if (row.fraction) assert.ok(await stage("ink").locator("mfrac").count());
      const answer = pack.items[row.number - 1].privateScoring.answerValue;
      for (const choice of locales) {
        await locale(choice.key);
        assert.equal(await stage("answer").innerText(), `${choice.answer} ${answer}`);
        const layout = await board.evaluate(dialog => {
          const content = dialog.querySelector(".paper-board-content");
          const bottom = content.getBoundingClientRect().bottom;
          const end = selector => content.querySelector(selector).getBoundingClientRect().bottom;
          const ink = content.querySelector(".paper-board-ink").lastElementChild;
          return [
            content.scrollWidth <= content.clientWidth,
            end("[data-board=source]") <= bottom + 1,
            end("[data-board=answer]") <= bottom + 1,
            !ink || ink.getBoundingClientRect().bottom <= bottom + 1,
            end("[data-board=table]") <= bottom + 1
          ];
        });
        assert.deepEqual(layout, [true, true, true, true, true], `Q${row.number}, ${choice.key} landscape`);
      }
      if (captureDir) await board.screenshot({ path: path.join(captureDir, `sasmo-2020-board-q${row.number}-landscape.png`) });
      await stage("practice-toggle").click();
      assert.equal(await stage("marks").locator("path").count(), marks.at(-1).length);
      await stage("input").fill("9999");
      await stage("check").click();
      assert.equal(await stage("feedback").getAttribute("data-result"), "retry");
      assert.equal(await stage("solution-diagram").locator("svg").count(), 0);
      await stage("input").fill(row.practice);
      for (const choice of locales) {
        await locale(choice.key);
        assert.match(await stage("practice-question").innerText(), row.exercise);
        assert.equal(await stage("input").inputValue(), row.practice);
        if (row.shapes) {
          assert.equal(await stage("practice-diagram").locator(row.shapes).count(), row.count);
          assert.ok(await stage("practice-diagram").getByRole("img").getAttribute("aria-label"));
        }
        await stage("check").click();
        assert.equal(await stage("feedback").getAttribute("data-result"), "correct");
      }
      if (row.number === 5) assert.equal(await stage("solution-diagram").locator("rect.blue, rect.warm").count(), 7);
      if (row.number === 23) {
        assert.match(await stage("practice-diagram").locator("path").first().getAttribute("d"), /^M20 8 V98/);
        for (const viewport of [{ width: 320, height: 740 }, { width: 1280, height: 800 }]) {
          await page.setViewportSize(viewport);
          await page.waitForFunction(() => {
            const content = document.querySelector(".paper-board-content");
            const questionNav = document.querySelector("[data-board=questions]");
            if (content.scrollWidth > content.clientWidth) return false;
            if (innerWidth !== 320) return getComputedStyle(questionNav).flexDirection === "column";
            const selected = questionNav.querySelector('[aria-current="true"]').getBoundingClientRect();
            const rail = questionNav.getBoundingClientRect();
            const pane = content.getBoundingClientRect();
            return getComputedStyle(questionNav).flexDirection === "row"
              && selected.left >= rail.left - 1 && selected.right <= rail.right + 1
              && selected.top >= pane.top - 1 && selected.bottom <= pane.bottom + 1;
          });
          assert.equal(await stage("source").isVisible(), viewport.width > 620);
          if (viewport.width > 620) {
            assert.equal(await board.evaluate(dialog => {
              const content = dialog.querySelector(".paper-board-content");
              const answer = dialog.querySelector("[data-board=ink] math:last-child");
              return answer.getBoundingClientRect().bottom <= content.getBoundingClientRect().bottom;
            }), true, "desktop keeps the original diagram and final calculation visible beside practice");
          }
          if (captureDir) await board.screenshot({ path: path.join(captureDir, `sasmo-2020-board-q23-practice-${viewport.width}.png`) });
        }
      }
      await locale("ko");
      await stage("close").click();
      assert.equal(await board.isHidden(), true);
    }
  } finally { await page.close(); }
});

test("2020 SASMO boards open all 25 items and teach the final nine from the verified paper", { skip: !hasPrivate2020 }, async function () {
  const page = await browser.newPage({ viewport: { width: 740, height: 360 }, reducedMotion: "reduce" });
  const pack = JSON.parse(fs.readFileSync(pack2020, "utf8"));
  const captureDir = process.env.GFIELD_SASMO_BOARD_CAPTURES;
  try {
    await page.goto(`${baseUrl}sasmo-real-paper.html?year=2020`);
    await page.locator("#paper-file").setInputFiles(paper2020);
    await page.locator("#pack-file").setInputFiles(pack2020);
    await page.locator("#source-state[data-state=ready]").waitFor();
    await page.locator("#score-button").click();
    const links = page.locator("#paper-board-links");
    assert.equal(await links.getByRole("button").count(), 25);
    await links.getByRole("button", { name: "9번 그림판서 열기", exact: true }).click();
    const board = page.locator("#paper-board");
    const stage = name => board.locator(`[data-board="${name}"]`);
    const waitForCrop = () => board.locator("[data-board=source]:not([hidden])").waitFor();
    const locale = key => board.locator(`[data-board-locale="${key}"]`).click();
    const cases = [
      { n: 9, answer: "C", choice: true, steps: 5, prompt: /왼쪽 기준|reference on the left|左边的参照图/u },
      { n: 10, answer: "120", table: ["9", "15", "24", "14", "10", "24"], prompt: /초콜릿|pieces|巧克力/u },
      { n: 11, answer: "5", prompt: /분침|minute hand|分针/u },
      { n: 15, answer: "38", circles: 3, prompt: /7시 36분|7:36|7点36分/u },
      { n: 19, answer: "180", prompt: /오렌지|oranges|橙子/u },
      { n: 20, answer: "135", prompt: /쪽수|pages|页数/u },
      { n: 21, answer: "216", prompt: /초 A|Candle A|蜡烛A/u },
      { n: 24, answer: "2178", prompt: /서로 다른|different digits|互不相同/u },
      { n: 25, answer: "23331", prompt: /1부터 6|digits 1 to 6|1到6/u }
    ];
    for (const row of cases) {
      await locale("ko");
      await stage("questions").getByRole("button", { name: `${row.n}번`, exact: true }).click();
      await waitForCrop();
      assert.equal(await stage("answer").isHidden(), true);
      const stepCount = row.steps || 3;
      for (let step = 1; step <= stepCount; step += 1) {
        await stage("next").click();
        await waitForCrop();
        assert.ok(await stage("marks").locator("path").count() > 0, `Q${row.n}, step ${step}`);
        assert.equal(await stage("answer").isHidden(), step < stepCount);
        if (row.n === 10 && step === 2) {
          assert.deepEqual(await stage("table").locator("td").allTextContents(), row.table);
        }
        if (row.n === 21 && step === 2) {
          assert.equal(await stage("diagram").locator("rect").count(), 8);
        }
        if (row.n === 25 && step === 1) {
          assert.equal(await stage("diagram").locator("rect.warm").count(), 3);
        }
      }
      if (row.circles) {
        assert.equal(await stage("diagram").locator("circle").count(), row.circles);
        assert.equal(await stage("diagram").getByRole("img").evaluate(diagram =>
          diagram.getBoundingClientRect().bottom <= diagram.closest(".paper-board-content").getBoundingClientRect().bottom
        ), true, "all clock angles must stay visible above the footer");
      }
      const official = pack.items[row.n - 1].privateScoring.answerValue;
      for (const [key, answerLabel] of [["ko", "정답"], ["en", "Answer"], ["zh-Hans", "答案"]]) {
        await locale(key);
        assert.equal(await stage("answer").innerText(), `${answerLabel} ${official}`);
        assert.equal(await board.getAttribute("data-step"), String(stepCount - 1));
        assert.equal(await board.locator(".paper-board-content").evaluate(node => node.scrollWidth <= node.clientWidth + 1), true, `Q${row.n} must fit horizontally in ${key}`);
      }
      if (captureDir) await board.screenshot({ path: path.join(captureDir, `sasmo-2020-complete-q${row.n}-landscape.png`) });
      await stage("practice-toggle").click();
      if (row.choice) {
        await stage("choices").getByText("A", { exact: true }).click();
      } else {
        await stage("input").fill("9999");
      }
      await stage("check").click();
      assert.equal(await stage("feedback").getAttribute("data-result"), "retry");
      if (row.choice) {
        await stage("choices").getByText(row.answer, { exact: true }).click();
        assert.equal(await stage("practice-diagram").locator("circle").count(), 5);
        assert.ok(await stage("practice-diagram").getByRole("img").getAttribute("aria-label"));
      } else {
        await stage("input").fill(row.answer);
      }
      for (const key of ["ko", "en", "zh-Hans"]) {
        await locale(key);
        assert.match(await stage("practice-question").innerText(), row.prompt, `Q${row.n}, ${key}`);
        if (row.choice) assert.equal(await stage("choices").locator("input:checked").inputValue(), row.answer);
        else assert.equal(await stage("input").inputValue(), row.answer);
        await stage("check").click();
        assert.equal(await stage("feedback").getAttribute("data-result"), "correct");
      }
      if (row.n === 9) {
        await page.setViewportSize({ width: 320, height: 740 });
        assert.equal(await stage("practice-diagram").getByRole("img").isVisible(), true);
        assert.equal(await stage("practice-diagram").getByRole("img").evaluate(node => node.getBoundingClientRect().height > 120), true);
        if (captureDir) await board.screenshot({ path: path.join(captureDir, "sasmo-2020-complete-q9-practice-320.png") });
        await page.setViewportSize({ width: 740, height: 360 });
      }
    }
  } finally { await page.close(); }
});

test("2023 SASMO Grade 6 opens worked lessons from the results and distinguishes their source", { skip: !hasPrivate2023 }, async function () {
  const page = await browser.newPage({ viewport: { width: 740, height: 360 }, reducedMotion: "reduce" });
  const pack = JSON.parse(fs.readFileSync(pack2023, "utf8"));
  const captures = process.env.GFIELD_SASMO_BOARD_CAPTURES;
  const board = page.locator("#paper-board");
  const stage = name => board.locator(`[data-board="${name}"]`);
  const locale = code => board.locator(`[data-board-locale="${code}"]`).click();
  const cropReady = () => board.locator("[data-board=source]:not([hidden])").waitFor();
  const languages = [
    ["ko", "정답", "지필드 풀이 · 인쇄 정답표 대조"],
    ["en", "Answer", "GFIELD solution · checked against the printed key"],
    ["zh-Hans", "答案", "GFIELD解法 · 已对照印刷答案表"]
  ];
  try {
    await page.goto(`${baseUrl}sasmo-real-paper.html?year=2023`);
    const entries = page.locator("#paper-board-links");
    assert.equal(await entries.isHidden(), true);
    await page.locator("#paper-file").setInputFiles(paper2023);
    await page.locator("#pack-file").setInputFiles(pack2023);
    await page.locator("#source-state[data-state=ready]").waitFor();
    await page.locator("#score-button").click();
    const questions = page.locator("#question-evidence");
    const exercises = [
      "16", "21", "24", "9090", "2013", "65", "B", "73692", "22/70", "95", "2", "256", "36", "10", "C",
      "18", "37", "8880", "9852", "672", "49", "7", "252", "2005", "13"
    ];
    assert.deepEqual(await entries.getByRole("button").allTextContents(), exercises.map((_, index) => `${index + 1}번`));
    assert.equal(await page.getByRole("link", { name: /공식 해설 보기/ }).count(), 0);
    await page.locator(".teacher-evidence > summary").click();
    assert.equal(await questions.getByRole("button", { name: /그림판서 열기/ }).count(), exercises.length);
    await questions.getByRole("button", { name: "1번 그림판서 열기", exact: true }).click();
    await cropReady();
    assert.equal(await board.getAttribute("data-question"), "1");
    await stage("close").click();
    assert.deepEqual(catalog.roundInfo(2023).questionPages[21], 17);
    await questions.getByRole("button", { name: "25번 그림판서 열기", exact: true }).click();
    await cropReady();
    assert.equal(await board.getAttribute("data-question"), "25");
    await stage("close").click();

    for (const [index, value] of exercises.entries()) {
      const question = index + 1;
      await entries.getByRole("button", { name: `${question}번 그림판서 열기`, exact: true }).click();
      await cropReady();
      assert.equal(await stage("answer").isHidden(), true);
      assert.match(await stage("count").innerText(), /지필드 풀이/);
      const stepCount = [7, 25].includes(question) ? 4 : 3;
      for (let step = 1; step <= stepCount; step += 1) {
        await stage("next").click();
        await cropReady();
        const marksFit = await stage("marks").locator("path").evaluateAll(paths => {
          if (!paths.length) return false;
          const [left, top, width, height] = paths[0].parentNode.getAttribute("viewBox").split(" ").map(Number);
          return paths.every(mark => {
            const { x, y, width: w, height: h } = mark.getBBox();
            return x >= left - 1 && y >= top - 1 && x + w <= left + width + 1 && y + h <= top + height + 1;
          });
        });
        assert.ok(marksFit, `Q${question} step ${step} must mark the visible original`);
        assert.equal(await stage("answer").isHidden(), step !== stepCount);
      }
      for (const [language, answer, source] of languages) {
        await locale(language);
        assert.ok((await stage("count").innerText()).endsWith(source));
        assert.equal(await stage("answer").innerText(), `${answer} ${pack.items[index].privateScoring.answerValue}`);
        assert.ok(await board.locator(".paper-board-content").evaluate(node => node.scrollWidth <= node.clientWidth));
      }
      if (captures && [2, 16, 21, 22, 23, 25].includes(question)) {
        await board.screenshot({ path: path.join(captures, `sasmo-2023-q${String(question).padStart(2, "0")}-live-landscape.png`) });
      }
      await stage("practice-toggle").click();
      const choice = /^[A-D]$/.test(value);
      const fraction = value.includes("/");
      const fields = fraction ? [stage("numerator"), stage("denominator")] : [stage("input")];
      async function enter(answer) {
        if (choice) {
          await stage("choices").getByText(answer, { exact: true }).click();
          return;
        }
        for (const [index, part] of answer.split("/").entries()) await fields[index].fill(part);
      }
      await enter(choice ? "A" : fraction ? "1/1" : "9999");
      await stage("check").click();
      assert.equal(await stage("feedback").getAttribute("data-result"), "retry");
      await enter(value);
      for (const [language] of languages) {
        await locale(language);
        const entered = choice ? await stage("choices").locator("input:checked").inputValue() :
          (await Promise.all(fields.map(field => field.inputValue()))).join("/");
        assert.equal(entered, value);
        await stage("check").click();
        assert.equal(await stage("feedback").getAttribute("data-result"), "correct");
      }
      if ([5, 7, 14, 16, 25].includes(question)) {
        await page.setViewportSize({ width: 320, height: 740 });
        if (question === 25) {
          assert.match(await stage("practice-math").innerText(), /2034/u);
          assert.ok(await stage("practice-math").locator("math").isVisible());
        } else if (question === 16) {
          assert.equal(await stage("practice-diagram").locator("rect").count(), 2);
          assert.ok(await stage("practice-diagram").getByRole("img").isVisible());
        } else if (question === 14) {
          assert.equal(await stage("practice-math").locator("mfrac").count(), 4);
        } else {
          assert.ok(await stage("practice-diagram").getByRole("img").isVisible());
          if (question === 5) {
            assert.equal(await stage("practice-diagram").locator("circle").count(), 3);
          } else {
            assert.ok(await stage("practice-diagram").locator("path.cube-top").count() > 0);
            const rows = await stage("choices").locator("label").evaluateAll(labels => new Set(labels.map(label => label.offsetTop)).size);
            assert.equal(rows, 1);
          }
        }
        assert.ok(await board.locator(".paper-board-content").evaluate(node => node.scrollWidth <= node.clientWidth));
        if (captures) await board.screenshot({ path: path.join(captures, `sasmo-2023-q${String(question).padStart(2, "0")}-live-portrait.png`) });
        await page.setViewportSize({ width: 740, height: 360 });
      }
      await locale("ko");
      await stage("close").click();
    }
  } finally { await page.close(); }
});

test("the SASMO paper and round picker follow the requested language on a narrow screen", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 }, reducedMotion: "reduce" });
  try {
    await page.goto(baseUrl + "sasmo-real-paper.html?year=2020&locale=en");
    const language = page.locator(".paper-header [data-locale]");
    assert.equal(await language.count(), 3);
    assert.match(await page.locator("#setup-title").textContent(), /Prepare|materials|paper/i);
    assert.equal(await page.locator('html').getAttribute("lang"), "en");
    assert.ok(await page.locator("#score-button").isDisabled());
    await language.filter({ hasText: "中文（新加坡）" }).click();
    assert.equal(await page.locator('html').getAttribute("lang"), "zh-Hans");
    assert.doesNotMatch(await page.locator("#setup-title").textContent(), /[가-힣]/);
    await page.locator('#paper-rounds a[href*="2023"]').click();
    assert.equal(new URL(page.url()).searchParams.get("locale"), "zh-Hans");
    assert.match(await page.locator("#selected-round").textContent(), /2023/);
    assert.equal(await page.locator("#format-max-score").textContent(), "85");
    assert.doesNotMatch(await page.locator("#start-points-rule").textContent(), /[가-힣]/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  } finally {
    await page.close();
  }
});

test("the same real SASMO answers, PDF and worked step remain when the study language changes", { skip: !hasPrivate2023 }, async function () {
  const page = await browser.newPage({ viewport: { width: 740, height: 360 }, reducedMotion: "reduce" });
  const failures = [];
  page.on("pageerror", error => failures.push(error.message));
  const restrictedUploads = [];
  page.on("request", request => {
    if (request.method() !== "GET" && request.method() !== "HEAD") restrictedUploads.push(request.url());
  });
  try {
    await page.goto(baseUrl + "sasmo-real-paper.html?year=2023&locale=ko");
    await page.locator("#paper-file").setInputFiles(paper2023);
    await page.locator("#pack-file").setInputFiles(pack2023);
    await page.locator("#source-state[data-state=ready]").waitFor();
    await page.locator("#next-page").click();
    const progress = await page.locator("#page-indicator").textContent();
    const expected = JSON.parse(fs.readFileSync(pack2023, "utf8")).items[0].privateScoring.answerValue;
    const choice = page.locator('input[name="q1"][value="' + expected + '"]');
    await page.locator("label").filter({ has: choice }).click();
    await page.locator('.paper-header [data-locale="en"]').click();
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    const languageRows = await page.locator(".paper-header [data-locale]").evaluateAll(buttons =>
      new Set(buttons.map(button => Math.round(button.getBoundingClientRect().top))).size);
    assert.equal(languageRows, 1);
    assert.equal(await choice.isChecked(), true);
    assert.equal(await page.locator("#page-indicator").textContent(), progress);
    assert.ok((await page.locator("#paper-file-name").textContent()).includes(path.basename(paper2023)));
    assert.match(await page.locator("#paper-file-name").textContent(), /pages/i);
    assert.match(await page.locator("#answered-count").textContent(), /1\s*\/\s*25/);
    await page.locator("#score-button").click();
    await page.locator("#results").waitFor();
    assert.equal(await page.locator("#raw-score").textContent(), "17");
    assert.doesNotMatch(await page.locator("#section-score-summary").textContent(), /[가-힣]/);
    assert.doesNotMatch(await page.locator(".prediction-boundary").textContent(), /[가-힣]/);
    await page.locator('.paper-header [data-locale="zh-Hans"]').click();
    assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
    assert.equal(await page.locator("#raw-score").textContent(), "17");
    assert.doesNotMatch(await page.locator("#answer-status").textContent(), /[가-힣]/);
    const opener = page.locator("#paper-board-openers button").first();
    await opener.click();
    const board = page.locator("#paper-board[open]");
    assert.equal(await board.getAttribute("lang"), "zh-Hans-SG");
    await board.locator('[data-board="next"]').click();
    const count = board.locator('[data-board="count"]');
    assert.match(await count.textContent(), /第1步/);
    await board.locator('[data-board-locale="en"]').click();
    assert.equal(await board.getAttribute("lang"), "en-SG");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.match(await count.textContent(), /Step 1 of/);
    await board.locator('[data-board="close"]').click();
    assert.equal(await page.locator("#raw-score").textContent(), "17");
    assert.equal(await choice.isChecked(), true);
    assert.deepEqual(failures, []);
    assert.deepEqual(restrictedUploads, []);
  } finally {
    await page.close();
  }
});
