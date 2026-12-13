"use strict";

const assert = require("node:assert/strict");
const http = require("node:http");
const path = require("node:path");
const test = require("node:test");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
let server;
let browser;
let base;

function contentType(file) {
  if (file.endsWith(".html")) return "text/html; charset=utf-8";
  if (file.endsWith(".css")) return "text/css; charset=utf-8";
  if (file.endsWith(".json")) return "application/json; charset=utf-8";
  return "text/javascript; charset=utf-8";
}

test.before(async function () {
  server = http.createServer(function (request, response) {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const file = path.resolve(root, `.${pathname.replace(/^\/boarding-school-math/u, "")}`);
    if (!file.startsWith(root) || !require("node:fs").existsSync(file)) { response.writeHead(404); response.end(); return; }
    response.writeHead(200, { "content-type": contentType(file) });
    require("node:fs").createReadStream(file).pipe(response);
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}/boarding-school-math/`;
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE || undefined });
});

test.after(async function () {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
});

test("SASMO archive localizes dynamic rows and preserves query, filter, hash, and study context", async function () {
  const context = await browser.newContext();
  const page = await context.newPage();
  const pageErrors = [];
  let mainDocumentNavigations = 0;
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("request", request => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame()) mainDocumentNavigations += 1;
  });
  try {
    await page.goto(`${base}sasmo.html?locale=en-SG&grade=all&study=1&studyGrade=7#past-papers`, { waitUntil: "networkidle" });
    await page.locator('#archive-year-list[data-ready="true"]').waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "ko");
    assert.equal(await page.locator("#past-papers").getAttribute("lang"), "en");
    assert.equal(await page.locator("#past-papers-heading").innerText(), "SASMO past papers");
    assert.match(await page.locator("#archive-lead").innerText(), /Grades 11 and 12 share one paper/u);
    assert.equal(await page.locator("#archive-grade-filter").inputValue(), "all");
    assert.equal(await page.locator("[data-archive-locale=en]").getAttribute("aria-pressed"), "true");
    assert.ok(await page.locator('.archive-record-row a[aria-label*="Login or course enrolment"]').count() > 0);
    assert.ok(await page.locator('.archive-file-link[aria-label*="English"]').count() > 0);

    await page.locator('[data-archive-locale="zh-Hans"]').click();
    assert.equal(await page.locator("#past-papers").getAttribute("lang"), "zh-Hans-SG");
    assert.equal(await page.locator('[data-archive-locale="zh-Hans"]').getAttribute("aria-pressed"), "true");
    assert.match(await page.locator("#archive-status").innerText(), /选择年份和资料类型/u);
    const changed = new URL(page.url());
    assert.equal(changed.searchParams.get("locale"), "zh-Hans");
    assert.equal(changed.searchParams.get("grade"), "all");
    assert.equal(changed.searchParams.get("study"), "1");
    assert.equal(changed.searchParams.get("studyGrade"), "7");
    assert.equal(changed.hash, "#past-papers");
    assert.equal(mainDocumentNavigations, 1, "changing locale must not navigate/reload");

    await page.locator("#archive-grade-filter").selectOption("6");
    assert.equal(await page.locator("#archive-grade6-links").isVisible(), true);
    const archiveActions = await page.locator("#archive-grade6-actions").evaluateAll(links => links.map(link => ({ text: link.textContent, url: link.href })));
    assert.equal(archiveActions.length, 1);
    assert.equal(archiveActions[0].text, "六年级真题批改与讲解（2019、2020、2023）");
    const actionUrl = new URL(archiveActions[0].url);
    assert.equal(actionUrl.pathname.endsWith("/sasmo-real-paper.html"), true);
    assert.equal(actionUrl.searchParams.get("locale"), "zh-Hans");
    assert.equal(actionUrl.searchParams.get("study"), "1");
    assert.equal(actionUrl.searchParams.get("studyGrade"), "7");
    assert.equal(await page.locator("#archive-grade6-actions").evaluate(el => getComputedStyle(el).minHeight), "44px");
    assert.equal(await page.locator('.archive-record-row .archive-record-label:has-text("巴西版")').count(), 3);
    assert.equal(await page.locator('.archive-file-link[aria-label*="巴西版 · 英语·葡萄牙语"]').count(), 3);
    const localizedRows = await page.locator(".archive-record-row").allTextContents();
    assert.equal(localizedRows.some(text => /(?:^|\s)(?:english|primary\d+|secondary\d+|Official LMS)(?:\s|$)/iu.test(text)), false);
    await page.locator('[data-archive-locale="ko"]').click();
    assert.equal(await page.locator('.archive-file-link[aria-label*="브라질판 · 영어·포르투갈어"]').count(), 3);
    await page.locator("#archive-grade-filter").selectOption("4");
    assert.equal(await page.locator("#archive-grade6-links").isHidden(), true);
    assert.deepEqual(pageErrors, []);
  } finally { await context.close(); }
});

test("archive survives blocked local storage and gives a localized fetch failure", async function () {
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    await page.addInitScript(function () {
      Object.defineProperty(window, "localStorage", { configurable: true, get: function () { throw new Error("storage blocked"); } });
    });
    await page.route("**/competition/sasmo-k12-public-archive.json", route => route.abort());
    await page.goto(`${base}sasmo.html?locale=zh-Hans#past-papers`, { waitUntil: "networkidle" });
    await page.waitForFunction(() => document.getElementById("archive-year-list").dataset.ready === "error");
    assert.equal(await page.locator("#past-papers").getAttribute("lang"), "zh-Hans-SG");
    assert.match(await page.locator("#archive-status").innerText(), /无法加载历年资料清单/u);
    await page.locator('[data-archive-locale="en"]').click();
    assert.match(await page.locator("#archive-status").innerText(), /Could not load the year-by-year list/u);
    assert.equal(new URL(page.url()).searchParams.get("locale"), "en");
  } finally { await context.close(); }
});
