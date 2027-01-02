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
  await page.goto(base + "/boarding-roadmap.html?grade=7#my-study");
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
  await page.waitForFunction(() => localStorage.getItem("gfield-unit-workbook:7.NS.A:v1") === "complete-v1");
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

test("new contest concepts open the matching workbook lesson with its source questions and language", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.route("https://**/*", route => route.abort());
  const cases = [
    ["amc10&year=2025&form=A&grade=9", [1, 4, 7], "4,7", "systems", "algebra1", "systems-inequalities", 1, "en", /Solutions of simultaneous equations/],
    ["aime&year=2020&form=I&grade=9", [2, 3], "2", "logarithms", "algebra2", "exponential-logarithmic-models", 3, "zh-Hans", /对数式与指数式的互化/],
    ["aime&year=2025&form=I&grade=10", [8, 9], "8", "complex-numbers", "algebra2", "sequences-complex-extensions", 2, "ko", /복소수의 곱과 이차방정식/],
    ["amc10&year=2019&form=A&grade=9", [5], "5", "sequences", "algebra2", "sequences-complex-extensions", 1, "en", /sequence/i],
    ["amc10&year=2019&form=A&grade=9", [13], "13", "circle-angles", "geometry", "circles", 1, "zh-Hans", /圆心角.*圆周角/],
    ["amc10&year=2019&form=A&grade=9", [12], "12", "mean-and-median", "unit", "6.SP.B", 0, "ko", /평균|중앙값/],
    ["amc8&year=2024&grade=7", [23], "23", "factors", "unit", "6.NS.B", 0, "ko", /최대공약수/],
    ["amc8&year=2022&grade=7", [4], "4", "reflection", "geometry", "transformations-congruence", 1, "en", /reflection/i],
    ["amc10&year=2022&form=A&grade=9", [15], "15", "cyclic-quadrilaterals", "geometry", "circles", 2, "zh-Hans", /圆内接四边形/],
    ["amc10&year=2026&form=B&grade=9", [4], "4", "rational-equations", "algebra2", "rational-expressions", 3, "en", /rational equation/i],
    ["amc8&year=2022&grade=7", [12], "12", "equally-likely-outcomes", "unit", "7.SP.C", 0, "ko", /확률/],
    ["amc10&year=2022&form=B&grade=9", [12], "12", "ordered-pair-probability", "unit", "7.SP.C", 0, "zh-Hans", /概率/],
    ["amc8&year=2025&grade=7", [13], "13", "remainders", "unit", "contest-remainders", 0, "ko", /나머지/],
    ["amc8&year=2026&grade=7", [17], "17", "product-and-arrangement", "unit", "contest-counting", 0, "en", /How many/],
    ["amc10&year=2025&form=A&grade=9", [24], "24", "unordered-selections", "unit", "contest-counting", 0, "zh-Hans", /多少/],
    ["aime&year=2023&form=II&grade=10", [15], "15", "remainders", "unit", "contest-remainders", 0, "en", /remainder/],
    ["amc8&year=2025&grade=7", [23], "23", "difference-of-squares", "algebra2", "polynomial-structure", 3, "en", /factor/i],
    ["amc8&year=2018&grade=7", [15], "15", "circle-and-sector-area", "geometry", "circles", 3, "zh-Hans", /扇形/],
    ["amc8&year=2019&grade=7", [9], "9", "prisms-and-cylinders", "geometry", "measurement-modeling", 2, "ko", /원기둥/],
    ["amc10&year=2024&form=B&grade=9", [14], "14", "geometric-probability", "unit", "contest-geometric-probability", 0, "zh-Hans", /卡片/],
    ["amc10&year=2024&form=A&grade=9", [4], "4", "extrema", "unit", "contest-extrema", 0, "en", /Find the maximum/],
    ["amc10&year=2025&form=B&grade=9", [1], "1", "floor-ceiling", "unit", "contest-floor-ceiling", 0, "zh-Hans", /求⌊/],
    ["amc8&year=2022&grade=7", [25], "25", "recursive-probability", "unit", "contest-recursive-probability", 0, "ko", /공정한 동전/],
    ["amc12&year=2024&form=A&grade=10", [10], "10", "trig-identities", "unit", "contest-trig-identities", 0, "ko", /예각/],
    ["amc12&year=2024&form=B&grade=10", [22], "22", "triangle-rules", "unit", "contest-triangle-rules", 0, "zh-Hans", /已知A/],
    ["amc10&year=2025&form=B&grade=9", [13], "13", "special-right-triangles", "geometry", "similarity-right-triangles", 3, "en", /Trigonometric Ratios/],
    ["amc8&year=2025&grade=7", [2], "2", "place-value-bases", "unit", "contest-place-value", 0, "ko", /57,402/],
    ["aime&year=2024&form=II&grade=10", [6], "6", "place-value-bases", "unit", "contest-place-value", 0, "zh-Hans", /五进制数/],
    ["amc8&year=2023&grade=7", [4], "4", "primes-and-divisors", "unit", "contest-prime-factors", 0, "en", /How many primes/],
    ["amc8&year=2026&grade=7", [24], "24", "factorial-factors", "unit", "contest-prime-factors", 0, "zh-Hans", /48!/],
    ["amc10&year=2026&form=B&grade=9", [3], "3", "solid-measurement", "unit", "contest-solid-measurement", 0, "en", /radius of the circular slice/],
    ["amc8&year=2023&grade=7", [17], "17", "polyhedron-net", "unit", "contest-polyhedron", 0, "ko", /마주 보는 면/],
    ["amc10&year=2023&form=A&grade=9", [18], "18", "polyhedron-net", "unit", "contest-polyhedron", 0, "zh-Hans", /凸多面体/],
    ["aime&year=2024&form=I&grade=10", [14], "14", "solid-measurement", "unit", "contest-solid-measurement", 0, "en", /space diagonal/],
    ["amc10&year=2022&form=A&grade=9", [18, 23], "18,23", "plane-transformations", "unit", "contest-figure-transformations", 0, "zh-Hans", /反射/],
    ["aime&year=2020&form=I&grade=10", [1], "1", "triangle-angles", "unit", "contest-triangle-angles", 0, "en", /exterior angle/],
    ["amc8&year=2025&grade=7", [15, 16], "15,16", "pairing", "unit", "contest-pairing", 0, "zh-Hans", /选取|选数/],
    ["amc8&year=2023&grade=7", [1, 3], "1,3", "evaluation-order", "unit", "6.EE.A", 0, "ko", /거듭제곱|값을/],
    ["amc12&year=2026&form=B&grade=11", [7], "7", "recursive-probability", "unit", "contest-recursive-probability", 0, "en", /fair coin/],
    ["amc8&year=2020&grade=7", [21], "21", "recurrence", "unit", "contest-recurrence", 0, "ko", /이동 순서/],
    ["aime&year=2021&form=II&grade=10", [8], "8", "recurrence", "unit", "contest-recurrence", 0, "zh-Hans", /路径/],
    ["amc8&year=2026&grade=7", [3], "3", "pythagorean-length", "geometry", "similarity-right-triangles", 2, "en", /similarity/i],
    ["amc12&year=2023&form=A&grade=10", [15], "15", "right-triangle-projection", "geometry", "similarity-right-triangles", 3, "ko", /삼각비/],
    ["amc8&year=2024&grade=7", [22], "22", "circle-and-sector-area", "geometry", "circles", 3, "zh-Hans", /扇形/],
    ["amc8&year=2019&grade=7", [25], "25", "multisets", "unit", "contest-multisets", 0, "ko", /칸막이/],
    ["amc10&year=2020&form=B&grade=8", [5], "5", "multisets", "unit", "contest-multisets", 0, "en", /repetition/],
    ["aime&year=2024&form=I&grade=10", [6], "6", "multisets", "unit", "contest-multisets", 0, "zh-Hans", /可重复组合/],
    ["amc8&year=2026&grade=7", [23], "23", "circle-and-sector-area", "geometry", "circles", 3, "en", /arc length/i],
    ["amc8&year=2019&grade=7", [11], "11", "overlapping-counts", "unit", "contest-overlapping-counts", 0, "ko", /두 반에 모두/],
    ["amc10&year=2021&form=A&grade=9", [24], "24", "parallel-line-distance", "geometry", "coordinate-geometry", 3, "en", /quadrilateral/i],
    ["amc12&year=2021&form=B&grade=10", [3], "3", "rational-equations", "algebra2", "rational-expressions", 3, "zh-Hans", /有理方程/],
    ["aime&year=2024&form=I&grade=10", [8], "8", "incircle-area", "unit", "contest-triangle-centres", 0, "en", /inradius/],
    ["amc12&year=2024&form=B&grade=10", [24], "24", "incircle-area", "unit", "contest-triangle-centres", 0, "ko", /내접원/]
  ];
  try {
    for (const [paper, marks, matching, node, course, unit, lesson, locale, title] of cases) {
      await page.goto(base + "/competition-paper-review.html?program=" + paper + "&locale=" + locale);
      for (const question of marks) await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption("wrong");
      await page.locator(".review-form-actions button[type=submit]").click();
      const concept = page.locator("#report-concept-path-link");
      const source = new URL(await concept.getAttribute("href"), base);
      assert.equal(source.searchParams.get("conceptNode"), node);
      assert.equal(source.searchParams.get("sourceQuestions"), matching);
      const practice = new URL(await page.locator("#report-follow-up-link").getAttribute("href"), base);
      assert.equal(practice.searchParams.get("sourceQuestions"), marks.join(","));
      if (node === "plane-transformations") {
        const tags = practice.searchParams.get("sourceConcepts").split(",");
        assert.ok(tags.includes("transformation") && tags.includes("symmetry"));
        assert.ok(!tags.includes("plane-transformations"));
      }
      await concept.click();
      await page.locator(`[data-concept-node="${node}"][aria-pressed="true"]`).waitFor();
      const contestPractice = page.locator('.concept-path-detail a[href*="practice.html"]');
      if (await contestPractice.count()) {
        const context = new URL(await contestPractice.getAttribute("href"), base);
        assert.equal(context.searchParams.get("grade"), source.searchParams.get("grade"));
        assert.equal(context.searchParams.get("locale"), locale);
      }
      if (node === "pairing") {
        assert.match(practice.searchParams.get("sourceConcepts"), /pairing-and-grouping/);
        assert.doesNotMatch(practice.searchParams.get("sourceConcepts"), /paired-sums-and-bounds/);
      }
      const material = page.locator(`.concept-path-detail a[href*="${course}-workbook.html"]`);
      await material.click();
      const addressed = new URL(page.url());
      assert.equal(addressed.searchParams.get("locale"), locale);
      if (lesson) {
        const linked = page.locator(`#lesson-${unit}-${lesson} .lesson-title`);
        await linked.waitFor();
        assert.match(await linked.textContent(), title);
        assert.equal(addressed.hash, "#lesson-" + unit + "-" + lesson);
        if (node === "pythagorean-length") {
          assert.match(await page.locator("#lesson-similarity-right-triangles-2").innerText(), /hypotenuse.*13/);
        }
        if (node === "right-triangle-projection") {
          assert.match(await page.locator("#lesson-similarity-right-triangles-3").innerText(), /수평으로 이동한 거리/);
        }
        if (node === "circle-and-sector-area" && locale === "zh-Hans") {
          assert.match(await page.locator("#lesson-circles-3").innerText(), /截面积/);
        }
        if (node === "difference-of-squares") {
          const content = page.locator("#lesson-polynomial-structure-3");
          assert.match(await content.innerText(), /middle terms.*cancel/);
        }
        if (node === "parallel-line-distance") {
          assert.match(await page.locator("#lesson-coordinate-geometry-3").innerText(), /normal direction/);
        }
        if (node === "rational-equations" && locale === "zh-Hans") {
          assert.match(await page.locator("#lesson-rational-expressions-3").innerText(), /逆推最外层/);
        }
        if (node === "special-right-triangles") {
          const content = page.locator("#lesson-similarity-right-triangles-3");
          assert.match(await content.innerText(), /1 : √3 : 2/);
          assert.match(await content.innerText(), /1 : 1 : √2/);
        }
      } else {
        assert.equal(addressed.searchParams.get("cluster"), unit);
        assert.equal(addressed.searchParams.get("audience"), "student");
        await page.locator(".book-problem").filter({ hasText: title }).first().waitFor();
        if (node === "floor-ceiling") {
          const item = page.locator('[data-item-id="integer-part-01"]');
          const axis = item.locator(".contest-axis-ticks");
          assert.equal(await axis.locator("span b").count(), 5);
          assert.ok(await axis.evaluate(line => {
            const { left, width } = line.getBoundingClientRect();
            return [...line.querySelectorAll("span b")].every((label, index) => {
              const labelBounds = label.getBoundingClientRect();
              return Math.abs(labelBounds.left + labelBounds.width / 2 - (left + index * width / 4)) < 1;
            });
          }));
          const input = item.locator("input");
          assert.equal(await input.getAttribute("inputmode"), "text");
          await input.fill("−４");
          await input.press("Enter");
          await item.locator(".choice-feedback.correct").waitFor();
        }
      }
      await page.locator("#study-return-link").click();
      await page.locator(`[data-concept-node="${node}"][aria-pressed="true"]`).waitFor();
      assert.equal(new URL(page.url()).searchParams.get("sourceQuestions"), matching);
    }
  } finally {
    await page.close();
  }
});

