"use strict";
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), http = require("node:http"), path = require("node:path");
const { chromium } = require("playwright");
let browser, server, base;
test.before(async () => {
  const root = path.resolve(__dirname, "../..");
  server = http.createServer((req, res) => {
    const file = path.resolve(root, "." + new URL(req.url, "http://localhost").pathname);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end(); return; }
    res.setHeader("Content-Type", ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" })[path.extname(file)] || "application/octet-stream");
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  base = "http://127.0.0.1:" + server.address().port + "/boarding-school-math";
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE });
});
test.after(async () => { if (browser) await browser.close(); if (server) await new Promise(resolve => server.close(resolve)); });

test("concept points explain prerequisites in three languages and opening never awards completion", async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage(), errors = []; page.on("pageerror", e => errors.push(e.message));
  await page.goto(base + "/boarding-roadmap.html?grade=7&conceptPath=algebra&conceptNode=equations#my-study");
  await page.locator("#concept-path-title").waitFor();
  assert.match(await page.locator(".concept-path-detail").textContent(), /등식의 성질과 방정식|먼저 익힐 개념/);
  assert.equal(await page.locator(".concept-path-badge").count(), 0);
  for (const locale of ["en", "zh-Hans", "ko"]) {
    await page.locator("#study-locale").selectOption(locale);
    if (locale !== "ko") assert.doesNotMatch(await page.locator("#study-concept-path").textContent(), /[가-힣]/);
    assert.equal(await page.locator('[data-concept-node="equations"]').getAttribute("aria-pressed"), "true");
  }
  await page.locator(".concept-path-detail a").filter({ hasText: "그림으로 배우기" }).click();
  await page.waitForURL(/animated-math/); await page.locator("#lesson-title").waitFor();
  assert.equal(new URL(page.url()).searchParams.get("lesson"), "equation-balance-groups");
  await page.locator("#study-return-link").click();
  await page.locator('[data-concept-node="equations"][aria-pressed="true"]').waitFor();
  assert.equal(await page.locator(".concept-path-badge").count(), 0);
  assert.deepEqual(await page.evaluate(() => Object.keys(localStorage).filter(k => /unit-workbook:/.test(k))), []);
  assert.deepEqual(errors, []); await context.close();
});

test("actual unit answers award only the unit badge, unlock recheck and preserve the mixed queue", async () => {
  const context = await browser.newContext(), page = await context.newPage();
  await page.goto(base + "/boarding-roadmap.html?grade=7");
  await page.locator('[id="study-add-7.NS.A"]').click();
  await page.locator("#study-filter-kind-topic").check();
  await page.locator("#study-add-amc8-counting").click();
  const queue = await page.evaluate(() => JSON.parse(localStorage.getItem("gfield-boarding-study-plan:v1")).items);
  assert.equal(await page.locator('[data-concept-node="rational-operations"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator(".concept-path-detail a").filter({ hasText: "다시 확인하기" }).count(), 0);
  await page.locator(".concept-path-detail a").filter({ hasText: "개념·연습" }).click(); await page.waitForURL(/unit-workbook/);
  const items = await page.evaluate(() => GFIELDGrade7NSAUnitWorkbook.pack.workbookItems.map(i => ({id:i.id,answer:GFIELDGrade7NSAUnitWorkbook.solveItem(i)})));
  assert.equal(items.length, 36);
  for (const item of items) await page.locator('[data-item-id="' + item.id + '"] [data-answer-id="' + item.answer + '"]').click();
  assert.equal(await page.evaluate(() => localStorage.getItem("gfield-unit-workbook:7.NS.A:v1")), "complete-v1");
  await page.locator("#study-return-link").click(); await page.locator(".concept-path-badge").waitFor();
  assert.equal(await page.locator('[data-concept-node="rational-operations"] .concept-path-badge').textContent(), "단원 연습 완료");
  assert.equal(await page.locator(".concept-path-detail a").filter({ hasText: "다시 확인하기" }).count(), 1);
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem("gfield-boarding-study-plan:v1")).items), queue);
  if (process.env.GFIELD_QA_DIR) {
    fs.mkdirSync(process.env.GFIELD_QA_DIR, { recursive: true });
    await page.locator("#study-concept-path").screenshot({ path: path.join(process.env.GFIELD_QA_DIR, "concept-path-desktop.png") });
    await page.setViewportSize({ width:390, height:844 });
    await page.locator("#study-concept-path").screenshot({ path: path.join(process.env.GFIELD_QA_DIR, "concept-path-mobile.png") });
  }
  await page.locator(".concept-path-detail a").filter({ hasText: "다시 확인하기" }).click(); await page.waitForURL(/mode=recheck/);
  assert.equal(await page.locator(".book-problem").count(), 8);
  await context.close();
});

