"use strict";

const assert = require("node:assert/strict");
const { chromium } = require(process.env.HSE_PLAYWRIGHT_PATH || "playwright");
const origin = process.env.HSE_AUDIT_ORIGIN || "http://127.0.0.1:18891";

async function openCatalog(browser, mobile) {
  const context = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 1000 },
    isMobile: mobile, hasTouch: mobile, serviceWorkers: "block"
  });
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(`${origin}/hselementary/question-bank/`);
  await page.locator("[data-tree-unit]").first().waitFor();
  await page.locator("#gradeFilter [data-grade='5']").click();
  await page.locator("#termFilter [data-term='2']").click();
  assert.equal(await page.locator("[data-tree-unit][aria-expanded='true']").count(), 0);
  assert.equal(await page.locator("[data-preview-type-id]").count(), 0);
  return { context, page, errors };
}

async function auditDesktop(browser) {
  const { context, page, errors } = await openCatalog(browser, false);
  const search = page.locator("#typeSearchInput");
  const row = page.locator('[data-preview-type-id="5-2-u6-practice-41-original"]');
  const row43 = page.locator('[data-preview-type-id="5-2-u6-practice-43-original"]');
  const preview = page.locator("#typePreviewPopover");
  const close = preview.locator("[data-close-type-preview]");
  await search.fill("41번");
  await row.waitFor();
  assert.equal(await row.locator(".tree-type-number").textContent(), "41");
  assert((await page.locator(".tree-type-number").allTextContents()).every(number => number === "41"));
  await row.hover();
  await preview.waitFor();
  assert.equal(await row.getAttribute("aria-expanded"), "true");
  assert.equal(await preview.locator(".type-preview-question").count(), 1);
  assert.equal(await preview.locator(".solution-item").count(), 0);
  assert.equal(await page.locator("#workspacePanel #typePreviewPopover").count(), 1);
  assert.equal(await page.locator("#generateButton").isVisible(), true);
  await close.hover();
  assert.equal(await preview.isVisible(), true);
  await search.hover();
  await preview.waitFor({ state: "hidden" });

  await row.hover();
  await preview.waitFor();
  await row.click();
  await search.hover();
  assert.equal(await preview.isVisible(), true, "clicking a hover preview pins it");
  await page.keyboard.press("Escape");
  await preview.waitFor({ state: "hidden" });
  await row.focus();
  await row.press("Enter");
  assert(await close.evaluate(button => button === document.activeElement));
  await close.press("Escape");
  assert(await row.evaluate(element => element === document.activeElement));
  await row.getByRole("checkbox").check();
  assert.equal(await page.locator("#selectedTypeSummary").textContent(), "1개");

  for (const query of ["41, 43, 41,", "41번，43번", "41 43", "41, 43, 99999"]) {
    await search.fill(query);
    const numbers = new Set(await page.locator(".tree-type-number").allTextContents());
    assert.deepEqual(numbers, new Set(["41", "43"]), query);
    assert.equal(await row.count(), 1);
    assert.equal(await row43.count(), 1);
    assert(await row.getByRole("checkbox").isChecked(), "selection persists across number searches");
  }
  await row43.getByRole("checkbox").check();
  assert.equal(await page.locator("#selectedTypeSummary").textContent(), "2개");
  await row43.getByRole("checkbox").uncheck();
  await search.fill("확인학습 41번, 예제 3-2, 미션 5");
  assert.deepEqual(new Set(await page.locator(".tree-type-number").allTextContents()), new Set(["41", "3-2", "5"]));
  assert.equal(await page.locator('.tree-type-number[title^="확인학습 5번"]').count(), 0);
  await search.fill("합동");
  assert(await row.isHidden(), "type-name search still filters the catalog");
  assert((await page.locator(".tree-type").count()) > 0);

  for (const [query, number] of [["예제 3-2", "3-2"], ["미션 5", "5"], ["유형 2", null]]) {
    await search.fill(query);
    const numbers = await page.locator(".tree-type-number").allTextContents();
    assert(numbers.length > 0, query);
    if (number) assert(numbers.every(value => value === number), query);
  }
  await search.fill("");
  assert.equal(await page.locator("[data-tree-unit][aria-expanded='true']").count(), 0);
  const unit = page.locator("[data-tree-unit='5-2-u6']");
  await unit.click();
  await row.waitFor();
  await unit.press("Enter");
  assert.equal(await unit.getAttribute("aria-expanded"), "false");
  assert.equal(await page.locator("#selectedTypeSummary").textContent(), "1개");
  await page.locator("#unitFilter").selectOption("5-2-u6");
  await row.waitFor();
  assert(await row.getByRole("checkbox").isChecked());
  assert.deepEqual(errors, []);
  await context.close();
}

async function auditMobile(browser) {
  const { context, page, errors } = await openCatalog(browser, true);
  await page.locator("#typeSearchInput").fill("확인학습 41번, 43번");
  assert.equal(await page.locator('[data-preview-type-id="5-2-u6-practice-43-original"]').count(), 1);
  const row = page.locator('[data-preview-type-id="5-2-u6-practice-41-original"]');
  await row.tap();
  const preview = page.locator("#typePreviewPopover");
  await preview.waitFor();
  assert(await row.evaluate(element => element.nextElementSibling?.id === "typePreviewPopover"));
  assert.equal(await preview.locator(".type-preview-question").count(), 1);
  const bounds = await preview.boundingBox();
  assert(bounds.x >= 0 && bounds.x + bounds.width <= 390);
  await preview.locator("[data-close-type-preview]").tap();
  await preview.waitFor({ state: "hidden" });
  assert.deepEqual(errors, []);
  await context.close();
}

(async () => {
  const browser = await chromium.launch();
  try {
    await auditDesktop(browser);
    await auditMobile(browser);
  } finally {
    await browser.close();
  }
  console.log("PASS: exact single and multiple number search, collapsed units, desktop hover, keyboard, and mobile preview");
})().catch(error => { console.error(error); process.exitCode = 1; });