test("probability practice checks equivalent answers, unlocks fresh items and returns in the selected language", async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  await page.route("https://**/*", route => route.abort());
  try {
    await page.goto(base + "/unit-workbook.html?cluster=7.SP.C&locale=en&study=1&studyGrade=7&conceptPath=data&conceptNode=equally-likely-outcomes&sourceProgram=amc8&sourceYear=2022&sourceQuestions=12");
    await page.locator("#unit-concepts").waitFor();
    assert.equal(await page.locator(".book-problem").count(), 8);
    assert.equal(await page.locator(".teacher-key").count(), 0);
    assert.equal(await page.locator(".book-problem[data-item-id='g7spc-07'] td[aria-label='Impossible']").count(), 4);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    const conceptFractions = page.locator("#unit-concepts mfrac");
    assert.equal(await conceptFractions.count(), 7);
    const fractions = await conceptFractions.evaluateAll(elements =>
      elements.map(fraction => [...fraction.children].map(part => part.textContent.trim()).join("/")));
    for (const value of ["25/36", "6/36", "5/36"]) assert.ok(fractions.includes(value));
    assert.equal(await page.locator("[data-mode='recheck']").isDisabled(), true);
    const first = page.locator(".book-problem").first();
    await first.locator("input").fill("1/3");
    await first.locator("input").press("Enter");
    assert.match(await first.locator(".choice-feedback.wrong").textContent(), /numerator/);
    const answers = [".25", "4/10", "０", "7/9", "1/9", "1/3", "1/3", "5/9"];
    for (const [index, answer] of answers.entries()) {
      const card = page.locator(".book-problem").nth(index);
      await card.locator("input").fill(answer);
      await card.locator("input").press("Enter");
      await card.locator(".choice-feedback.correct").waitFor();
    }
    await page.locator("[data-mode='recheck']").click();
    assert.deepEqual(await page.locator(".book-problem").evaluateAll(cards => cards.map(card => card.dataset.itemId)), ["g7spc-r01", "g7spc-r02", "g7spc-r03", "g7spc-r04"]);
    await page.locator("#locale-select").selectOption("zh-Hans");
    await page.locator("#study-return-link").filter({ hasText: "返回我的学习" }).click();
    await page.locator('[data-concept-node="equally-likely-outcomes"][aria-pressed="true"]').waitFor();
    const url = new URL(page.url());
    assert.equal(url.searchParams.get("locale"), "zh-Hans");
    assert.equal(url.searchParams.get("sourceQuestions"), "12");
    assert.equal(url.searchParams.get("sourceYear"), "2022");
    assert.equal(await page.locator(".concept-path-badge").count(), 2);
  } finally {
    await page.close();
  }
});

