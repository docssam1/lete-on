"use strict";

const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { chromium } = require(process.env.HSE_PLAYWRIGHT_PATH || "playwright");
const origin = process.env.HSE_AUDIT_ORIGIN || "http://127.0.0.1:18964";

async function audit(browser, width) {
  const context = await browser.newContext({ viewport: { width, height: 1000 }, hasTouch: width < 700, serviceWorkers: "block" });
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await context.addInitScript(() => { window.print = () => {}; });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("dialog", dialog => { errors.push(dialog.message()); return dialog.dismiss(); });
  await page.goto(`${origin}/hselementary/question-bank/`);
  const ilpumButton = page.locator("#bookFilter [data-book='ilpum']");
  await ilpumButton.click();
  assert.equal(await page.locator("#typeList [aria-expanded='true']").count(), 0);
  const linked = await page.evaluate(() => {
    const semester = window.HSE_CURRICULUM.semesters.find(item => item.id === "4-1");
    const ability = semester.units.filter(unit => unit.book === "silryeok").flatMap(unit => unit.subunits.flatMap(group => group.types));
    const units = semester.units.filter(unit => unit.book === "ilpum");
    const api = window.HSE_GENERATORS;
    return units.map(unit => unit.subunits.flatMap(group => group.types).map(type => {
      const original = ability.find(item => item.id === type.sourceMeta.matchingTypeId);
      const practiceItem = window.HSE_ILPUM_41_FIXED.find(item =>
        item.page === type.sourcePrintedPage && (item.label || `확인학습 ${item.number}번`) === type.sourceItemLabel);
      const sourceLocator = `${type.sourcePrintedPage}:${type.sourceItemLabel}`;
      const extra = window.HSE_ILPUM_41_ADDITIONAL.find(item => `${item.page}:${item.label}` === sourceLocator);
      const solved = window.HSE_ILPUM_41_SOLVED.find(item => `${item.page}:${item.label}` === sourceLocator);
      const results = [-1, 0, 1].flatMap(difficulty => [0, 1, 2, 3].map(variant => {
        const args = [2, difficulty, 123456, variant];
        const target = api.generate(type, ...args);
        if (extra) {
          const publisherVerified = Boolean(extra.keyPage) && !extra.keyDiscrepancy;
          return type.sourceVerified && type.independentAnswerVerified &&
          type.publisherKeyVerified === publisherVerified && target?.verifiedVariantCount === (extra.similarVariants ? extra.similarVariants.length + 1 : 1) &&
          target.independentAnswerVerified && target.officialAnswerVerified === publisherVerified &&
          target.publisherAnswerVerified === publisherVerified && Boolean(target.answer && target.prompt && target.solution) &&
          target.answerVisual === extra.answerVisual && type.sourceMeta.matchingPrintedPage === extra.abilityPage;
        }
        if (solved) return type.sourceVerified && type.independentAnswerVerified && !type.publisherKeyVerified &&
          target?.verifiedVariantCount === 1 && target.independentAnswerVerified &&
          !target.publisherAnswerVerified && !target.officialAnswerVerified && target.sourceItemId === type.sourceItemId &&
          Boolean(target.prompt && target.solution) && target.answerVisual === solved.answerVisual;
        if (practiceItem) return target?.verifiedVariantCount === 1 && target.publisherAnswerVerified &&
          target.answer === practiceItem.answer && target.prompt === practiceItem.prompt && Boolean(target.solution) &&
          target.answerVisual === practiceItem.answerVisual;
        const source = api.generate(original, ...args);
        return type.reviewLocked ? target === null : Boolean(target && source &&
          target.sourceItemId === type.sourceItemId && target.prompt === source.prompt &&
          target.answer === source.answer && target.solution === source.solution);
      }));
      return { id: type.id, open: Boolean(api.generatorKey(type)), locked: type.reviewLocked, results,
        ...(solved || extra || type.id === "4-1i-u2-p21-mission-8" ? { sourceLocator, answer: api.generate(type, 2, 0, 123456, 0)?.answer } : {}),
        addition: Boolean(extra)
      };
    }));
  });
  assert.deepEqual(linked.map(items => [items.length, items.filter(item => item.open).length]), [[152, 152], [75, 75], [34, 34], [15, 15], [13, 13], [43, 43]]);
  const allTypes = linked.flat();
  assert.equal(new Set(allTypes.map(type => type.id)).size, allTypes.length);
  const failedTypes = allTypes.filter(type => !type.open || type.locked || !type.results.every(Boolean))
    .map(type => ({ id: type.id, open: type.open, locked: type.locked, failedCases: type.results.map((ok, i) => ok ? null : i).filter(i => i !== null) }));
  assert.deepEqual(failedTypes, []);
  const solvedTypes = allTypes.filter(type => type.sourceLocator && !type.addition);
  const additionalTypes = allTypes.filter(type => type.addition);
  assert.equal(additionalTypes.length, 129);
  assert.equal(solvedTypes.length, 22);
  const expectedPath = process.env.HSE_ILPUM_INDEPENDENT_ANSWERS;
  if (expectedPath) {
    const actual = Object.fromEntries(solvedTypes.map(type => [type.sourceLocator, type.answer]));
    assert.deepEqual(actual, JSON.parse(fs.readFileSync(expectedPath, "utf8")));
  }

  const extraExpectedPath = process.env.HSE_ILPUM_ADDITIONAL_ANSWERS;
  if (extraExpectedPath) {
    const actual = Object.fromEntries(additionalTypes.map(type => [type.sourceLocator, type.answer]));
    assert.deepEqual(actual, JSON.parse(fs.readFileSync(extraExpectedPath, "utf8")));
  }
  const page21MissionAnswers = Object.fromEntries(allTypes
    .filter(type => /^4-1i-u2-p21-mission-[1-8]$/u.test(type.id))
    .map(type => [type.id, type.answer]));
  assert.deepEqual(page21MissionAnswers, {
    "4-1i-u2-p21-mission-1": "예각 8개, 둔각 4개",
    "4-1i-u2-p21-mission-2": "7개",
    "4-1i-u2-p21-mission-3": "9개",
    "4-1i-u2-p21-mission-4": "11개",
    "4-1i-u2-p21-mission-5": "2개",
    "4-1i-u2-p21-mission-6": "14개",
    "4-1i-u2-p21-mission-7": "예각 20개, 둔각 6개",
    "4-1i-u2-p21-mission-8": "65개"
  });

  const page22ExampleAnswers = Object.fromEntries(allTypes
    .filter(type => type.id === "4-1i-u2-p22-example-3-1" || type.id === "4-1i-u2-p22-example-3-4")
    .map(type => [type.sourceLocator, type.answer]));
  assert.deepEqual(page22ExampleAnswers, { "22:예제 3-1": "35°", "22:예제 3-4": "52°" });

  const missionFour = await page.evaluate(() => {
    const unit = window.HSE_CURRICULUM.semesters.find(item => item.id === "4-1").units.find(item => item.id === "4-1i-u6");
    const type = unit.subunits.flatMap(group => group.types).find(item => item.id === "4-1i-u6-p81-mission-4");
    const question = window.HSE_GENERATORS.generate(type, 2, 0, 123456, 0);
    return { ...question, keyVerified: type.publisherKeyVerified };
  });
  const allowedDecimals = ["0.13", "0.31", "1.03", "3.01", "10.3", "30.1"];
  assert.match(missionFour.prompt, /^네 장의 카드를 모두 한 번씩만 사용하여 만들 수 있는 소수는 몇 개입니까\?<div class="number-cards">/);
  assert.deepEqual(missionFour.solution.match(/\d+\.\d+/g), allowedDecimals);
  assert.equal(missionFour.answer, `${allowedDecimals.length}개`);
  assert.equal(missionFour.sourceExact, false);
  assert(missionFour.keyVerified && missionFour.independentAnswerVerified);

  const search = page.locator("#typeSearchInput");
  await search.fill("예제 5-1, 미션 1, 미션 6, 미션 8");
  const id = "4-1i-u1-p12-example-5-1";
  const row = page.locator(`[data-preview-type-id="${id}"]`);
  await row.getByText("일품 12쪽 예제 5-1", { exact: false }).waitFor();
  if (width < 700) await row.tap(); else await row.hover();
  const preview = page.locator("#typePreviewPopover");
  await preview.waitFor();
  const line = preview.locator(".type-preview-question svg.source41-number-line");
  await line.waitFor();
  assert.equal(await line.evaluate(svg => getComputedStyle(svg).filter), "grayscale(1)");
  await preview.locator("[data-close-type-preview]").click();
  await search.fill("예제 4-4");
  assert(await page.locator('[data-type-id="4-1i-u1-p10-example-4-4"]').isEnabled());
  await search.fill("");
  await page.locator("#unitFilter").selectOption("4-1i-u1");
  const single = page.locator('[data-type-id="4-1i-u1-p10-example-4-4"]');
  await single.check();
  await page.locator("#difficultyMixToggle").check();
  await page.locator('#difficultyFilter [data-difficulty="-1"]').click();
  await page.locator('#difficultyFilter [data-difficulty="1"]').click();
  assert.equal(await page.locator("#selectedQuestionCount").textContent(), "1");
  await page.locator("#difficultyMixToggle").uncheck();
  await page.locator('#difficultyFilter [data-difficulty="0"]').click();
  await single.uncheck();
  const additions = process.env.HSE_ILPUM_PRINT_ADDITIONAL === "1";
  const sources = additions ? additionalTypes : solvedTypes;
  const selected = sources.map(type => type.id);
  if (!additions) selected.push("4-1i-u4-p142-practice-36", "4-1i-u5-p158-practice-40");
  const expectedPages = Math.ceil(selected.length / 4);
  let lastUnit;
  for (const id of selected) {
    const unit = id.split("-p")[0];
    if (unit !== lastUnit) await page.locator("#unitFilter").selectOption(unit);
    await page.locator(`[data-type-id="${id}"]`).check();
    lastUnit = unit;
  }
  await page.locator("#questionCountInput").fill(String(selected.length));
  await page.locator("#generateButton").click();
  await page.locator("#worksheet").waitFor();
  await page.locator("#solutionTab").click();
  assert.equal(await page.locator("#solutionView .solution-item").count(), selected.length);
  if (additions) assert.equal(await page.locator("#solutionView [data-ilpum-added-figure]").count(), 3);
  else assert.equal(await page.locator("#solutionView [data-flip-outline]").count(), 2);
  assert.equal(await page.locator("#solutionView [data-stamp-answer]").count(), additions ? 0 : 1);
  assert.equal(await page.locator("#problemView [data-stamp-answer]").count(), 0);
  await page.locator("#problemTab").click();
  await page.locator("#printMenuButton").click();
  await page.locator("#printMenuList [data-print-mode='problem']").click();
  await page.waitForFunction(() => document.body.dataset.printMode === "problem");
  await page.emulateMedia({ media: "print" });
  await page.setViewportSize({ width: 794, height: 1123 });
  assert(await page.evaluate(async () => {
    const loaded = await document.fonts.load('400 14px "HSE Print Serif"', "확인학습");
    return loaded.length > 0 && loaded.every(font => font.status === "loaded");
  }));
  assert.match(await page.locator("#problemView .question-prompt").first().evaluate(prompt =>
    getComputedStyle(prompt).fontFamily), /HSE Print Serif/);
  const sheets = page.locator("#problemView .print-page--four-up");
  assert.equal(await sheets.count(), expectedPages);
  for (const [pageIndex, sheet] of (await sheets.all()).entries()) {
    const items = await sheet.locator(".question-item").evaluateAll(elements =>
      elements.map(element => {
        const item = element.getBoundingClientRect();
        const promptElement = element.querySelector(".question-prompt");
        const prompt = promptElement.getBoundingClientRect();
        const answer = element.querySelector(".answer-line").getBoundingClientRect();
        const figures = [...promptElement.querySelectorAll("svg")].map(svg => svg.getBoundingClientRect().bottom);
        return { x: item.x, y: item.y, bottom: item.bottom, promptBottom: Math.max(prompt.bottom, ...figures),
          answerTop: answer.top, answerBottom: answer.bottom };
      }));
    assert.equal(items.length, Math.min(4, selected.length - pageIndex * 4));
    if (items.length === 4) {
      assert(Math.abs(items[0].y - items[2].y) < 2 && Math.abs(items[1].y - items[3].y) < 2);
      assert(items[1].y - items[0].y > 400 && items[0].x < items[2].x);
    }
    assert(items.every(item => item.promptBottom <= item.answerTop + 1 && item.answerBottom <= item.bottom + 1));
  }
  if (additions) assert.equal(await page.locator("#problemView svg[data-ilpum-added-figure]").count(), 7);
  else assert.equal(await page.locator("#problemView svg[data-ilpum-figure]").count(), 7);
  const graphValues = await page.locator("#problemView svg .ilpum-practice-bar").evaluateAll(
    bars => bars.map(bar => Number(bar.dataset.value)));
  assert.deepEqual(graphValues, additions
    ? [60, 50, 40, 30, 40, 20, 12, 7, 10, 9, 11, 5, 8, 8, 4, 7, 22, 16, 28, 24, 80, 30, 100, 60, 30, 70, 5, 4, 600, 1800, 2000, 1400, 1000, 16, 24, 22, 28]
    : [10, 11, 9]);
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "ilpum-a4-audit-"));
  const file = path.join(temp, "worksheet.pdf");
  try {
    await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true });
    const info = execFileSync("pdfinfo", [file], { encoding: "utf8" });
    assert.match(info, new RegExp(`Pages:\\s+${expectedPages}\\b`));
    assert.match(info, /Page size:.*A4/);
    if (width === 1280 && process.env.HSE_ILPUM_SAMPLE_PDF) fs.copyFileSync(file, process.env.HSE_ILPUM_SAMPLE_PDF);
    if (width === 1280 && process.env.HSE_ILPUM_SOLUTION_PDF) {
      await page.emulateMedia({ media: "screen" });
      await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
      await page.locator("#solutionTab").click();
      await page.locator("#printMenuButton").click();
      await page.locator("#printMenuList [data-print-mode='solution']").click();
      await page.waitForFunction(() => document.body.dataset.printMode === "solution");
      await page.emulateMedia({ media: "print" });
      const solutionPdf = process.env.HSE_ILPUM_SOLUTION_PDF;
      await page.pdf({ path: solutionPdf, format: "A4", printBackground: true, preferCSSPageSize: true });
      assert.match(execFileSync("pdfinfo", [solutionPdf], { encoding: "utf8" }), /Page size:.*A4/);
    }

  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
  assert.deepEqual(errors, []);
  await context.close();
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [1280, 375]) await audit(browser, width);
    console.log("PASS: all six Ilpum units, all 189 unlocked types, desktop/mobile preview, solutions and four-up A4 sheets");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
