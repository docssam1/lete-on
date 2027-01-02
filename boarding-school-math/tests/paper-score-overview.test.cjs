"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const test = require("node:test");
const { chromium } = require("playwright");
let browser, server, base;

test.before(async function () {
  const root = path.resolve(__dirname, "..");
  server = http.createServer(function (req, res) {
    const file = path.resolve(root, "." + new URL(req.url, "http://localhost").pathname);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404); res.end(); return;
    }
    const ext = path.extname(file);
    res.setHeader("Content-Type", ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp" })[ext] || "application/octet-stream");
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(function (resolve) { server.listen(0, "127.0.0.1", resolve); });
  base = process.env.GFIELD_PAPER_QA_BASE || "http://127.0.0.1:" + server.address().port;
  browser = await chromium.launch({ headless: true, executablePath: process.env.GFIELD_CHROME_EXECUTABLE });
});
test.after(async function () {
  if (browser) await browser.close();
  if (server) await new Promise(function (resolve) { server.close(resolve); });
});


test("published performance bands handle ties, sparse references and scores at both limits", function () {
  const overview = require("../shared/paper-score-overview.js");
  const bands = [{ id: "top1", label: "1%" }, { id: "top5", label: "5%" }, { id: "top50", label: "50%" }];
  const reference = { top1: 120, top5: 100, top50: 50 };
  assert.equal(overview.positionFor(100, 150, reference, bands).reached.id, "top5");
  assert.equal(overview.positionFor(100, 150, reference, bands).next.id, "top1");
  assert.equal(overview.positionFor(0, 150, reference, bands).reached, null);
  assert.equal(overview.positionFor(0, 150, reference, bands).next.id, "top50");
  assert.equal(overview.positionFor(150, 150, reference, bands).next, null);
  assert.equal(overview.positionFor(120, 150, { top1: 100, top5: 100 }, bands).reached.id, "top1");
  assert.equal(overview.positionFor(100, 150, null, bands), null);
  assert.equal(overview.positionFor(100, 150, { top1: NaN, top5: 151 }, bands), null);
  assert.equal(overview.positionFor(-1, 150, reference, bands), null);
  assert.equal(overview.positionFor(151, 150, reference, bands), null);
});

async function mark(page, correct, count, blank = 0) {
  for (let index = 1; index <= count; index += 1) {
    await page.locator('[data-question="' + index + '"][data-field="status"]').selectOption(index <= correct ? "correct" : index <= correct + blank ? "blank" : "wrong");
  }
  await page.locator(".review-form-actions button[type=submit]").click();
}

test("saved paper comparisons preserve the scores, coverage and sources of the selected paper", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    for (const [program, year, form, correct, count, selector, expected, source] of [
      ["aime", 2020, "I", 8, 15, ".paper-profile-count-position", "낮은 점수 3,210명 · 동점 400명 · 높은 점수 629명", "p2.itc.cn"],
      ["aime", 2019, "I", 8, 15, ".paper-profile-count-position", "낮은 점수 2,034명 · 동점 248명 · 높은 점수 448명", "img.jingsailian.com"],
      ["aime", 2021, "I", 0, 15, ".paper-profile-count-position", "높은 점수 4,610명", "img.jingsailian.com"],
      ["aime", 2020, "II", 8, 15, ".paper-profile-score-summary", "평균 6.13 · 중앙값 6", "www.ivytrack.org"],
      ["amc8", 2019, "", 20, 25, ".paper-profile-count-position", "낮은 점수 91,676명 · 동점 918명 · 높은 점수 2,040명", "web.archive.org"],
      ["amc10", 2025, "B", 15, 25, ".paper-profile-count-position", "낮은 점수 22,780–22,883명 · 동점 146–152명 · 높은 점수 2,173–2,274명", "maa.edvistas.com"]
    ]) {
      const grade = program === "amc8" ? 7 : 9;
      await page.goto(base + `/competition-paper-review.html?view=details&grade=${grade}&program=${program}&year=${year}&form=${form}&locale=ko`);
      await mark(page, correct, count);
      await page.locator("#save-diagnostic").click();
      const card = page.locator(".saved-diagnostic-entry").filter({ has: page.locator(`a[href*="year=${year}"][href*="program=${program}"]${form ? '[href*="form=' + form + '"]' : ""}`) }).first();
      const row = card.locator(selector);
      assert.equal(await row.count(), 1, [program, year, form, await page.locator("#saved-diagnostic-list").innerText()].join("\n"));
      assert.equal(await card.locator("[data-paper-memo]").count(), 0);
      assert.equal(await row.locator("span").textContent(), expected);
      assert.equal(new URL(await row.locator("a").getAttribute("href")).hostname, source);
      if (program === "amc10" && year === 2025) {
        assert.equal(await row.evaluate(node => node.nextElementSibling?.matches(".paper-score-position-band")), true);
        assert.equal(await card.locator(".paper-score-position-band").getAttribute("data-band-total"), "25204");
        assert.doesNotMatch(await card.locator(".paper-score-position-band").textContent(), /N=/);
      }
      assert.equal(await card.locator('a[href*="competition-paper-review.html?"]').count(), 1);
      if (year === 2021) assert.match(await card.textContent(), /0점 인원은 확인되지 않아요/);
      if (program === "aime" && year === 2020 && form === "II") assert.match(await card.locator("h3").textContent(), /2020 AOIME/);
      if (program === "amc10") assert.match(await card.locator(".paper-profile-score-interval").textContent(), /점 이상.*점 이하/);
      if (program === "aime" && year === 2020) {
        const original = page.locator("#book-official");
        assert.equal(await original.isVisible(), form === "I");
        assert.match(await page.locator("#archive-print-link").getAttribute("href"),
          form === "I" ? /isinj\.com\/mt-aime\/2020AIME-IProblems\.pdf$/ : /live\.poshenloh\.com.*aime-2020ii-exam\.pdf$/i);
        assert.match(await page.locator("#archive-solutions-link").getAttribute("href"),
          form === "I" ? /live\.poshenloh\.com.*2020I\/solutions$/ : /isinj\.com\/mt-aime\/2020AOIME-IISolutions\.pdf$/);
      }
      await page.reload();
      assert.equal(await card.locator(selector + " > span").textContent(), expected);
      const timeline = page.locator(`.paper-cumulative-group[data-program="${program}"] .paper-profile-timeline`);
      await timeline.locator("summary").click();
      assert.equal(await timeline.locator(selector + " > span").filter({ hasText: expected }).count(), 1);
      for (const locale of ["en", "zh-Hans"]) {
        await page.locator("[data-boarding-content-locale]").selectOption(locale);
        await page.evaluate(() => GFIELDContentI18n.refresh());
        assert.doesNotMatch(await row.textContent(), /[가-힣]/);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      }
    }
    await page.locator(".saved-diagnostic-entry").filter({ hasText: "2025 AMC 10 B" }).getByRole("link", { name: "打开本场试卷" }).click();
    await page.waitForURL(/program=amc10&year=2025&form=B&locale=zh-Hans/);
  } finally {
    await page.close();
  }
});

test("partial historical AMC count tables retain available comparisons without a position band", async function () {
  const page = await browser.newPage();
  try {
    await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc10&year=2020&form=B&locale=ko");
    await mark(page, 19, 25);
    await page.locator("#save-diagnostic").click();
    const card = page.locator(".saved-diagnostic-entry").filter({ has: page.locator('a[href*="year=2020"][href*="form=B"]') }).first();
    const position = card.locator(".paper-profile-count-position");
    assert.equal(await position.count(), 1);
    assert.match(await position.textContent(), /동점 .*높은 점수/);
    assert.equal(await card.locator(".paper-score-position-band").count(), 0);
    assert.doesNotMatch(await card.textContent(), /0점 인원은 확인되지 않아요/);
  } finally {
    await page.close();
  }
});