test("contest workbooks are searchable, offer worked solutions and protect fresh recheck answers", async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  await page.route("https://**/*", route => route.abort());
  try {
    await page.goto(base + "/boarding-roadmap.html?grade=7&locale=en#my-study");
    await page.locator("#study-filter-kind-topic").check();
    await page.locator("#study-add-contest-remainders").click();
    await page.locator(".concept-path-detail a[href*='contest-remainders']").click();
    await page.locator("#unit-concepts").waitFor();
    assert.match(await page.locator(".book-cover .page-kicker").textContent(), /Contest concept workbook/);
    assert.equal(await page.locator(".book-problem").count(), 8);
    assert.equal(await page.locator(".teacher-key").count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    const first = page.locator(".book-problem").first();
    const explanation = first.locator(".student-worked-solution");
    assert.equal(await explanation.locator("p").isVisible(), false);
    await first.locator("input").fill("4");
    await first.locator("input").press("Enter");
    await first.locator(".choice-feedback.wrong").waitFor();
    await explanation.locator("summary").click();
    assert.match(await explanation.locator("p").innerText(), /16 \+ 5/);
    await page.emulateMedia({ media: "print" });
    assert.equal(await explanation.isVisible(), false);
    await page.emulateMedia({ media: null });
    for (const [index, answer] of ["5", "3", "7", "212", "3", "2", "0", "4"].entries()) {
      const card = page.locator(".book-problem").nth(index);
      await card.locator("input").fill(answer);
      await card.locator("input").press("Enter");
      await card.locator(".choice-feedback.correct").waitFor();
    }
    await page.locator("[data-mode='recheck']").click();
    assert.equal(await page.locator(".book-problem").count(), 4);
    assert.equal(await page.locator(".student-worked-solution, .teacher-key").count(), 0);
    await page.locator("#study-return-link").click();
    await page.locator("[data-concept-node='remainders'] .concept-path-badge").waitFor();
    assert.equal(await page.locator("#study-current [data-study-state='complete']").count(), 1);
  } finally {
    await page.close();
  }
});

