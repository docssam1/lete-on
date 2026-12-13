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
let baseUrl;
function contentType(file) {
  return file.endsWith(".html") ? "text/html; charset=utf-8" : file.endsWith(".css") ? "text/css; charset=utf-8"
    : file.endsWith(".json") ? "application/json; charset=utf-8" : "text/javascript; charset=utf-8";
}

test.before(async function () {
  server = http.createServer(function (request, response) {
    const file = path.resolve(root, `.${decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname)}`);
    if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { response.writeHead(404); response.end(); return; }
    response.writeHead(200, { "content-type": contentType(file) });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/boarding-school-math/`;
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE || undefined });
});
test.after(async function () {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
});

test("SASMO G6 blank answer sheet routes, locale, context, and one-page A4", async function () {
  const page = await browser.newPage({ viewport: { width: 1200, height: 850 } });
  try {
    await page.goto(`${baseUrl}sasmo.html?grade=6&locale=en`);
    await page.waitForFunction(() => document.querySelector("#archive-year-list")?.dataset.ready === "true");
    assert.equal(await page.locator("#archive-grade6-heading").innerText(), "Grade 6 scoring and solutions");
    const links = await page.locator(".archive-year-card[data-archive-year] .archive-answer-sheet-link").evaluateAll(nodes => nodes.map(node => ({
      year: node.closest(".archive-year-card").dataset.archiveYear,
      href: node.href
    })));
    assert.deepEqual(links.map(link => link.year).sort(), ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"]);
    const scoringLinks = await page.locator("#archive-grade6-actions a[data-scoring-year]").evaluateAll(nodes => nodes.map(node => ({ year: node.dataset.scoringYear, href: node.href })));
    assert.deepEqual(scoringLinks.map(link => link.year).sort(), ["2019", "2020", "2023"]);
    for (const scoreLink of scoringLinks) {
      const href = new URL(scoreLink.href);
      assert.equal(href.searchParams.get("year"), scoreLink.year);
      assert.equal(href.searchParams.get("locale"), "en");
    }
    await page.goto(`${baseUrl}sasmo.html?grade=6&locale=zh-Hans`);
    await page.waitForFunction(() => document.querySelector("#archive-year-list")?.dataset.ready === "true");
    assert.equal(await page.locator("#archive-grade6-heading").innerText(), "六年级批改与讲解");
    await page.goto(`${baseUrl}sasmo.html?grade=6&locale=en`);
    await page.waitForFunction(() => document.querySelector("#archive-year-list")?.dataset.ready === "true");
    for (const { year, href: linkHref } of links) {
      const href = new URL(linkHref);
      assert.equal(href.searchParams.get("year"), year);
      assert.equal(href.searchParams.get("locale"), "en");
      await page.goto(href.href);
      await page.locator("#choice-list li").first().waitFor();
      await page.locator("#write-list li").last().waitFor();
      assert.match(await page.locator("#sheet-title").textContent(), new RegExp(year));
      assert.equal(await page.locator("#choice-list li").count(), 15);
      assert.equal(await page.locator("#write-list li").count(), 10);
      assert.equal(await page.locator(".choice-mark").count(), 75);
      const back = new URL(await page.locator("#archive-link").getAttribute("href"), page.url());
      assert.equal(back.pathname, new URL(`${baseUrl}sasmo.html`).pathname);
      assert.equal(back.searchParams.get("grade"), "6");
      assert.equal(back.searchParams.get("locale"), "en");
      assert.equal(back.searchParams.get("year"), year);
      const pdf = await page.pdf({ format: "A4", printBackground: true });
      assert.equal((Buffer.from(pdf).toString("latin1").match(/\/Type \/Page\b/g) || []).length, 1, `${year} should print as one A4 page`);
    }
    await page.goto(`${baseUrl}sasmo-g6-answer-sheet.html?year=2020&locale=zh-Hans&study=1&studyGrade=6&junk=drop`);
    assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans-SG");
    assert.match(await page.title(), /小六 A4 答题纸/u);
    assert.equal(await page.locator("#archive-link").getAttribute("href").then(href => new URL(href, baseUrl).searchParams.get("studyGrade")), "6");
    await page.getByRole("button", { name: "한국어" }).click();
    await page.waitForURL(/locale=ko/u);
    assert.equal(new URL(page.url()).searchParams.has("junk"), false);
    await page.goto(`${baseUrl}sasmo-g6-answer-sheet.html?year=2020&year=2021`);
    assert.equal(await page.locator("#route-notice").isVisible(), true);
    assert.match(await page.locator("#archive-link").getAttribute("href"), /grade=6/u);
    await page.goto(`${baseUrl}sasmo-g6-answer-sheet.html?year=bad`);
    assert.equal(await page.locator("#route-notice").isVisible(), true);
    assert.equal(await page.locator("#worksheet").isVisible(), false);
    assert.equal(await page.locator("#main-title").isVisible(), true);
    assert.equal(await page.locator("#score-link").isVisible(), false);
    assert.equal(await page.locator("#score-link").getAttribute("href"), null);
    assert.equal(await page.locator(".skip-link").getAttribute("href"), "#main");
    assert.equal(await page.locator("h1:visible").count(), 1);
  } finally {
    await page.close();
  }
});
