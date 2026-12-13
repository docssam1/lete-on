"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const test = require("node:test");
const { chromium } = require("playwright");
const scoringCatalog = require("../competition/sasmo-mock-catalog.js");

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
    const pdfjsPath = "/reading-world/vendor/pdfjs/pdf.min.js";
    const file = pathname === pdfjsPath
      ? path.resolve(root, "../reading-world/vendor/pdfjs/pdf.min.js")
      : pathname.startsWith("/boarding-school-math/")
        ? path.resolve(root, `.${pathname.replace(/^\/boarding-school-math/u, "")}`)
        : null;
    const allowedRoot = pathname === pdfjsPath ? path.resolve(root, "../reading-world") : root;
    if (!file || !file.startsWith(allowedRoot + path.sep) || !fs.existsSync(file)) { response.writeHead(404); response.end(); return; }
    response.writeHead(200, { "content-type": contentType(file) });
    fs.createReadStream(file).pipe(response);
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
    const archiveActions = await page.locator("#archive-grade6-actions a").evaluateAll(links => links.map(link => ({ text: link.textContent, label: link.getAttribute("aria-label"), url: link.href, minHeight: getComputedStyle(link).minHeight })));
    assert.deepEqual(archiveActions.map(link => Number(link.text)), scoringCatalog.availableFor("G6").map(form => form.year));
    assert.deepEqual(archiveActions.map(link => Number(new URL(link.url).searchParams.get("year"))), scoringCatalog.availableFor("G6").map(form => form.year));
    for (const action of archiveActions) {
      const actionUrl = new URL(action.url);
      assert.equal(actionUrl.pathname.endsWith("/sasmo-real-paper.html"), true);
      assert.equal(actionUrl.searchParams.get("audience"), "student");
      assert.equal(actionUrl.searchParams.get("locale"), "zh-Hans");
      assert.equal(actionUrl.searchParams.get("study"), "1");
      assert.equal(actionUrl.searchParams.get("studyGrade"), "7");
      assert.match(action.label, /scoring|批改/u);
      assert.equal(action.minHeight, "44px");
    }
    assert.equal(await page.locator("#archive-grade6-heading").innerText(), "六年级批改与讲解");
    for (const year of [2021, 2022, 2024, 2025, 2026]) {
      const yearCard = page.locator(`.archive-year-card[data-archive-year="${year}"]`);
      assert.equal(await yearCard.locator(".archive-scoring-status").innerText(), "批改准备中");
      assert.ok(await yearCard.locator(".archive-file-link").count() > 0, `${year} must retain its public paper action`);
    }
    const officialLinks = page.locator("[data-official-results-year]");
    assert.deepEqual(await officialLinks.evaluateAll(links => links.map(link => Number(link.dataset.officialResultsYear))), [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019]);
    assert.equal(await officialLinks.first().getAttribute("href"), "https://drive.google.com/file/d/1b-6gCYF2L7uxBMvgplQDVaTJRYX8kmLj/view?usp=sharing");
    assert.equal(await officialLinks.last().getAttribute("href"), "https://drive.google.com/file/d/1uL_CUmVtmMbmMvMFIkb3AawShFxvgpVG/view?usp=sharing");
    assert.match(await officialLinks.first().getAttribute("aria-label"), /2026.*六年级.*成绩/u);
    const award = page.locator('[data-archive-year="2026"] .archive-award-criteria');
    assert.equal(await award.locator("summary").innerText(), "2026年奖项标准");
    await award.locator("summary").press("Enter");
    assert.equal(await award.evaluate(details => details.open), true);
    for (const ratio of ["8%", "12%", "20%", "10%"]) assert.ok((await award.innerText()).includes(ratio));
    assert.equal(await page.locator('.archive-record-row .archive-record-label:has-text("巴西版")').count(), 3);
    assert.equal(await page.locator('.archive-file-link[aria-label*="巴西版 · 英语·葡萄牙语"]').count(), 3);
    const localizedRows = await page.locator(".archive-record-row").allTextContents();
    assert.equal(localizedRows.some(text => /(?:^|\s)(?:english|primary\d+|secondary\d+|Official LMS)(?:\s|$)/iu.test(text)), false);
    await page.locator('[data-archive-locale="ko"]').click();
    assert.equal(await page.locator('.archive-file-link[aria-label*="브라질판 · 영어·포르투갈어"]').count(), 3);
    assert.equal(await award.evaluate(details => details.open), true);
    assert.match(await officialLinks.first().getAttribute("aria-label"), /2026.*결과표/u);
    await page.locator("#archive-grade-filter").selectOption("4");
    assert.equal(await page.locator("#archive-grade6-links").isHidden(), true);
    assert.equal(await page.locator("#archive-route-notice").isHidden(), true);
    assert.equal(await officialLinks.count(), 0);
    assert.deepEqual(pageErrors, []);
  } finally { await context.close(); }
});