test("320–1440px, parallel prerequisites, keyboard focus and prepared materials remain usable", async () => {
  const context = await browser.newContext(), page = await context.newPage();
  await page.goto(base + "/boarding-roadmap.html?grade=7&conceptPath=number&conceptNode=rational-operations#my-study");
  await page.locator("#concept-path-title").waitFor();
  const parallel = page.locator('.concept-path-stops li[data-connection="parallel"] [data-concept-node]');
  assert.deepEqual(await parallel.evaluateAll(nodes => nodes.map(node => node.dataset.conceptNode)), [
    "signed-numbers", "place-value-bases", "decimal-rounding-boundaries", "perfect-powers",
    "sasmo-digit-count-2020", "nested-reciprocal-bounds", "sasmo-append-blocks-2023", "sasmo-fraction-part-2023"
  ]);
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

test("a mixed paper review opens each matched workbook in a separate tab with the same evidence", async () => {
  const context = await browser.newContext({ viewport: { width: 320, height: 740 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(base + "/competition-paper-review.html?program=amc8&year=2019&grade=8&locale=ko");
    for (const [question, status] of [[11, "wrong"], [15, "wrong"], [25, "blank"]]) {
      await page.locator(`[data-question="${question}"][data-field="status"]`).selectOption(status);
    }
    await page.locator(".review-form-actions button[type=submit]").click();
    const linked = question => page.locator(`[data-review-question="${question}"] [data-review-course]`);
    assert.match(await linked(15).textContent(), /조건부확률과 기댓값/);
    assert.ok(await page.locator('[data-review-question="15"] .report-review-source-link[href*="/problem/"]').isVisible());
    assert.match(await linked(11).textContent(), /포함배제/);
    assert.match(await linked(25).textContent(), /중복조합/);
    assert.equal(await linked(11).getAttribute("target"), "_blank");
    await page.locator("[data-boarding-content-locale]").selectOption("zh-Hans");
    await page.waitForFunction(() => document.querySelector('[data-review-question="11"] [data-review-course]').textContent.includes("容斥原理"));
    assert.match(await linked(25).getAttribute("aria-label"), /新标签页/);
    const fixtures = [
      [11, "contest-overlapping-counts", "overlap-02", "4"],
      [15, "contest-conditional-expectation", "conditional-expectation-02", "2/5"],
      [25, "contest-multisets", "multisets-06", "15"]
    ];
    for (const [question, cluster, exercise, answer] of fixtures) {
      const [workbook] = await Promise.all([page.waitForEvent("popup"), linked(question).click()]);
      const row = workbook.locator(`[data-item-id="${exercise}"]`);
      await row.waitFor();
      const query = new URL(workbook.url()).searchParams;
      for (const [key, value] of Object.entries({ cluster, locale: "zh-Hans", sourceProgram: "amc8", sourceYear: "2019", sourceQuestions: String(question), studyGrade: "8" })) {
        assert.equal(query.get(key), value);
      }
      await row.locator("input").fill(answer);
      await row.locator("input").press("Enter");
      assert.ok(await row.locator(".choice-feedback.correct").isVisible());
      const back = new URL(await workbook.locator("#study-return-link").getAttribute("href"));
      assert.equal(back.searchParams.get("sourceQuestions"), String(question));
      await workbook.close();
      assert.ok(await linked(question).isVisible());
    }
    assert.equal(await page.locator('[data-question="11"][data-field="status"]').inputValue(), "wrong");
    assert.equal(await page.locator('[data-question="25"][data-field="status"]').inputValue(), "blank");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.goto(base + "/competition-paper-review.html?program=amc10&year=2018&form=A&grade=10&locale=ko");
    await page.locator('[data-question="21"][data-field="status"]').selectOption("wrong");
    await page.locator(".review-form-actions button[type=submit]").click();
    assert.equal(await linked(21).count(), 0);
    assert.ok(await page.locator('[data-review-question="21"] .report-review-source-link[href*="/problem/"]').isVisible());
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});

test("the question helper opens the same workbook without losing the current board step", async () => {
  const context = await browser.newContext({ viewport: { width: 740, height: 360 }, reducedMotion: "reduce" });
  const page = await context.newPage(), errors = [];
  context.setDefaultTimeout(12000);
  page.on("pageerror", error => errors.push(error.message));
  await context.route("https://**/*", route => route.abort());
  try {
    const paper = "/competition-paper-review.html?program=amc8&year=2019&grade=8&locale=ko";
    await page.goto(base + paper + "#amc8-2019-q11", { waitUntil: "domcontentloaded" });
    const tutor = page.locator("#paper-tutor[open]");
    const more = tutor.locator('[data-fold="more"]');
    const link = more.locator(".tutor-course-link");
    await tutor.locator('#tutor-board [data-action="next"]').click();
    await more.locator("summary").click();
    const languages = [
      ["ko", /포함배제/, /새 탭/],
      ["en", /Inclusion-exclusion/, /new tab/],
      ["zh-Hans", /容斥原理/, /新标签页/],
    ];
    const mainStep = tutor.locator(".tutor-current-text");
    let reportTarget;
    for (const [locale, title, newTab] of languages) {
      await tutor.locator('[data-tutor-lang="' + locale + '"]').click();
      await link.waitFor();
      assert.match(await link.textContent(), title);
      assert.match(await link.getAttribute("aria-label"), newTab);
      if (locale === "ko") reportTarget = new URL(await link.getAttribute("href"), base).href;
      const before = await mainStep.textContent();
      const [workbook] = await Promise.all([page.waitForEvent("popup"), link.click()]);
      await workbook.locator('[data-item-id="overlap-02"]').waitFor();
      const query = new URL(workbook.url()).searchParams;
      const matching = { cluster: "contest-overlapping-counts", study: "1", studyGrade: "8", conceptPath: "counting",
        conceptNode: "overlapping-counts", sourceProgram: "amc8", sourceYear: "2019", sourceForm: "", sourceQuestions: "11", locale };
      for (const [key, value] of Object.entries(matching)) assert.equal(query.get(key), value, key);
      await workbook.close();
      assert.equal(await mainStep.textContent(), before);
      assert.equal(await tutor.locator('[data-number="11"]').getAttribute("aria-current"), "true");
      assert.ok(await tutor.evaluate(el => el.scrollWidth <= el.clientWidth + 2));
    }
    await tutor.locator('[data-number="15"]').click();
    await more.locator("summary").click();
    const second = new URL(await link.getAttribute("href"), base);
    assert.equal(second.searchParams.get("sourceQuestions"), "15");
    assert.equal(second.searchParams.get("cluster"), "contest-conditional-expectation");
    assert.equal(second.searchParams.get("locale"), "zh-Hans");
    await tutor.locator("#tutor-close").click();
    await page.locator('[data-question="11"][data-field="status"]').selectOption("wrong");
    await page.locator(".review-form-actions button[type=submit]").click();
    const resultLink = page.locator('[data-review-question="11"] [data-review-course]');
    assert.equal(new URL(await resultLink.getAttribute("href"), base).href, reportTarget);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});

test("Math Kangaroo workbook return keeps the reviewed question and selected lesson", async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    const evidence = {
      sourceProgram: "kangaroo", sourceYear: "2020", sourceForm: "7-8", sourceQuestions: "5",
      conceptPath: "geometry", conceptNode: "area"
    };
    const workbook = new URL(base + "/unit-workbook.html");
    workbook.search = new URLSearchParams({
      cluster: "6.G.A", audience: "student", mode: "workbook", study: "1", studyGrade: "8", locale: "en", ...evidence
    });
    await page.goto(workbook.href);
    const back = page.locator("#study-return-link");
    const roadmap = new URL(await back.getAttribute("href"), page.url());
    for (const [key, value] of Object.entries(evidence)) assert.equal(roadmap.searchParams.get(key), value, key);
    assert.equal(roadmap.searchParams.get("grade"), "8");
    assert.equal(roadmap.hash, "#my-study");
    await back.click();

    const source = page.locator(".concept-path-source");
    await source.waitFor();
    assert.match(await source.innerText(), /2020 Math Kangaroo · Question 5/);
    assert.equal(await page.locator('[data-concept-node="area"]').getAttribute("aria-pressed"), "true");
    const localized = { ko: "그림판서", "zh-Hans": "图解板书", en: "Worked solution" };
    for (const [locale, name] of Object.entries(localized)) {
      await page.locator("#study-locale").selectOption(locale);
      const link = source.getByRole("link", { name, exact: true });
      const board = new URL(await link.getAttribute("href"), page.url());
      assert.match(board.pathname, /\/kangaroo-worked-paper\.html$/);
      assert.deepEqual(Object.fromEntries(board.searchParams), {
        year: "2020", form: "7-8", grade: "8", number: "5", locale
      });
    }
    await page.locator('.concept-path-stops button[aria-pressed="false"]').first().click();
    assert.equal(await source.count(), 0);
    for (const href of await page.locator(".concept-path-detail a").evaluateAll(links => links.map(link => link.href))) {
      assert.equal(new URL(href).searchParams.has("sourceProgram"), false, href);
    }
    await page.locator('[data-concept-node="area"]').click();
    await source.getByRole("link", { name: "Worked solution" }).waitFor();
    assert.equal(await page.locator(".concept-path-badge").count(), 0);

    await page.locator('[data-study-view="curriculum"]').click();
    await page.locator("#grade-buttons button").first().waitFor();
    assert.equal(await page.locator("#grade-buttons button:visible").count(), 10);
    await page.locator("#grade-buttons button").filter({ hasText: /^G7$/ }).click();
    await page.locator('[data-study-view="home"]').click();
    assert.equal(new URL(page.url()).searchParams.get("grade"), "7");
    assert.equal(new URL(page.url()).searchParams.has("sourceProgram"), false);
    assert.equal(await source.count(), 0);

    for (const invalid of [
      { grade: "10" },
      { sourceQuestions: "5,6" },
      { sourceQuestions: "6", sourceYear: "2019" },
      { sourceQuestions: "31" },
      { sourceForm: "9-10" }
    ]) {
      const rejected = new URL(roadmap);
      for (const [key, value] of Object.entries(invalid)) rejected.searchParams.set(key, value);
      await page.goto(rejected.href);
      await page.locator("#concept-path-title").waitFor();
      assert.equal(await source.count(), 0, JSON.stringify(invalid));
    }
  } finally {
    await context.close();
  }
});

test("Grade 3–4 Math Kangaroo returns to the exact reviewed question and concept", async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    const sources = [
      { grade: "3", year: "2019", number: "7", node: "primary-perimeter", conceptPath: "geometry", locale: "en" },
      { grade: "4", year: "2024", number: "17", node: "primary-place-value", conceptPath: "number", locale: "zh-Hans" }
    ];
    for (const { grade, year, number, node, conceptPath, locale } of sources) {
      const query = { grade, locale, conceptPath, conceptNode: node, sourceProgram: "kangaroo",
        sourceYear: year, sourceForm: "3-4", sourceQuestions: number };
      await page.goto(base + "/boarding-roadmap.html?" + new URLSearchParams(query) + "#my-study");
      const lesson = page.locator(".concept-path-detail");
      assert.equal(await lesson.getByRole("button", { name: /^AMC/ }).count(), 0);
      await lesson.locator("a.study-link").first().click();
      const back = page.locator("#study-return-link");
      const roadmap = new URL(await back.getAttribute("href"), page.url());
      for (const [key, value] of Object.entries(query)) assert.equal(roadmap.searchParams.get(key), value);
      assert.equal(roadmap.searchParams.get("program"), "kangaroo");
      await back.click();
      await page.locator('[data-concept-node="' + node + '"][aria-pressed="true"]').waitFor();
      const board = page.locator(".concept-path-source a");
      assert.deepEqual(Object.fromEntries(new URL(await board.getAttribute("href"), page.url()).searchParams),
        { year, form: "3-4", grade, number, locale });
    }

    const invalid = { study: "1", studyGrade: "4", locale: "en", cluster: "contest-primary-place-value",
      sourceProgram: "kangaroo", sourceYear: "2024", sourceForm: "3-4" };
    for (const sourceQuestions of ["024", "25", "30", "17,18"]) {
      await page.goto(base + "/unit-workbook.html?" + new URLSearchParams({ ...invalid, sourceQuestions }));
      const back = new URL(await page.locator("#study-return-link").getAttribute("href"), page.url());
      assert.equal(back.searchParams.has("sourceProgram"), false, sourceQuestions);
    }
    await page.goto(base + "/unit-workbook.html?" + new URLSearchParams({ ...invalid, sourceQuestions: "24" }));
    const back = new URL(await page.locator("#study-return-link").getAttribute("href"), page.url());
    assert.equal(back.searchParams.get("sourceQuestions"), "24");
  } finally {
    await context.close();
  }
});

test("a contest workbook returns to the exact AMC or AIME question and its similar problem", async () => {
  const target = process.env.GFIELD_CONTEST_RETURN_QA_BASE || base;
  const cases = [
    ["amc8", 2019, "", 11, 8, "ko", 320, 760],
    ["amc10", 2021, "C", 3, 9, "en", 740, 360],
    ["amc12", 2025, "A", 24, 10, "zh-Hans", 1280, 840],
    ["aime", 2022, "II", 13, 9, "en", 390, 844]
  ];
  for (const [program, year, form, number, grade, locale, width, height] of cases) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
    const page = await context.newPage();
    context.setDefaultTimeout(18000);
    if (target === base) await context.route("https://**/*", route => route.abort());
    try {
      const source = new URLSearchParams({ program, year, form, grade, locale: "ko" });
      const hash = "#" + program + "-" + year + form + "-q" + number;
      await page.goto(target + "/competition-paper-review.html?" + source + hash, { waitUntil: "domcontentloaded" });
      const tutor = page.locator("#paper-tutor[open]");
      const active = '[data-number="' + number + '"][aria-current="true"]';
      await tutor.locator(active).waitFor({ state: "attached" });
      const options = tutor.locator('[data-fold="more"]');
      await options.locator("summary").click();
      const [workbook] = await Promise.all([page.waitForEvent("popup"), options.locator(".tutor-course-link").click()]);
      await workbook.locator("#study-return-link").click();
      const sourceLink = workbook.locator(".concept-path-source a");
      await sourceLink.waitFor();
      const selected = await workbook.locator("[data-concept-node][aria-pressed=true]").getAttribute("data-concept-node");
      if (locale !== "ko") await workbook.locator("#study-locale").selectOption(locale);
      const url = new URL(await sourceLink.getAttribute("href"), workbook.url());
      assert.equal(url.hash, hash);
      assert.deepEqual(Object.fromEntries(url.searchParams), { grade: String(grade), program, year: String(year), form, locale });
      assert.match(await sourceLink.textContent(), new RegExp(String(number)));
      assert.equal(await workbook.locator('[data-concept-node="' + selected + '"][aria-pressed=true]').count(), 1);
      await sourceLink.click();
      const returned = workbook.locator("#paper-tutor[open]");
      await returned.locator(active).waitFor({ state: "attached" });
      assert.equal(await returned.getAttribute("lang"), locale);
      await returned.locator('[data-action="next"]').click();
      assert.ok(await returned.locator(".tutor-current-text").isVisible());
      await returned.locator('[data-action="practice"]').click();
      const answer = await workbook.evaluate(({ program, year, form, number }) => {
        const bank = program === "amc8" ? window.GFIELDAMC8ReviewPractice : window.GFIELDAMCItemPractice;
        return bank.forPaper(program, year, form)[number].answer;
      }, { program, year, form, number });
      await returned.locator('input[name="answer"]').fill(answer);
      await returned.locator('[data-action="grade"]').click();
      assert.equal(await returned.locator('input[name="answer"]').isDisabled(), true);
      assert.equal(await tutor.locator(active).count(), 1, "the original board stays open");
    } finally {
      await context.close();
    }
  }
});

test("contest return keeps group and older papers at the paper and rejects invalid question evidence", async () => {
  const target = process.env.GFIELD_CONTEST_RETURN_QA_BASE || base;
  const context = await browser.newContext();
  const page = await context.newPage();
  const route = { grade: "9", locale: "en", conceptPath: "geometry", conceptNode: "trig-identities",
    sourceProgram: "amc12", sourceYear: "2025", sourceForm: "A", sourceQuestions: "24" };
  const sources = [
    [{ sourceQuestions: "22,24" }, "paper"],
    [{ sourceYear: "2010" }, "paper"],
    [{ sourceQuestions: "25" }, "missing"],
    [{ sourceQuestions: "26" }, "missing"],
    [{ sourceQuestions: "24,26" }, "missing"],
    [{ sourceQuestions: "024" }, "missing"],
    [{ sourceYear: "2025x" }, "missing"],
    [{ sourceForm: "C" }, "missing"],
    [{ extra: "&sourceQuestions=23" }, "missing"]
  ];
  if (target === base) await context.route("https://**/*", r => r.abort());
  try {
    for (const [{ extra, ...changes }, expected] of sources) {
      await page.goto(target + "/boarding-roadmap.html?" + new URLSearchParams({ ...route, ...changes }) + (extra || "") + "#my-study", { waitUntil: "domcontentloaded" });
      await page.locator(".concept-path-detail").waitFor();
      const link = page.locator(".concept-path-source a");
      if (expected === "missing") assert.equal(await link.count(), 0, JSON.stringify(changes));
      else {
        const url = new URL(await link.getAttribute("href"), page.url());
        assert.equal(url.hash, "");
        assert.equal(url.searchParams.get("year"), changes.sourceYear || route.sourceYear);
      }
    }
    await page.goto(target + "/boarding-roadmap.html?" + new URLSearchParams(route) + "#my-study");
    const link = page.locator(".concept-path-source a");
    await link.waitFor();
    const alternate = page.locator("[data-concept-node][aria-pressed=false]").first();
    await alternate.click();
    assert.equal(await link.count(), 0);
    assert.equal(await page.locator(".concept-path-detail a.study-link").first().evaluate(el => new URL(el.href).searchParams.has("sourceQuestions")), false);
  } finally {
    await context.close();
  }
});

test("Spring 2021 AMC review opens repeated-trial and modelling lessons for the correct papers", async () => {
  const target = process.env.GFIELD_CONTEST_RETURN_QA_BASE || base;
  const context = await browser.newContext({ viewport: { width: 740, height: 430 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  context.setDefaultTimeout(18000);
  if (target === base) await context.route("https://**/*", route => route.abort());
  try {
    const cases = [
      ["amc10", 9, 18, "ko", "recursive-probability", "unit-workbook.html", "", /반복 시행/],
      ["amc10", 9, 19, "en", "mean-change-equations", "algebra1-workbook.html", "#lesson-systems-inequalities-4", /Model changes in a mean/],
      ["amc12", 10, 12, "zh-Hans", "mean-change-equations", "algebra1-workbook.html", "#lesson-systems-inequalities-4", /用方程表示平均数的变化/]
    ];
    for (const [program, grade, question, locale, node, file, anchor, label] of cases) {
      const params = new URLSearchParams({ grade, program, year: 2021, form: "B", locale });
      await page.goto(target + "/competition-paper-review.html?" + params, { waitUntil: "domcontentloaded" });
      await page.locator('[data-question="' + question + '"][data-field="status"]').selectOption("wrong");
      await page.locator(".review-form-actions button[type=submit]").click();
      const course = page.locator('[data-review-question="' + question + '"] [data-review-course="' + node + '"]');
      await course.waitFor();
      assert.match(await course.textContent(), label);
      const url = new URL(await course.getAttribute("href"), page.url());
      assert.ok(url.pathname.endsWith("/" + file));
      assert.equal(url.hash, anchor);
      assert.equal(url.searchParams.get("locale"), locale);
      assert.equal(url.searchParams.get("study"), "1");
      assert.equal(url.searchParams.get("studyGrade"), String(grade));
      assert.equal(url.searchParams.get("conceptPath"), node === "recursive-probability" ? "data" : "algebra");
      assert.equal(url.searchParams.get("conceptNode"), node);
      assert.equal(url.searchParams.get("sourceProgram"), program);
      assert.equal(url.searchParams.get("sourceYear"), "2021");
      assert.equal(url.searchParams.get("sourceQuestions"), String(question));
      assert.equal(url.searchParams.get("sourceForm"), "B");
      if (file === "algebra1-workbook.html") {
        assert.equal(url.searchParams.get("edition"), "student");
        assert.equal(url.searchParams.get("unit"), "systems-inequalities");
        assert.equal(url.searchParams.get("view"), "practice");
      }
      const [workbook] = await Promise.all([page.waitForEvent("popup"), course.click()]);
      const returnLink = workbook.locator("#study-return-link");
      if (file === "algebra1-workbook.html") {
        await returnLink.waitFor({ state: "visible" });
        const lesson = workbook.locator(anchor);
        await lesson.waitFor({ state: "visible" });
        await lesson.locator(".workbook-practice-link").click();
        const practice = workbook.locator("#practice-systems-inequalities-4");
        await practice.waitFor({ state: "visible" });
        assert.ok(await practice.locator(".exercise").count() > 0);
        assert.equal(await returnLink.isVisible(), true, "study return link must be visible on the Algebra 1 practice view");
        await returnLink.click();
      } else {
        await returnLink.click();
      }
      await workbook.locator('[data-concept-node="' + node + '"][aria-pressed="true"]').waitFor();
      const board = workbook.locator(".concept-path-source a");
      const boardUrl = new URL(await board.getAttribute("href"), workbook.url());
      assert.equal(boardUrl.hash, "#" + program + "-2021B-q" + question);
      assert.deepEqual(Object.fromEntries(boardUrl.searchParams), {
        grade: String(grade), program, year: "2021", form: "B", locale
      });
      await board.click();
      await workbook.locator('#paper-tutor[open] [data-number="' + question + '"][aria-current="true"]').waitFor({ state: "attached" });
      await workbook.close();
    }
  } finally { await context.close(); }
});