test("actual past-paper review links exact year and question evidence to a concept and working authored practice", async () => {
  const context = await browser.newContext(), page = await context.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.route("https://**/*", route => route.abort());
  await page.goto(base + "/competition-paper-review.html?grade=7&program=amc8&year=2025&locale=en");
  await page.locator('[data-question="1"][data-field="status"]').waitFor();
  const number = await page.evaluate(() => GFIELDAMCOriginalItemConceptReference.entries.find(e => e.program === "amc8" && e.year === 2025 && e.sourceConcepts.includes("ratio-and-proportion")).question);
  await page.locator('[data-question="' + number + '"][data-field="status"]').selectOption("wrong");
  await page.locator("#show-paper-report").count().then(async count => {
    if (count) await page.locator("#show-paper-report").click();
    else await page.getByRole("button", { name: /View results|결과 보기|Show results/ }).click();
  });
  await page.locator("#report-concept-path-link").waitFor({ state: "visible" });
  const href = new URL(await page.locator("#report-concept-path-link").getAttribute("href"), base);
  assert.equal(href.searchParams.get("sourceYear"), "2025"); assert.equal(href.searchParams.get("sourceQuestions"), String(number));
  const selector = "[data-boarding-content-locale]";
  for (const locale of ["zh-Hans", "ko", "en"]) {
    await page.locator(selector).selectOption(locale);
    for (const id of ["report-roadmap-link", "report-concept-path-link", "report-follow-up-link", "report-mock-link"]) {
      const url = new URL(await page.locator("#" + id).getAttribute("href"), base);
      assert.equal(url.searchParams.get("locale"), locale, id);
    }
    const resultLink = await page.locator(".paper-score-actions a").last().getAttribute("href");
    assert.equal(new URL(resultLink, base).searchParams.get("locale"), locale);
  }
  await page.locator("#report-concept-path-link").click(); await page.locator(".concept-path-source").waitFor();
  assert.match(await page.locator(".concept-path-source").textContent(), /2025 AMC 8/);
  assert.equal(await page.locator("#study-locale").inputValue(), "en");
  assert.equal(await page.locator(".concept-path-badge").count(), 0);
  await page.locator("[data-concept-add]").click();
  assert.equal(await page.locator(".concept-path-source").count(), 1);
  assert.equal(await page.evaluate(() => document.activeElement.hasAttribute("data-concept-node")), true);
  await page.locator(".concept-path-detail a").filter({ hasText: "Competition application" }).click(); await page.waitForURL(/amc8-topic-practice/);
  await page.locator("#topic-items .problem-card").first().waitFor();
  assert.ok(await page.locator("#topic-items .problem-card").count() > 0);
  assert.deepEqual(errors, []); await context.close();
});

test("320–1440px, parallel prerequisites, keyboard focus and prepared materials remain usable", async () => {
  const context = await browser.newContext(), page = await context.newPage();
  await page.goto(base + "/boarding-roadmap.html?grade=7&conceptPath=number&conceptNode=rational-operations#my-study");
  await page.locator("#concept-path-title").waitFor();
  assert.equal(await page.locator('.concept-path-stops li[data-connection="parallel"]').count(), 1);
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({width,height:1000});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, String(width));
    const target = page.locator('[data-concept-node="rational-operations"]');
    await target.focus(); assert.equal(await target.evaluate(n => n === document.activeElement), true);
    assert.ok((await target.boundingBox()).height >= 44);
  }
  await page.locator('[data-concept-path="ratio"]').click();
  await page.locator('[data-concept-node="linear-functions"]').click();
  assert.equal(await page.locator(".concept-path-detail button:disabled").count(), 1);
  assert.equal(await page.locator(".concept-path-detail a").filter({hasText:"경시 적용 연습"}).count(), 0);
  await context.close();
});