test("exact-year route links supported years and redirects unsupported or malformed public requests", async function () {
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    let pdfScriptBlocked = false;
    await page.route(url => url.pathname === "/reading-world/vendor/pdfjs/pdf.min.js", route => {
      pdfScriptBlocked = true;
      return route.abort();
    }, { times: 1 });
    await page.goto(`${base}sasmo-real-paper.html?year=2027&locale=en-SG&audience=student&study=1&studyGrade=7`, { waitUntil: "domcontentloaded" });
    await page.waitForURL(url => url.pathname.endsWith("/sasmo.html"));
    assert.equal(pdfScriptBlocked, true);
    const pdfFailureRedirect = new URL(page.url());
    assert.equal(pdfFailureRedirect.searchParams.get("grade"), "6");
    assert.equal(pdfFailureRedirect.searchParams.get("year"), "2027");
    assert.equal(pdfFailureRedirect.searchParams.get("study"), "1");
    assert.equal(pdfFailureRedirect.searchParams.get("studyGrade"), "7");
    await page.locator('#archive-year-list[data-ready="true"]').waitFor();
    assert.equal(await page.locator("#archive-grade-filter").inputValue(), "6", "unsupported exact years must retain Grade 6 archive context");

    for (const year of scoringCatalog.availableFor("G6").map(form => form.year)) {
      await page.goto(`${base}sasmo-real-paper.html?year=${year}&locale=en-SG&audience=student`, { waitUntil: "domcontentloaded" });
      assert.equal(new URL(page.url()).pathname.endsWith("/sasmo-real-paper.html"), true);
      assert.equal(new URL(page.url()).searchParams.get("year"), String(year));
      await page.locator("#selected-round").getByText(`${year} · Grade 6`, { exact: true }).waitFor();
    }
    for (const requested of ["year=20x", "year=2020&year=2021"]) {
      await page.goto(`${base}sasmo-real-paper.html?${requested}&locale=en-SG&audience=student&study=1&studyGrade=7`, { waitUntil: "domcontentloaded" });
      await page.waitForURL(url => url.pathname.endsWith("/sasmo.html"));
      const redirected = new URL(page.url());
      assert.equal(redirected.pathname.endsWith("/sasmo.html"), true);
      assert.equal(redirected.searchParams.get("grade"), "6");
      assert.equal(redirected.searchParams.getAll("year").length, 1);
      assert.equal(redirected.searchParams.get("year"), "invalid");
      assert.equal(redirected.searchParams.get("locale"), "en");
      assert.equal(redirected.searchParams.get("study"), "1");
      assert.equal(redirected.searchParams.get("studyGrade"), "7");
      assert.equal(redirected.hash, "#past-papers");
      await page.locator('#archive-year-list[data-ready="true"]').waitFor();
      assert.equal(await page.locator("#archive-grade-filter").inputValue(), "6");
      assert.equal(await page.locator("#archive-route-notice").isVisible(), true);
      assert.match(await page.locator("#archive-route-notice").innerText(), /year|연도/u);
      assert.equal(await page.locator("#answer-sheet").count(), 0);
    }
    await page.goto(`${base}sasmo-real-paper.html?year=2027&locale=en-SG&audience=student&study=1&studyGrade=7`, { waitUntil: "domcontentloaded" });
    await page.waitForURL(url => url.pathname.endsWith("/sasmo.html"));
    await page.locator('#archive-year-list[data-ready="true"]').waitFor();
    assert.equal(new URL(page.url()).searchParams.get("year"), "2027");
    assert.match(await page.locator("#archive-route-notice").innerText(), /Grade 6.*2027/u);
    await page.goto(`${base}sasmo-real-paper.html?year=2022&locale=zh-Hans&audience=student`, { waitUntil: "networkidle" });
    await page.waitForURL(url => url.pathname.endsWith("/sasmo.html"));
    assert.equal(new URL(page.url()).pathname.endsWith("/sasmo.html"), true);
    assert.equal(await page.locator("#archive-route-notice").isHidden(), true);
    assert.ok(await page.locator('.archive-year-card[data-archive-year="2022"] .archive-file-link').count() > 0);
    assert.ok(await page.locator(".archive-scoring-status").count() > 0);
    const cardTop = await page.locator('.archive-year-card[data-archive-year="2022"]').evaluate(element => Math.round(element.getBoundingClientRect().top));
    assert.ok(cardTop >= -2 && cardTop < await page.evaluate(() => window.innerHeight));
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
    assert.equal(await page.locator("#archive-grade-filter").inputValue(), "6");
    assert.equal(await page.locator("#archive-grade6-links").isVisible(), true);
    await page.locator("#archive-grade-filter").selectOption("7");
    assert.equal(await page.locator("#archive-grade6-links").isVisible(), false);
    await page.locator("#archive-grade-filter").selectOption("6");
    assert.equal(await page.locator("#archive-grade6-links").isVisible(), true);
    await page.locator('[data-archive-locale="en"]').click();
    assert.match(await page.locator("#archive-status").innerText(), /Could not load the year-by-year list/u);
    assert.equal(new URL(page.url()).searchParams.get("locale"), "en");
  } finally { await context.close(); }
});