test("2026 AMC 10 and 12 keep each published report separate from the attainable AIME score ranges", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 840 } });
  try {
    for (const [program, correct, blank, low, high, cutoff] of [
      ["amc10", 16, 2, 99, 100.5, 100],
      ["amc12", 14, 0, 84, 85.5, 85]
    ]) {
      for (const form of ["A", "B"]) {
        await page.goto(base + `/competition-paper-review.html?view=details&grade=9&program=${program}&year=2026&form=${form}&locale=ko`);
        await mark(page, correct, 25, blank);
        assert.equal(await page.locator("#paper-score-current").textContent(), `${low} / 150`);
        assert.equal(await page.locator("#paper-score-cutoff").textContent(), `${cutoff} / 150`);
        assert.equal(await page.locator("#amc-aime-cutoff-bands small").textContent(), "기준에 도달하려면 1.5점 더 필요");
        assert.equal(await page.locator("#amc-aime-attainable-below").textContent(), `0–${low}점`);
        assert.equal(await page.locator("#amc-aime-attainable-reached").textContent(), `${high}–150점`);
        assert.equal(await page.locator("#amc-aime-attainable-bands").isVisible(), true);
        const expectedTop25 = { amc10: { A: 57, B: 51 }, amc12: { A: 52.5, B: 51 } };
        assert.equal(await page.locator('.paper-score-row[data-band="top25"]').getAttribute("data-threshold"), String(expectedTop25[program][form]));
        assert.match(await page.locator(".paper-score-paper").textContent(), new RegExp(`2026 AMC ${program.slice(3)} ${form}`));
        assert.match(await page.locator("#amc-aime-cutoff-source").getAttribute("href"), /^https:\/\/maa\.org\//);

        await mark(page, correct, 25, blank + 1);
        assert.equal(await page.locator("#paper-score-current").textContent(), `${high} / 150`);
        assert.equal(await page.locator("#amc-aime-cutoff-bands small").textContent(), "이번 연습에서 기준 이상");
      }
    }
    for (const [locale, summary, reason, range, country] of [
      ["en", /Practice score 85\.5 \/ 150.*AIME registration score requirement 85 points/, /Practice score meets/, "85.5–150 points", /United States and Canada/],
      ["zh-Hans", /练习得分 85\.5 \/ 150.*AIME 报名分数要求 85 分/, /本次练习已达/, "85.5–150 分", /美国和加拿大/]
    ]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await page.evaluate(() => GFIELDContentI18n.refresh());
      assert.match(await page.locator("#amc-aime-cutoff-summary").textContent(), summary);
      assert.match(await page.locator("#amc-aime-cutoff-bands small").textContent(), reason);
      assert.equal(await page.locator("#amc-aime-attainable-reached").textContent(), range);
      assert.match(await page.locator("#amc-aime-cutoff-note-copy").textContent(), country);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc12&year=2025&form=B&locale=zh-Hans");
    await mark(page, 15, 25);
    assert.equal(await page.locator("#amc-aime-cutoff-reference").isVisible(), true);
    assert.equal(await page.locator("#amc-aime-attainable-bands").isVisible(), false);
  } finally {
    await page.close();
  }
});

test("same-paper score, distribution band and AIME cutoff appear together above detailed results", async function () {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc10&year=2025&form=A");
  await mark(page, 20, 25);
  assert.equal(await page.locator("#paper-score-current").textContent(), "120 / 150");
  assert.match(await page.locator("#paper-score-band").textContent(), /상위 5% 기준점 이상/);
  assert.equal(await page.locator(".paper-score-row.is-current").getAttribute("data-band"), "top5");
  assert.equal(await page.locator(".paper-score-row.is-current").getAttribute("data-threshold"), "112.5");
  assert.equal(await page.locator(".paper-score-row").count(), 7);
  assert.equal(await page.locator("#paper-score-cutoff").textContent(), await page.locator("#amc-aime-cutoff-bands span").textContent());
  assert.equal(await page.locator(".paper-score-fact a").first().getAttribute("href"), await page.locator("#amc-cohort-source").getAttribute("href"));
  assert.ok(await page.locator("#paper-score-overview").evaluate(function (node) {
    return node.compareDocumentPosition(document.getElementById("report-metrics")) & Node.DOCUMENT_POSITION_FOLLOWING;
  }));
  const next = await page.locator(".paper-score-actions a").last().getAttribute("href");
  assert.equal(next, await page.locator("#report-follow-up-link").getAttribute("href"));
  await page.close();
});

test("partial answers and an unsupported year never inherit a previous distribution", async function () {
  const page = await browser.newPage();
  await page.goto(base + "/competition-paper-review.html?view=details&grade=7&program=amc10&year=2025&form=A");
  await page.locator('[data-question="1"][data-field="status"]').selectOption("correct");
  await page.locator(".review-form-actions button[type=submit]").click();
  assert.equal(await page.locator(".paper-score-row").count(), 0);
  assert.match(await page.locator("#paper-score-band").textContent(), /답안 입력 후 비교/);
  await page.locator("#archive-year").selectOption("2000", { force: true });
  assert.equal(await page.locator(".review-report").isVisible(), false);
  await mark(page, 25, 25);
  assert.equal(await page.locator(".paper-score-row").count(), 0);
  assert.match(await page.locator("#paper-score-band").textContent(), /이 회차의 전체 응시자 기준점 자료가 아직 없어요/);
  assert.equal(await page.locator(".paper-score-fact a").count(), 0);
  await page.close();
});

test("AIME uses its own original-paper score scale and published cohort", async function () {
  const page = await browser.newPage();
  await page.goto(base + "/competition-paper-review.html?view=details&grade=8&program=aime&year=2025&form=I");
  await mark(page, 10, 15);
  assert.equal(await page.locator("#paper-score-current").textContent(), "10 / 15");
  assert.equal(await page.locator(".paper-score-row.is-current").getAttribute("data-band"), "top10");
  assert.equal(await page.locator(".paper-score-row.is-current").getAttribute("data-threshold"), "10");
  assert.equal(await page.locator("#paper-score-cutoff").count(), 0);
  assert.equal(await page.locator(".paper-score-grade").count(), 0);
  assert.equal(await page.locator('.paper-score-fact a[href="#aime-score-counts"]').count(), 1);
  assert.match(await page.locator(".paper-score-paper").textContent(), /2025 AIME I/);
  await page.close();
});

test("AIME points directly to each paper's available cohort evidence without grade comparisons", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=aime&year=2020&form=II&locale=ko");
    await mark(page, 8, 15);
    const overview = page.locator("#paper-score-overview");
    const band = overview.locator("#paper-score-band");
    const counts = page.locator("#aime-score-counts");
    const countsLink = overview.locator('a[href="#aime-score-counts"]');
    const summaryLink = overview.locator('a[href="#aime-archived-summary"]');
    for (const [locale, label, summary] of [
      ["ko", "성적 자료 보기", "평균 6.13 · 중앙값 6"],
      ["en", "View archived results", "Mean 6.13 · Median 6"],
      ["zh-Hans", "查看成绩存档", "平均分 6.13 · 中位数 6"]
    ]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await page.evaluate(() => GFIELDContentI18n.refresh());
      await page.waitForFunction(expected => document.getElementById("paper-score-band")?.textContent === expected, summary);
      assert.equal(await band.textContent(), summary);
      assert.equal(await summaryLink.textContent(), label);
      assert.equal(await countsLink.count(), 0);
      assert.equal(await overview.locator(".paper-score-grade, .paper-score-row").count(), 0);
      if (locale !== "ko") assert.doesNotMatch(await overview.textContent(), /[가-힣]/);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    await summaryLink.click();
    assert.equal(new URL(page.url()).hash, "#aime-archived-summary");

    await page.locator("#archive-form").selectOption("I", { force: true });
    await mark(page, 8, 15);
    assert.equal(await summaryLink.count(), 0);
    assert.equal(await band.textContent(), await page.locator("#aime-score-counts-position").textContent());
    assert.equal(await countsLink.textContent(), "查看各分数的人数");
    assert.equal(await counts.getAttribute("open"), null);
    await countsLink.focus();
    await page.keyboard.press("Enter");
    assert.equal(await counts.getAttribute("open"), "");
    assert.equal(await counts.locator("tbody tr[aria-current=true] td").textContent(), "400");
    assert.equal(new URL(page.url()).hash, "#aime-score-counts");
  } finally {
    await page.close();
  }
});

test("the diagnostic overview switches language and fits phone, tablet and desktop widths", async function () {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", function (error) { errors.push(error.message); });
  await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc10&year=2025&form=A");
  await mark(page, 20, 25);
  for (const locale of ["en", "zh-Hans", "ko"]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    await page.evaluate(function () { GFIELDContentI18n.refresh(); });
    assert.equal(await page.locator("#paper-score-current").textContent(), "120 / 150");
    assert.equal(await page.locator(".paper-score-row.is-current").getAttribute("data-band"), "top5");
    if (locale !== "ko") assert.doesNotMatch(await page.locator("#paper-score-overview").textContent(), /[가-힣]/);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width: width, height: 900 });
      assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth <= innerWidth; }), true, locale + " at " + width);
    }
  }
  assert.deepEqual(errors, []);
  await page.close();
});

