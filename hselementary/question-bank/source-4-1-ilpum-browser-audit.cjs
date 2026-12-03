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
    const ability = semester.units.find(unit => unit.id === "4-1s-u1").subunits.flatMap(group => group.types);
    const items = semester.units.find(unit => unit.book === "ilpum").subunits.flatMap(group => group.types);
    const api = window.HSE_GENERATORS;
    return items.map(type => {
      const original = ability.find(item => item.id === type.sourceMeta.matchingTypeId);
      const results = [-1, 0, 1].flatMap(difficulty => [0, 1, 2].map(variant => {
        const args = [2, difficulty, 123456, variant];
        const target = api.generate(type, ...args), source = api.generate(original, ...args);
        return type.reviewLocked ? target === null : Boolean(target && source &&
          target.sourceItemId === type.sourceItemId && target.prompt === source.prompt &&
          target.answer === source.answer && target.solution === source.solution);
      }));
      return { id: type.id, open: Boolean(api.generatorKey(type)), locked: type.reviewLocked, results };
    });
  });
  assert.equal(linked.length, 10);
  assert.equal(new Set(linked.map(type => type.id)).size, linked.length);
  assert.equal(linked.filter(type => type.open).length, 6);
  assert.equal(linked.filter(type => type.locked).length, 4);
  assert(linked.every(type => type.results.every(Boolean)));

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
  assert(await page.locator('[data-type-id="4-1i-u1-p10-example-4-4"]').isDisabled());
  await search.fill("");
  await page.locator("#unitFilter").selectOption("4-1i-u1");
  for (const item of ["p9-mission-1", "p12-example-5-1", "p13-mission-8", "p15-mission-6"]) {
    await page.locator(`[data-type-id="4-1i-u1-${item}"]`).check();
  }
  await page.locator("#questionCountInput").fill("4");
  await page.locator("#generateButton").click();
  await page.locator("#worksheet").waitFor();
  await page.locator("#solutionTab").click();
  assert.equal(await page.locator("#solutionView .solution-item").count(), 4);
  await page.locator("#problemTab").click();
  await page.locator("#printMenuButton").click();
  await page.locator("#printMenuList [data-print-mode='problem']").click();
  await page.waitForFunction(() => document.body.dataset.printMode === "problem");
  await page.emulateMedia({ media: "print" });
  await page.setViewportSize({ width: 794, height: 1123 });
  const items = await page.locator("#problemView .print-page--four-up .question-item").evaluateAll(elements =>
    elements.map(element => {
      const item = element.getBoundingClientRect();
      const prompt = element.querySelector(".question-prompt").getBoundingClientRect();
      const answer = element.querySelector(".answer-line").getBoundingClientRect();
      return { x: item.x, y: item.y, bottom: item.bottom, promptBottom: prompt.bottom, answerTop: answer.top, answerBottom: answer.bottom };
    }));
  assert.equal(items.length, 4);
  assert(Math.abs(items[0].y - items[2].y) < 2 && Math.abs(items[1].y - items[3].y) < 2);
  assert(items[1].y - items[0].y > 400 && items[0].x < items[2].x);
  assert(items.every(item => item.promptBottom <= item.answerTop + 1 && item.answerBottom <= item.bottom + 1));
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "ilpum-a4-audit-"));
  const file = path.join(temp, "worksheet.pdf");
  try {
    await page.pdf({ path: file, format: "A4", printBackground: true, preferCSSPageSize: true });
    const info = execFileSync("pdfinfo", [file], { encoding: "utf8" });
    assert.match(info, /Pages:\s+1\b/);
    assert.match(info, /Page size:.*A4/);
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
    console.log("PASS: 6 Ilpum–Silryeok links, 4 pending, desktop/mobile preview, solutions and one four-up A4 sheet");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