test("same-grade comparison keeps the matched chart population and source detail route", async function () {
  const page = await browser.newPage();
  await page.goto(base + "/competition-paper-review.html?view=details&grade=7&program=amc10&year=2020&form=A");
  await mark(page, 20, 25);
  const row = page.locator('.paper-score-grade-row:has(a[href="#amc-grade-percentile-reference"])');
  assert.equal(await row.count(), 1);
  assert.equal(await row.locator("p").textContent(), await page.locator("#amc-grade-percentile-position").textContent());
  assert.equal(await row.locator("small").textContent(), await page.locator("#amc-grade-percentile-summary").textContent());
  assert.match(await row.textContent(), /2020 AMC 10 A · 7학년 · 차트 학년 표본 n=2,070/);
  assert.match(await row.locator("p").textContent(), /낮은 점수 2,031명 · 동점 6명 · 높은 점수 33명/);
  assert.equal(await page.locator("#amc-grade-percentile-boundary").isVisible(), true);
  assert.equal(await page.locator("#amc-grade-percentile-source").getAttribute("href"), "https://www.testdaily.cn/12172/");
  for (const [locale, expected] of [["en", /2,031 below your score · 6 at your score · 33 above your score/],
    ["zh-Hans", /2,031 人分数较低 · 6 人与你同分 · 33 人分数较高/]]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    await page.evaluate(function () { GFIELDContentI18n.refresh(); });
    assert.doesNotMatch(await page.locator("#paper-score-overview").textContent(), /[가-힣]/);
    assert.match(await row.locator("p").textContent(), expected);
    assert.match(await page.locator("#amc-grade-percentile-position").textContent(), expected);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth <= innerWidth; }), true);
  await page.goto(base + "/competition-paper-review.html?view=details&grade=12&program=amc12&year=2020&form=A&locale=ko");
  await mark(page, 15, 25);
  assert.match(await row.locator("p").textContent(), /낮은 점수 9,091명 · 동점 98명 · 높은 점수 886명/);
  await page.locator("#archive-year").selectOption("2021", { force: true });
  await page.locator("#archive-form").selectOption("C", { force: true });
  await mark(page, 15, 25);
  assert.equal(await row.count(), 1);
  assert.match(await row.locator("p").textContent(), /높은 점수 1,076명 · 동점 96명/);
  assert.match(await row.locator("small").textContent(), /52.5점 이상 기록 5,750명/);
  for (const [locale, expected] of [["en", /1,076 above your score · 96 at your score/],
    ["zh-Hans", /1,076 人分数较高 · 96 人与你同分/]]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    await page.evaluate(function () { GFIELDContentI18n.refresh(); });
    assert.match(await row.locator("p").textContent(), expected);
    assert.doesNotMatch(await row.locator("small").textContent(), /[가-힣]/);
  }
  await mark(page, 7, 25);
  assert.equal(await page.locator("#amc-grade-percentile-boundary").isVisible(), false);
  assert.doesNotMatch(await row.locator("p").textContent(), /1,076/);
  await page.close();
});

test("same-grade feedback keeps the seasonal paper and distinguishes an exact cutoff", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(base + "/competition-paper-review.html?view=details&grade=12&program=amc12&year=2021&form=C&locale=ko");
    const statuses = page.locator('[data-field="status"]');
    for (let index = 0; index < 25; index++) {
      await statuses.nth(index).selectOption(index < 12 ? "correct" : index < 14 ? "blank" : "wrong");
    }
    const submit = page.locator(".review-form-actions button[type=submit]");
    await submit.click();
    assert.equal(await page.locator("#paper-score-current").textContent(), "75 / 150");
    const cutoff = page.locator("#amc-grade-percentile-boundary");
    for (const [locale, season, wording] of [
      ["ko", "가을", /75백분위 경계인 75점과 같아요/],
      ["en", "Fall", /matches the 75th percentile cutoff of 75 points/],
      ["zh-Hans", "秋季", /等于第 75 百分位的分数线 75 分/]
    ]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await page.evaluate(function () { GFIELDContentI18n.refresh(); });
      const paper = "2021 AMC 12 A · " + season;
      assert.ok((await page.locator("#amc-grade-percentile-title").textContent()).startsWith(paper + " · "));
      assert.ok((await page.locator("#amc-grade-percentile-summary").textContent()).includes(paper + " · "));
      assert.match(await cutoff.textContent(), wording);
      assert.equal(await page.evaluate(function () { return document.documentElement.scrollWidth <= innerWidth; }), true);
    }
    await page.locator("[data-boarding-content-locale]").selectOption("ko");
    await statuses.nth(12).selectOption("correct");
    await submit.click();
    assert.equal(await page.locator("#paper-score-current").textContent(), "79.5 / 150");
    assert.match(await cutoff.textContent(), /75백분위 경계\(75점\)를 넘었어요/);
  } finally {
    await page.close();
  }
});

test("historical AMC8 keeps its complete score-frequency reference when percentile cutoffs are absent", async function () {
  const page = await browser.newPage();
  await page.goto(base + "/competition-paper-review.html?view=details&grade=7&program=amc8&year=2005");
  await mark(page, 20, 25);
  assert.equal(await page.locator("#amc8-overall-cohort-reference").isVisible(), true);
  assert.equal(await page.locator("#paper-score-band").textContent(), await page.locator("#amc8-overall-cohort-result").textContent());
  assert.equal(await page.locator('.paper-score-fact a[href="#amc8-overall-cohort-reference"]').count(), 1);
  assert.equal(await page.locator(".paper-score-row").count(), 0);
  assert.doesNotMatch(await page.locator("#paper-score-band").textContent(), /아직 없어요/);
  await page.close();
});


test("grading in English keeps copied comparison headings translatable back into Korean", async function () {
  const page = await browser.newPage();
  await page.goto(base + "/competition-paper-review.html?view=details&grade=7&program=amc8&year=2022&locale=en");
  await mark(page, 20, 25);
  await page.locator("[data-boarding-content-locale]").selectOption("ko");
  await page.evaluate(function () { GFIELDContentI18n.refresh(); });
  const row = page.locator('.paper-score-grade-row:has(a[href="#amc-grade-reference"])');
  assert.equal(await row.locator("a").textContent(), await page.locator("#amc-grade-reference-title").textContent());
  assert.match(await row.locator("a").textContent(), /학년별 평균/);
  assert.match(await page.locator("#paper-score-overview").textContent(), /점수 분포와 등급 구간/);
  await page.close();
});

test("all score intervals expose exact lower/upper boundaries including ties and the maximum", async function () {
  const page = await browser.newPage();
  await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc10&year=2025&form=A");
  await mark(page,20,25);
  assert.equal(await page.locator("#paper-score-bounds").textContent(),"112.5점 이상 · 123점 이하");
  await page.locator(".paper-score-intervals summary").click();
  assert.equal(await page.locator(".paper-score-intervals tbody tr").count(),8);
  assert.deepEqual(await page.locator('.paper-score-intervals tr.is-current td').allTextContents(),["112.5점","123점 이하"]);
  await page.goto(base + "/competition-paper-review.html?view=details&grade=8&program=aime&year=2025&form=II");
  await mark(page,12,15);
  await page.locator(".paper-score-intervals summary").click();
  assert.equal(await page.locator("#paper-score-bounds").textContent(),"12점");
  assert.equal(await page.locator('.paper-score-intervals tr[data-range="top5"]').count(),0,"equal-score cutoffs share one nonempty interval");
  await page.locator("#save-diagnostic").click();
  assert.equal(await page.locator(".saved-diagnostic-entry .paper-profile-score-interval span").first().textContent(), "12점");
  await page.locator("[data-boarding-content-locale]").selectOption("en");
  assert.equal(await page.locator("#paper-score-bounds").textContent(), "12 points");
  assert.equal(await page.locator(".saved-diagnostic-entry .paper-profile-score-interval span").first().textContent(), "12 points");
  await page.locator("[data-boarding-content-locale]").selectOption("zh-Hans");
  assert.equal(await page.locator("#paper-score-bounds").textContent(), "12 分");
  assert.equal(await page.locator(".saved-diagnostic-entry .paper-profile-score-interval span").first().textContent(), "12 分");
  await page.close();
});

test("three actual saved original-paper results produce a range and persist without individual answers", async function () {
  const context = await browser.newContext({viewport:{width:390,height:844}});
  const page = await context.newPage();
  await page.clock.install({time:new Date("2026-11-15T03:00:00Z")});
  const errors=[];page.on("pageerror", error=>errors.push(error.message));
  for (const [year,correct,date] of [[2023,15,"2026-11-01"],[2024,20,"2026-11-02"],[2025,18,"2026-11-03"]]) {
    await page.goto(base + `/competition-paper-review.html?view=details&grade=9&program=amc10&year=${year}&form=A`);
    await openReviewOptions(page);await page.locator("#review-exam-date").fill(date);
    await mark(page,correct,25);
    await page.locator("#save-diagnostic").click();
    assert.equal(await page.locator("#save-diagnostic").isDisabled(),true);
  }
  assert.equal(await page.locator("#paper-score-forecast-value").textContent(),"90–120 / 150점");
  const saved = await page.evaluate(()=>GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory(9,"amc10"));
  assert.equal(saved.length,3);
  assert.deepEqual(saved.map(x=>x.paper.points).sort((a,b)=>a-b),[90,108,120]);
  assert.equal(saved.every(x=>!("responses" in x) && !("answers" in x)),true);
  // Earlier saved summaries have no structured paper metadata; exact original labels remain usable.
  await page.evaluate(()=>{
    const key="gmap-local-learning-record-v1:competition-diagnostic-history-v1";
    const archive=JSON.parse(localStorage.getItem(key));
    archive.records.forEach(record=>delete record.paper);
    localStorage.setItem(key,JSON.stringify(archive));
  });
  await page.reload();
  await mark(page,18,25);
  assert.equal(await page.locator("#paper-score-forecast-value").textContent(),"90–120 / 150점");
  // A later perfect repeat of the same paper cannot become a fourth paper or inflate the range.
  await openReviewOptions(page);await page.locator("#review-exam-date").fill("2026-11-10");
  await mark(page,25,25);
  await page.locator("#save-diagnostic").click();
  assert.equal(await page.locator("#paper-score-forecast-value").textContent(),"90–120 / 150점");
  await page.locator("#paper-score-forecast details summary").click();
  assert.equal(await page.locator("#paper-score-forecast li").count(),3);
  await page.locator(".paper-score-intervals summary").click();
  for(const locale of ["en","zh-Hans","ko"]){
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    await page.evaluate(()=>GFIELDContentI18n.refresh());
    assert.match(await page.locator("#paper-score-forecast-value").textContent(),/90–120/);
    if(locale!=="ko")assert.doesNotMatch(await page.locator("#paper-score-overview").textContent(),/[가-힣]/);
    for(const width of [320,390,768,1440]){
      await page.setViewportSize({width,height:900});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,locale+" "+width);
    }
  }
  // Deleting a contributing result updates the range immediately.
  await page.locator('[data-remove-diagnostic="'+saved.find(x=>x.paper.year===2023).id+'"]').click();
  assert.match(await page.locator("#paper-score-forecast-value").textContent(),/3회가 필요/);
  await openReviewOptions(page);await page.locator("#review-grade").selectOption("8");
  await mark(page,25,25);
  assert.match(await page.locator("#paper-score-forecast-value").textContent(),/3회가 필요/);
  assert.deepEqual(errors,[]);
  await context.close();
});

test("AMC forecast uses the sitting date and skips the awarded-point paper while preserving its score comparison", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.clock.install({ time: new Date("2026-12-13T04:00:00Z") });
    const examDate = page.locator("#review-exam-date");
    const forecast = page.locator("#paper-score-forecast-value");
    const open = (year, form) => page.goto(base + `/competition-paper-review.html?view=details&grade=10&program=amc12&year=${year}&form=${form}&locale=ko`);
    for (const [year, form, date, correct, itemCount] of [
      [2024, "A", "2026-12-01", 12, 25], [2024, "B", "2026-12-03", 15, 25],
      [2025, "B", "2026-12-07", 19, 25], [2025, "A", "2026-12-04", 0, 24]
    ]) {
      await open(year, form);
      await openReviewOptions(page);
      await examDate.fill(date);
      await mark(page, correct, itemCount);
      await page.locator("#save-diagnostic").click();
    }
    const adjusted = page.locator(".saved-diagnostic-entry").filter({ has: page.locator('a[href*="year=2025"][href*="form=A"]') });
    assert.equal(await page.locator("#paper-score-current").textContent(), "6 / 150");
    assert.equal(await page.locator("#paper-score-forecast").count(), 0);
    assert.equal(await adjusted.locator(".paper-profile-score-interval").count(), 1);
    assert.equal(await adjusted.locator(".paper-profile-forecast-label").count(), 0);

    await open(2026, "A");
    await openReviewOptions(page);
    await examDate.fill("2026-12-02");
    await mark(page, 20, 25);
    assert.match(await forecast.textContent(), /3회가 필요/);
    await examDate.fill("2026-12-14");
    assert.equal(await forecast.textContent(), "72–114 / 150점");
    await examDate.fill("2026-12-05");
    assert.equal(await forecast.textContent(), "72–120 / 150점");
    await page.locator("#save-diagnostic").click();
    const saved = page.locator(".saved-diagnostic-entry").filter({ has: page.locator('a[href*="year=2026"][href*="form=A"]') });
    assert.match(await saved.locator(".paper-profile-forecast-label").textContent(), /72–120/);
    const timelineRow = page.locator(".paper-profile-timeline li").filter({ hasText: "2025 AMC 12 A" });
    assert.equal(await timelineRow.locator(".paper-profile-score-interval").count(), 1);
    assert.equal(await timelineRow.locator(".paper-profile-history-forecast").count(), 0);
  } finally {
    await page.close();
  }
});

test("recovered fall reports show score intervals and retain their source notes in all languages", async function () {
  const page=await browser.newPage();
  for(const [program,form,grade,lower,upper] of [["amc10","C",9,75,99],["amc12","D",10,69,102]]){
    await page.goto(base+`/competition-paper-review.html?view=details&grade=${grade}&program=${program}&year=2021&form=${form}&locale=ko`);
    await mark(page,15,25);
    assert.equal(await page.locator("#paper-score-bounds").textContent(),`${lower}점 이상 · ${upper}점 이하`);
    assert.match(await page.locator("#amc-cohort-stats").textContent(),/표준편차/);
    for(const locale of ["en","zh-Hans"]){
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await page.evaluate(()=>GFIELDContentI18n.refresh());
      assert.doesNotMatch(await page.locator("#amc-cohort-source-note").textContent(),/[가-힣]/);
      assert.doesNotMatch(await page.locator("#paper-score-overview").textContent(),/[가-힣]/);
    }
  }
  await page.close();
});

test("an early paper without verified scoring does not ask for records to create an impossible forecast",async function(){
 const page=await browser.newPage();
 await page.goto(base+"/competition-paper-review.html?view=details&grade=10&program=amc12&year=1950");
 await mark(page,30,50);
 assert.match(await page.locator("#paper-score-current").textContent(),/정답 30 \/ 50/);
 assert.equal(await page.locator("#paper-score-forecast").count(),0);
 assert.equal(await page.locator("#paper-score-bounds").count(),0);
 await page.close();
});

test("each saved paper retains its profile and as-of forecast while cumulative weak concepts link to practice",async function(){
 const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage();
 await page.clock.install({time:new Date("2026-11-16T03:00:00Z")});const errors=[];page.on("pageerror",error=>errors.push(error.message));
 for(const [year,date] of [[2023,"2026-11-01"],[2024,"2026-11-02"],[2025,"2026-11-03"]]){
  await page.goto(base+`/competition-paper-review.html?view=details&grade=9&program=amc10&year=${year}&form=A&locale=ko`);
  await openReviewOptions(page);await page.locator("#review-exam-date").fill(date);
  for(let q=1;q<=25;q++){
   await page.locator(`[data-question="${q}"][data-field="status"]`).selectOption("wrong");
   await page.locator(`[data-question="${q}"][data-field="domain"]`).selectOption(q<=5?"algebra":q<=10?"geometry":"unclassified");
   if(q<=5)await page.locator(`[data-question="${q}"][data-field="status"]`).selectOption("correct");
  }
  await page.locator('[data-question="6"][data-field="reason"]').selectOption("reading");
  await page.locator('.review-form-actions button[type=submit]').click();
  assert.match(await page.locator('#current-paper-learning-profile .paper-strengths').textContent(),/식과 대수 관계/);
  assert.match(await page.locator('#current-paper-learning-profile .paper-review-areas').textContent(),/기하 도형과 측정/);
  await page.locator('#save-diagnostic').click();
 }
 const group=page.locator('.paper-cumulative-group[data-grade="9"][data-program="amc10"]');
 assert.match(await group.locator(':scope > summary').textContent(),/누적 3회/);
 assert.equal(await page.locator('.saved-paper-learning-profile').count(),3);
 assert.equal(await page.locator('.saved-paper-learning-profile .paper-strengths [data-domain="algebra"]').count(),3);
 assert.equal(await page.locator('.saved-paper-learning-profile .paper-review-areas [data-domain="geometry"]').count(),3);
 const recurring=group.locator('.paper-recurring-concepts [data-concept="modular-arithmetic"]');
 assert.equal(await recurring.count(),1,JSON.stringify(await page.evaluate(()=>GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory(9,"amc10").map(r=>({paper:r.paper,concepts:r.concepts})))));assert.match(await recurring.textContent(),/2회/);
 const href=await recurring.locator('a').getAttribute('href');assert.match(href,/amc10-practice.html/);assert.match(href,/sourceConcepts=modular-arithmetic/);
 await group.locator('.paper-profile-timeline summary').click();
 const timeline=group.locator('.paper-profile-timeline li');assert.equal(await timeline.count(),3);
 assert.match(await timeline.nth(0).textContent(),/3회가 필요/);assert.match(await timeline.nth(2).textContent(),/30–30/);
 // Add a later result: earlier expected ranges must not change with later knowledge.
 await page.goto(base+'/competition-paper-review.html?view=details&grade=9&program=amc10&year=2026&form=A&locale=ko');
 await openReviewOptions(page);await page.locator('#review-exam-date').fill('2026-11-13');await mark(page,25,25);await page.locator('#save-diagnostic').click();
 await group.locator('.paper-profile-timeline summary').click();
 assert.match(await group.locator('.paper-profile-timeline li').nth(2).textContent(),/30–30/);
 assert.match(await group.locator('.paper-profile-timeline li').nth(3).textContent(),/30–150/);
 if(!await recurring.locator('a').first().isVisible())await group.locator('.paper-recurring-concepts > details > summary').click();
 await recurring.locator('a').first().click();assert.match(page.url(),/amc10-practice.html/);
 await page.locator('.problem-card').first().waitFor();
 await page.goBack();
 for(const locale of ['en','zh-Hans','ko']){
  await page.locator('[data-boarding-content-locale]').selectOption(locale);await page.evaluate(()=>GFIELDContentI18n.refresh());
  if(locale!=='ko'){
   assert.doesNotMatch(await page.locator('#paper-learning-accumulated').textContent(),/[가-힣]/);
   assert.doesNotMatch(await page.locator('.saved-paper-learning-profile').first().textContent(),/[가-힣]/);
  }
  for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,locale+' '+width);}
 }
 const data=await page.evaluate(()=>GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory(9,'amc10'));
 assert.ok(data.every(x=>Array.isArray(x.concepts)&&x.concepts.length>0));
 assert.doesNotMatch(JSON.stringify(data),/"answer"|"responses"|"questionNumber"/);
 const contributing=data.find(x=>x.paper.year===2024);await page.locator(`[data-remove-diagnostic="${contributing.id}"]`).click();
 assert.equal(await recurring.count(),0);assert.match(await group.locator(':scope > summary').textContent(),/누적 3회/);
 assert.deepEqual(errors,[]);await context.close();
});

test("blanks count in per-paper and saved strength profiles rather than turning three correct answers into a false strength",async function(){
 const page=await browser.newPage();
 await page.goto(base+'/competition-paper-review.html?view=details&grade=9&program=amc10&year=2025&form=A&locale=ko');
 await openReviewOptions(page);await page.locator('#review-exam-date').fill('2026-11-15');
 for(let q=1;q<=10;q++){
  await page.locator(`[data-question="${q}"][data-field="status"]`).selectOption(q<=3?'wrong':'blank');
  await page.locator(`[data-question="${q}"][data-field="domain"]`).selectOption('algebra');
  if(q<=3)await page.locator(`[data-question="${q}"][data-field="status"]`).selectOption('correct');
 }
 await page.locator('.review-form-actions button[type=submit]').click();
 assert.equal(await page.locator('#current-paper-learning-profile .paper-strengths [data-domain="algebra"]').count(),0);
 assert.match(await page.locator('#current-paper-learning-profile .paper-review-areas').textContent(),/3\/10 · 30%/);
 await page.locator('#save-diagnostic').click();
 assert.match(await page.locator('.saved-diagnostic-entry-domains > div').first().textContent(),/3\/10 · 30%/);
 assert.equal(await page.locator('.paper-cumulative-group').count(),0,'partial papers remain per-paper evidence rather than entering completed-paper totals');
 await page.close();
});

test("canonical original years remain visible after memo edits, partial saves and same-day attempts",async function(){
 const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage();
 await page.clock.install({time:new Date('2026-11-17T03:00:00Z')});
 for(const year of [2025,2024]){
  await page.goto(base+`/competition-paper-review.html?view=details&grade=9&program=amc10&year=${year}&form=A&locale=ko`);
  await openReviewOptions(page);await page.locator('#review-paper-label').fill('가을 복습');await openReviewOptions(page);await page.locator('#review-exam-date').fill('2026-11-16');
  await page.locator('[data-question="1"][data-field="status"]').selectOption('correct');await page.locator('.review-form-actions button[type=submit]').click();
  assert.match(await page.locator('.paper-score-paper').textContent(),new RegExp(`${year} AMC 10 A`));
  assert.equal(await page.locator('.paper-score-attempt-date').textContent(),'응시 날짜 · 2026-11-16');
  await page.locator('#save-diagnostic').click();
 }
 assert.equal(await page.locator('.saved-diagnostic-entry').count(),2);
 assert.deepEqual((await page.locator('.saved-diagnostic-entry-heading h3').allTextContents()).sort(),['2024 AMC 10 A · Grade 9','2025 AMC 10 A · Grade 9']);
 await openReviewOptions(page);await page.locator('#review-paper-label').fill('다른 메모');await page.locator('.review-form-actions button[type=submit]').click();await page.locator('#save-diagnostic').click();
 assert.equal(await page.locator('.saved-diagnostic-entry').count(),2);
 await page.reload();
 assert.deepEqual((await page.locator('.saved-diagnostic-entry-heading h3').allTextContents()).sort(),['2024 AMC 10 A · Grade 9','2025 AMC 10 A · Grade 9']);
 assert.equal(await page.locator('.saved-diagnostic-entry-heading time').first().getAttribute('datetime'),'2026-11-16');
 // The actual 2021 fall form is independent of a misleading note and a 2026 practice date.
 await page.goto(base+'/competition-paper-review.html?view=details&grade=9&program=amc10&year=2021&form=C&locale=ko');
 await openReviewOptions(page);await page.locator('#review-paper-label').fill('2025 AMC 10 B');await openReviewOptions(page);await page.locator('#review-exam-date').fill('2026-11-16');
 await mark(page,25,25);await page.locator('#save-diagnostic').click();
 const card=page.locator('.saved-diagnostic-entry').filter({has:page.locator('.saved-diagnostic-entry-heading h3', {hasText:'2021 AMC 10 A'})});
 assert.equal(await card.count(),1);assert.match(await card.locator('h3').textContent(),/2021 AMC 10 A · 가을/);
 assert.match(await card.locator('h3').textContent(),/Grade 9/);assert.match(await card.textContent(),/메모 · 2025 AMC 10 B/);
 assert.match(await card.locator('time').textContent(),/응시 날짜 · 2026-11-16/);
 for(const locale of ['en','zh-Hans','ko']){
  await page.locator('[data-boarding-content-locale]').selectOption(locale);await page.evaluate(()=>GFIELDContentI18n.refresh());
  assert.match(await card.locator('h3').textContent(),/2021 AMC 10 A/);
  assert.deepEqual((await page.locator('[data-paper-memo]').allTextContents()).sort(), ['2025 AMC 10 B','가을 복습','다른 메모'].sort());
  if(locale!=='ko')assert.doesNotMatch(await card.locator('.saved-diagnostic-entry-heading').textContent(),/[가-힣]/);
  for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,locale+' '+width);}
 }
 const records=await page.evaluate(()=>GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory(9,'amc10'));
 assert.equal(records.length,3);assert.deepEqual(records.find(r=>r.paper.year===2024).paper,{year:2024,form:'A'});
 assert.equal(records.find(r=>r.paper.year===2021).paper.form,'C');
 await context.close();
});

async function openReviewOptions(page) {
 if (await page.locator("#review-extra-options").getAttribute("open") === null) await page.locator("#review-extra-options > summary").click();
}

test("AIME II shows the selected paper's distribution counts and keeps ties separate in three languages", async function () {
  const page = await browser.newPage();
  await page.goto(base + "/competition-paper-review.html?view=details&grade=8&program=aime&year=2026&form=II");
  await mark(page, 10, 15);
  const details = page.locator("#aime-score-counts");
  assert.equal(await details.isVisible(), true);
  assert.equal(await details.locator("tr[aria-current=true] th").textContent(), "10");
  assert.equal(await details.locator("tr[aria-current=true] td").textContent(), "36");
  assert.match(await page.locator("#aime-cohort-source").getAttribute("href"), /amccomp=81062/);
  for (const locale of ["ko", "en", "zh-Hans"]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    const position = await page.locator("#aime-score-counts-position").textContent();
    assert.match(position, /513/);
    assert.match(position, /36/);
    if (locale !== "ko") assert.doesNotMatch(position, /[가-힣]/);
  }
  await details.locator("summary").click();
  assert.equal(await details.locator("tbody tr").count(), 16);
  await page.locator("[data-boarding-content-locale]").selectOption("ko");
  await page.locator("#archive-form").selectOption("I", { force: true });
  await mark(page, 10, 15);
  assert.equal(await details.isVisible(), true);
  assert.match(await details.locator("summary").textContent(), /범위/);
  assert.match(await details.locator("#aime-score-counts-method").textContent(), /4,747명/);
  assert.match(await details.locator("#aime-score-counts-position").textContent(), /3,807–3,812명 · 동점 264–265명 · 높은 점수 671–676명/);
  assert.equal(await details.locator("tbody tr").count(), 16);
  assert.equal(await details.locator("tr[aria-current=true] td").textContent(), "264–265");
  assert.match(await details.locator("a").getAttribute("href"), /amccomp=81061/);
  for (const [locale, expected] of [["en", /264–265 at your score/], ["zh-Hans", /264–265 人与你同分/]]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    await page.waitForFunction(pattern => new RegExp(pattern).test(document.querySelector("#aime-score-counts-position").textContent), expected.source);
  }
  await page.close();
});

test("historical AMC score tables keep full and partial cohorts separate from award thresholds", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc10&year=2020&form=A&locale=ko");
  await mark(page, 15, 25);
  const panel = page.locator("#amc-historical-score-counts");
  const position = panel.locator("#amc-historical-counts-position");
  await panel.locator("summary").click();
  assert.match(await panel.textContent(), /36,010/);
  assert.match(await position.textContent(), /31,557.*479/);
  assert.match(await page.locator("#amc-cohort-stats").textContent(), /36,152/);
  assert.equal(await panel.locator("tr[aria-current=true] th").textContent(), "90");
  assert.equal(await panel.locator("tbody tr").count(), 101);
  assert.equal(await panel.locator("a").getAttribute("href"), "https://www.testdaily.cn/12172/");
  for (const [locale, expected] of [["en", /below your score/], ["zh-Hans", /低于你的分数/], ["ko", /낮은 점수/]]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    await page.waitForFunction(pattern => new RegExp(pattern).test(document.querySelector("#amc-historical-counts-position").textContent), expected.source);
    assert.match(await position.textContent(), expected);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  await page.locator("#archive-form").selectOption("B", { force: true });
  await mark(page, 18, 25);
  if (await panel.getAttribute("open") === null) await panel.locator("summary").click();
  assert.match(await panel.textContent(), /100.5점부터/);
  assert.match(await position.textContent(), /높은 점수 778명.*106명/);
  assert.equal(await panel.locator("a").getAttribute("href"), "https://www.sohu.com/a/403665922_120086105");
  assert.match(await page.locator("#amc-cohort-stats").textContent(), /26,553/);
  await mark(page, 15, 25);
  assert.match(await position.textContent(), /확인할 수 없어요/);
  await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc10&year=2021&form=C&locale=ko");
  await mark(page, 15, 25);
  await panel.locator("summary").click();
  assert.match(await panel.textContent(), /52.5점부터/);
  assert.match(await position.textContent(), /높은 점수 2,852명.*344명/);
  await mark(page, 5, 25);
  assert.match(await position.textContent(), /내 점수의 응시 인원은 보존본에서 확인할 수 없어요/);
  assert.equal(await panel.locator("[aria-current=true]").count(), 0);
  await page.locator("#archive-form").selectOption("A", { force: true });
  await mark(page, 15, 25);
  if (await panel.getAttribute("open") === null) await panel.locator("summary").click();
  assert.match(await panel.locator("#amc-historical-counts-scope").textContent(), /그래프 표본 24,817명/);
  assert.equal(await panel.locator("tr[aria-current=true] td").textContent(), "384–445");
  assert.equal(await panel.locator("tbody tr").count(), 101);
  await page.close();
});

test("the recovered 2009 MAA item row appears for the selected national report cohort", async function () {
  const page = await browser.newPage();
  await page.goto(base + "/competition-paper-review.html?view=details&grade=7&program=amc8&year=2009&population=maa-national&locale=ko");
  await page.locator('[data-question="3"][data-field="status"]').selectOption("wrong");
  await page.locator(".paper-mark-row").nth(2).locator('[data-omr-choice="A"]').click();
  await page.locator(".review-form-actions button[type=submit]").click();
  const row = page.locator('[data-review-question="3"]');
  assert.match(await row.textContent(), /82.13%/);
  assert.match(await row.textContent(), /11.82%/);
  assert.equal(await row.locator('a[href*="docslib.org"]').count(), 1);
  assert.match(await page.locator("#report-review-items-note").textContent(), /151,367명/);
  await page.close();
});

test("older AIME counts identify the archived sample and do not show official bands", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 850 } });
  const samples = [
    [2019, "I", "2,730", "jingsailian.com", 16],
    [2021, "I", "4,610", "jingsailian.com", 15],
    [2021, "II", "1,551", "artofproblemsolving.com", 16]
  ];
  for (const [year, form, total, host, rows] of samples) {
    await page.goto(base + `/competition-paper-review.html?view=details&grade=8&program=aime&year=${year}&form=${form}&locale=ko`);
    await mark(page, 10, 15);
    const details = page.locator("#aime-score-counts");
    await details.locator("summary").click();
    assert.ok((await details.textContent()).includes(total));
    assert.match(await details.locator("a").getAttribute("href"), new RegExp(host));
    assert.equal(await details.locator("tbody tr").count(), rows);
    assert.equal(await page.locator("#aime-cohort-reference").isVisible(), false);
    assert.equal(await page.locator(".paper-score-row").count(), 0);
    assert.equal(await page.locator("#score-estimate-policy").isVisible(), false);
    await page.locator("[data-boarding-content-locale]").selectOption("en");
    assert.match(await details.locator("a").textContent(), /Published source/);
  }
  await page.goto(base + "/competition-paper-review.html?view=details&grade=8&program=aime&year=2022&form=II&locale=ko");
  await mark(page, 10, 15);
  assert.equal(await page.locator("#aime-score-counts").isVisible(), false);
  await page.close();
});

test("2019 score-count ranges follow the selected form and source in each interface language", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc10&year=2019&form=B&locale=ko");
  await mark(page, 15, 25);
  const panel = page.locator("#amc-historical-score-counts");
  const position = panel.locator("#amc-historical-counts-position");
  const countsLink = page.locator('#paper-score-overview a[href="#amc-historical-score-counts"]');
  const summaryLink = page.locator('#paper-score-overview a[href="#amc-cohort-reference"]');
  assert.equal(await countsLink.textContent(), "점수별 인원 보기");
  assert.equal(await panel.getAttribute("open"), null);
  await countsLink.focus();
  await page.keyboard.press("Enter");
  assert.equal(await panel.getAttribute("open"), "");
  assert.equal(new URL(page.url()).hash, "#amc-historical-score-counts");
  assert.match(await panel.locator("summary").textContent(), /응시 인원 범위/);
  assert.match(await panel.locator("#amc-historical-counts-scope").textContent(), /그래프 표본 23,832명/);
  assert.match(await position.textContent(), /20,883–21,051명 · 동점 281–286명 · 높은 점수 2,500–2,663명/);
  assert.equal(await panel.locator("tr[aria-current=true] td").textContent(), "281–286");
  assert.equal(await panel.locator("a").getAttribute("href"), "https://mathcontest.org/sites/default/files/AMC10B-2019-Score-Distribution.pdf");
  for (const [locale, expected] of [["en", /281–286 at your score/], ["zh-Hans", /281–286 人与你同分/]]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    await page.waitForFunction(pattern => new RegExp(pattern).test(document.querySelector("#amc-historical-counts-position").textContent), expected.source);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  await page.goto(base + "/competition-paper-review.html?view=details&grade=12&program=amc12&year=2019&form=B&locale=ko");
  await mark(page, 25, 25);
  await panel.locator("summary").click();
  assert.match(await position.textContent(), /19,106명 · 동점 10명 · 높은 점수 0명/);
  await page.locator("#archive-form").selectOption("A", { force: true });
  await mark(page, 15, 25);
  if (await panel.getAttribute("open") === null) await panel.locator("summary").click();
  assert.match(await panel.locator("#amc-historical-counts-scope").textContent(), /그래프 표본 34,476명/);
  assert.equal(await panel.locator("tr[aria-current=true] td").textContent(), "84–153");
  assert.equal(await panel.locator("a").getAttribute("href"), "https://www.testdaily.cn/12172/");
  await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc10&year=2019&form=A&locale=ko");
  await mark(page, 15, 25);
  assert.equal(await panel.isVisible(), false);
  assert.equal(await countsLink.count(), 0);
  assert.equal(await summaryLink.textContent(), "성적 자료 보기");
  await summaryLink.click();
  assert.equal(new URL(page.url()).hash, "#amc-cohort-reference");
  const stats = page.locator("#amc-cohort-stats");
  const note = page.locator("#amc-cohort-source-note");
  assert.match(await stats.textContent(), /전체 응시 42,101명 · 학교 1,920곳 · 평균 51.66 · 만점 22명/);
  assert.match(await note.textContent(), /점수별 인원표는 확보하지 못했습니다/);
  assert.deepEqual(await note.locator("a").evaluateAll(nodes => nodes.map(link => new URL(link.href).hostname)),
    ["www.ivytrack.org", "sections.maa.org", "www.testdaily.cn", "ivyleaguecenter.org"]);
  for (const [locale, expected, sourceNote] of [
    ["en", /42,101 participants · 1,920 schools · Average score 51.66 · 22 perfect scores/, /Counts for each score are unavailable/],
    ["zh-Hans", /42,101 人参赛 · 1,920 所学校 · 平均分 51.66 · 22 人获满分/, /各分数对应的人数暂无资料/]
  ]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    await page.waitForFunction(pattern => new RegExp(pattern).test(document.querySelector("#amc-cohort-stats").textContent), expected.source);
    assert.match(await note.textContent(), sourceNote);
    assert.equal(await summaryLink.textContent(), locale === "en" ? "View archived results" : "查看成绩存档");
  }
  await page.close();
});

test("exact AMC score counts show all three positions in the same cohort", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=amc10&year=2020&form=A&locale=ko");
    await mark(page, 15, 25);
    const countsLink = page.locator('#paper-score-overview a[href="#amc-historical-score-counts"]');
    await countsLink.click();
    const position = page.locator("#amc-historical-counts-position");
    for (const [locale, label, expected] of [
      ["ko", "점수별 인원 보기", /낮은 점수 31,557명 · 같은 점수 479명 · 높은 점수 3,974명/],
      ["en", "View counts by score", /31,557 below your score · 479 at your score · 3,974 above your score/],
      ["zh-Hans", "查看各分数的人数", /31,557 人低于你的分数 · 479 人与你同分 · 3,974 人高于你的分数/]
    ]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await page.waitForFunction(pattern => new RegExp(pattern).test(document.querySelector("#amc-historical-counts-position").textContent), expected.source);
      assert.match(await position.textContent(), expected);
      assert.equal(await countsLink.textContent(), label);
      assert.equal(await page.locator('#amc-historical-score-counts [aria-current="true"] th').textContent(), "90");
    }
    assert.match(await page.locator("#amc-historical-counts-scope").textContent(), /36,010/);
    assert.equal(await page.locator('.paper-score-fact a[href="#amc-cohort-reference"]').count(), 0);
  } finally {
    await page.close();
  }
});

test("EduView chart ranges show scores with identified bars and keep official cutoffs visible", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const panel = page.locator("#amc-historical-score-counts");
  const expected = [
    { path: "amc8&year=2025", correct: 20, cohort: /79,524명/, score: "20", range: "1,245–1,280", rows: 26 },
    { path: "amc10&year=2022&form=B", correct: 15, cohort: /22,885명.*확인할 수 있는 막대/, score: "90", range: "242–248", rows: 63 }
  ];
  for (const sample of expected) {
    await page.goto(base + "/competition-paper-review.html?view=details&grade=9&program=" + sample.path + "&locale=ko");
    await mark(page, sample.correct, 25);
    await panel.locator("summary").click();
    assert.match(await panel.locator("#amc-historical-counts-scope").textContent(), sample.cohort);
    assert.equal(await panel.locator("tbody tr").count(), sample.rows);
    assert.equal(await panel.locator("tr[aria-current=true] th").textContent(), sample.score);
    assert.equal(await panel.locator("tr[aria-current=true] td").textContent(), sample.range);
    assert.equal(await page.locator(".paper-score-row").count(), 7);
  }
  await page.locator('[data-question="21"][data-field="status"]').selectOption("blank");
  for (let i = 1; i <= 20; i += 1) await page.locator(`[data-question="${i}"][data-field="status"]`).selectOption("correct");
  await page.locator('[data-question="22"][data-field="status"]').selectOption("blank");
  await page.locator(".review-form-actions button[type=submit]").click();
  assert.equal(await page.locator("#paper-score-current").textContent(), "123 / 150");
  assert.match(await panel.locator("#amc-historical-counts-position").textContent(), /확인할 수 없어요/);
  assert.equal(await panel.locator("[aria-current=true]").count(), 0);
  await page.close();
});

test("2020 AMC 8 shows upper score counts overall and for the selected grade", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base + "/competition-paper-review.html?view=details&grade=7&program=amc8&year=2020&locale=ko");
  const chart = page.locator("#amc-historical-score-counts");
  const grade = page.locator("#amc8-global-grade-score-reference");
  await mark(page, 20, 25);
  assert.equal(await chart.locator("tbody tr").count(), 14);
  assert.equal(await chart.locator("tr[aria-current=true] th").textContent(), "20");
  assert.equal(await chart.locator("tr[aria-current=true] td").textContent(), "398");
  assert.match(await chart.locator("#amc-historical-counts-position").textContent(), /높은 점수 714명.*398명/);
  assert.match(await grade.locator("#amc8-global-grade-score-value").textContent(), /높은 점수 212명 · 동점 125명/);
  assert.match(await grade.locator("#amc8-global-grade-score-summary").textContent(), /12점 이상 기록 6,946명/);
  for (const [locale, expected] of [["en", /212 above your score/], ["zh-Hans", /212 人分数较高/]]) {
    await page.locator("[data-boarding-content-locale]").selectOption(locale);
    await page.evaluate(function () { GFIELDContentI18n.refresh(); });
    assert.match(await grade.locator("#amc8-global-grade-score-value").textContent(), expected);
  }
  await mark(page, 10, 25);
  assert.equal(await grade.isVisible(), false);
  assert.equal(await chart.locator("tr[aria-current=true]").count(), 0);
  await page.close();
});

test("verified concepts connect distinct original papers to the same workbook and preserve the score range", async function () {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await context.route("https://**/*", route => new URL(route.request().url()).origin === new URL(base).origin
    ? route.continue() : route.abort());
  await page.clock.install({time: new Date("2026-11-16T03:00:00Z")});
  try {
    const entries = [
      { year: 2020, missed: 22, date: "2026-11-01", points: 24 },
      { year: 2022, missed: 11, date: "2026-11-02", points: 24 },
      { year: 2025, missed: null, date: "2026-11-03", points: 25 },
    ];
    const tag = "verified-reversing-changes";
    const row = page.locator('#paper-learning-accumulated .paper-recurring-concepts [data-concept="' + tag + '"]');
    const current = page.locator('#current-paper-learning-profile [data-concept="' + tag + '"]');
    for (const entry of entries) {
      await page.goto(base + "/competition-paper-review.html?view=details&grade=7&program=amc8&year=" + entry.year + "&locale=ko");
      await openReviewOptions(page);
      await page.locator("#review-exam-date").fill(entry.date);
      const answers = await page.evaluate(({year, missed}) =>
        Array.from({length:25}, (_, index) => {
          const {acceptedAnswers} = GFIELDAMCOriginalAnswerKeyReference.answerFor("amc8",year,"",index+1);
          return index+1 === missed ? [..."ABCDE"].find(answer => !acceptedAnswers.includes(answer)) : acceptedAnswers[0];
        }), entry);
      for (const [index, answer] of answers.entries()) {
        await page.locator('[data-question="' + (index + 1) + '"][data-field="answer"]').selectOption(answer,{force:true});
      }
      await page.locator("#apply-answer-key").click();
      await page.locator(".review-form-actions button[type=submit]").click();
      assert.equal(await page.locator("#paper-score-current").textContent(), entry.points + " / 25");
      if (entry.missed) {
        assert.equal(await current.count(), 1, "the graded paper should show its verified concept");
        const currentLink = new URL(await current.locator("a").getAttribute("href"), base);
        assert.equal(currentLink.searchParams.get("sourceYear"), String(entry.year));
        assert.equal(currentLink.searchParams.get("cluster"), "contest-reversing-changes");
      }
      await page.locator("#save-diagnostic").click();
    }
    assert.equal(await page.locator("#paper-score-forecast-value").textContent(), "24–25 / 25점");
    assert.equal(await row.count(),1);
    assert.match(await row.textContent(),/조건에 맞게 거꾸로 계산하기.*2회/);
    for (const [locale, label] of [["en",/Work backwards using the rules/],["zh-Hans",/根据条件倒推/]]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      assert.match(await row.textContent(),label);
      assert.doesNotMatch(await row.textContent(), /[가-힣]/);
      const workbookLink = row.locator('a[href*="cluster=contest-reversing-changes"]');
      const [workbook] = await Promise.all([page.waitForEvent("popup"), workbookLink.click()]);
      await workbook.locator("#unit-concepts").waitFor();
      const query = new URL(workbook.url()).searchParams;
      assert.equal(query.get("sourceProgram"),"amc8");
      assert.equal(query.get("sourceYear"),"2022");
      assert.equal(query.get("studyGrade"),"7");
      assert.equal(query.get("locale"),locale);
      assert.equal(query.get("cluster"),"contest-reversing-changes");
      assert.equal(query.has("sourceQuestions"),false);
      const practice = workbook.locator('[data-item-id="reversing-changes-01"]');
      await practice.locator("input").fill("37");
      await practice.locator("input").press("Enter");
      await practice.locator(".choice-feedback.correct").waitFor();
      await workbook.close();
    }
    await page.reload();
    assert.equal(await row.count(),1);
    const data = await page.evaluate(() => GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory(7,"amc8"));
    for (const year of [2020,2022]) {
      const stored = data.find(record => record.paper.year === year);
      assert.deepEqual(stored.concepts.find(c => c.id === tag),{id:tag,correct:0,wrong:1,blank:0});
    }
    assert.doesNotMatch(JSON.stringify(data), /"answer"|"responses"|"questionNumber"/);
    await page.locator('[data-remove-diagnostic="' + data.find(record => record.paper.year === 2020).id + '"]').click();
    assert.equal(await row.count(),0);
    assert.deepEqual(errors,[]);
  } finally {
    await context.close();
  }
});

test("Kangaroo restores the correct edition and the 117-point result after reload", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(base + "/competition-paper-review.html?view=details&grade=7&program=kangaroo&year=2019&locale=ko");
    const originalUrl = await page.evaluate(function () {
      const paper = GFIELDKangarooPaperLibrary.paperFor(7, 2019);
      const seeded = GFIELDLocalLearningRecord.storage.saveCompetitionDiagnostic({
        schemaVersion: "gfield-competition-diagnostic-v1", id: "legacy-us", programId: "kangaroo", programTitle: "Math Kangaroo", grade: 7, paperLabel: paper.title,
        paper: { year: 2019, form: "7-8", points: 120, max: 120 }, examDate: "2026-11-01",
        summary: { itemCount: 30, correct: 30, wrong: 0, blank: 0, unmarked: 0, attempted: 30, domainClassified: 0, reasonClassified: 0 },
        domains: ["algebra", "number", "geometry", "counting", "data", "functions"].map(id => ({ id, correct: 0, wrong: 0, blank: 0, attempted: 0 })),
        reasons: [], blankReasons: []
      });
      if (!seeded) throw Error("Could not seed a legacy US record");
      return paper.paperUrl;
    });

    const keyPdf = process.env.GFIELD_KANGAROO_2019_KEY_PDF;
    if (keyPdf) {
      const answers = await page.evaluate(() => GFIELDKangarooPaperLibrary.paperFor(7, 2019).officialKey.answers);
      await page.locator("#kangaroo-key-file").setInputFiles(keyPdf);
      await page.locator("#kangaroo-key-state").filter({ hasText: "2019년 공식 정답표" }).waitFor();
      for (const [index, choice] of answers.entries()) {
        if (index === 5) continue;
        await page.locator(`.paper-mark-row:has([data-question="${index + 1}"]) [data-omr-choice="${choice}"]`).click();
      }
      await page.locator(".review-form-actions button[type=submit]").click();
    } else {
      await page.locator("#kangaroo-grading-options").evaluate(options => { options.open = true; });
      await page.locator("#kangaroo-mode").click();
      for (let number = 1; number <= 30; number += 1) {
        const input = page.locator(`[data-field="status"][data-question="${number}"]`);
        if (number === 6) assert.equal(await input.isDisabled(), true);
        else await input.selectOption("correct");
      }
      await page.locator(".review-form-actions button[type=submit]").click();
    }
    assert.equal(await page.locator("#paper-score-current").textContent(), "117 / 117");
    assert.equal(await page.locator("#paper-score-forecast").count(), 0);
    if (!keyPdf) await page.locator("#save-diagnostic").click();
    const stored = await page.evaluate(() => GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory(7, "kangaroo"));
    assert.equal(stored.length, 2);
    const saved = stored.find(record => record.paper.edition === "cyprus");
    assert.deepEqual([saved.paper.points, saved.paper.max, saved.summary.correct, saved.summary.voided], [117, 117, 29, 1]);
    await page.reload();

    const legacy = page.locator(".saved-diagnostic-entry").filter({ has: page.locator(`a[href="${originalUrl}"]`) });
    const current = page.locator(".saved-diagnostic-entry").filter({ has: page.locator('a[href*="year=2019"][href*="form=7-8"]') });
    assert.match(await legacy.locator(".paper-profile-score").textContent(), /120 \/ 120/);
    assert.match(await current.locator(".paper-profile-score").textContent(), /117 \/ 117/);
    assert.equal(await current.locator(".paper-profile-forecast-label").count(), 0);
    assert.equal(await page.locator('[data-kangaroo-year="2019"] .paper-complete-badge').textContent(), "✓ 117/117");
    const groups = page.locator('.paper-cumulative-group[data-program="kangaroo"]');
    assert.equal(await groups.count(), 2);
    const adjusted = groups.locator("xpath=self::*[@data-edition='cyprus']");
    const timeline = adjusted.locator(".paper-profile-timeline");
    await timeline.locator("summary").click();
    assert.match(await timeline.innerText(), /117 \/ 117/);
    assert.equal(await timeline.locator(".paper-profile-history-forecast").count(), 0);
    assert.equal(await page.locator("#saved-diagnostic-list [data-paper-memo]").count(), 0);

    for (const [locale, us, cyprus, score] of [
      ["ko", "미국판", "원본", "지필드 진단 점수"],
      ["en", "US edition", "Original", "GFIELD review score"],
      ["zh-Hans", "美国版", "原卷", "GFIELD诊断分数"]
    ]) {
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await page.evaluate(() => GFIELDContentI18n.refresh());
      assert.match(await groups.locator("xpath=self::*[@data-edition='us']").locator(":scope > summary").innerText(), new RegExp(us));
      assert.match(await adjusted.locator(":scope > summary").innerText(), new RegExp(cyprus));
      assert.match(await current.locator(".paper-profile-score").innerText(), new RegExp(score));
      if (locale !== "ko") assert.doesNotMatch(await adjusted.locator(":scope > summary").innerText(), /[가-힣]/u);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test("Kangaroo keeps the 2026 U.S. award-list counts on saved U.S. papers only", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  const widths = [320, 740, 1280];
  try {
    await page.goto(base + "/competition-paper-review.html?view=details&grade=7&program=kangaroo&year=2026&locale=ko");
    await page.locator("#kangaroo-grading-options").evaluate(options => { options.open = true; });
    await page.locator("#kangaroo-mode").click();
    await page.locator('[data-field="status"]').evaluateAll(controls => {
      controls.forEach((control, index) => {
        control.value = index < 27 ? "correct" : "blank";
        control.dispatchEvent(new Event("change", { bubbles: true }));
      });
    });
    await page.locator(".review-form-actions button[type=submit]").click();
    assert.equal(await page.locator("#paper-score-current").textContent(), "105 / 120");
    assert.equal(await page.locator("#paper-score-overview .kangaroo-award-counts").count(), 0);
    await page.locator("#save-diagnostic").click();
    const archived = await page.evaluate(() => GFIELDLocalLearningRecord.storage.saveCompetitionDiagnostic({
      schemaVersion: "gfield-competition-diagnostic-v1", id: "2026-us-archive", programId: "kangaroo",
      programTitle: "Math Kangaroo", grade: 7, paperLabel: GFIELDKangarooPaperLibrary.paperFor(7, 2026).title,
      paper: { year: 2026, form: "7-8", points: 105, max: 120 }, examDate: "2026-11-29",
      summary: { itemCount: 30, correct: 27, wrong: 0, blank: 3, unmarked: 0, attempted: 27, domainClassified: 0, reasonClassified: 0 },
      domains: ["algebra", "number", "geometry", "counting", "data", "functions"].map(id => ({ id, correct: 0, wrong: 0, blank: 0, attempted: 0 })),
      reasons: [], blankReasons: []
    }));
    assert.ok(archived);
    await page.reload();

    const saved = page.locator("#saved-diagnostic-list .kangaroo-award-counts");
    assert.equal(await saved.count(), 1);
    assert.match(await saved.innerText(), /같은 수상자 36명 · 더 높은 점수 115명/u);
    assert.match(await saved.innerText(), /공개 명단 285명 · 최저 98점/u);
    const summary = saved.locator("summary");
    await summary.click();
    assert.deepEqual(await saved.locator("tr.is-current th, tr.is-current td").allTextContents(), ["13", "105", "36"]);
    assert.equal(await saved.locator("tbody tr").count(), 20);
    assert.match(await saved.locator("a").getAttribute("href"), /grade-7-national-winners\/$/u);
    for (const [index, [locale, label]] of [
      ["ko", /전국 수상자 명단 속 점수 분포/u],
      ["en", /Scores on the national winners list/u],
      ["zh-Hans", /全国获奖名单中的分数分布/u]
    ].entries()) {
      await page.setViewportSize({ width: widths[index], height: index === 1 ? 360 : 740 });
      await page.locator("[data-boarding-content-locale]").selectOption(locale);
      await page.evaluate(() => GFIELDContentI18n.refresh());
      assert.match(await summary.innerText(), label);
      if (locale !== "ko") assert.doesNotMatch(await saved.innerText(), /[가-힣]/u);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }

    await page.goto(base + "/competition-paper-review.html?view=details&grade=3&program=kangaroo&year=2026&locale=ko");
    await page.locator("#kangaroo-grading-options").evaluate(options => { options.open = true; });
    await page.locator("#kangaroo-mode").click();
    await mark(page, 24, 24);
    assert.equal(await page.locator("#paper-score-current").textContent(), "96 / 96");
    assert.equal(await page.locator("#paper-score-overview .kangaroo-award-counts").count(), 0);
  } finally {
    await page.close();
  }
});
