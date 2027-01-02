const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const repoRoot = path.resolve(__dirname, "..", "..");
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".gif": "image/gif" };
let server;
let browser;
let baseUrl;

test.before(async function () {
  server = http.createServer(function (request, response) {
    const requestPath = new URL(request.url, "http://127.0.0.1").pathname;
    const relative = requestPath === "/boarding-school-math/" ? "/boarding-school-math/index.html" : requestPath;
    const target = path.resolve(repoRoot, `.${relative}`);
    if (!target.startsWith(repoRoot) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, { "content-type": `${mime[path.extname(target)] || "application/octet-stream"}; charset=utf-8` });
    fs.createReadStream(target).pipe(response);
  });
  await new Promise(function (resolve) { server.listen(0, "127.0.0.1", resolve); });
  baseUrl = `http://127.0.0.1:${server.address().port}/boarding-school-math/`;
  browser = await chromium.launch({ headless: true });
});

test.after(async function () {
  await browser.close();
  await new Promise(function (resolve) { server.close(resolve); });
});

function errorsFor(page) {
  const errors = [];
  page.on("console", function (message) { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", function (error) { errors.push(error.message); });
  return errors;
}

test("English entry makes the G·MAP student, teacher, US Curriculum, and SASMO-source routes explicit", async function () {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = errorsFor(page);
  const response = await page.goto(`${baseUrl}international.html?locale=en`, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.locator("h1").innerText(), "US maths pathways and competition diagnostics");
  assert.equal(await page.locator('[data-entry-copy="sasmoAction"]').innerText(), "By grade");
  assert.match(await page.locator(".entry-brand").innerText(), /G·MAP/);
  assert.equal(await page.locator('[data-route="student"]').first().getAttribute("href"), "./catalog.html?locale=en&role=student");
  assert.equal(await page.locator('[data-route="teacher"]').first().getAttribute("href"), "./catalog.html?locale=en&role=teacher");
  await page.goto(baseUrl + "international.html?locale=en#us-curriculum");
  assert.ok(await page.locator("#us-title").isVisible());
  assert.equal(await page.locator("#course-rail span").count(), 7);
  assert.deepEqual(await page.locator("#course-rail span").allTextContents(), ["K", "G1–G8", "Pre-Algebra", "Algebra 1", "Geometry", "Algebra 2", "Precalculus"]);
  assert.deepEqual(await page.locator("#domain-grid b").allTextContents(), ["Number & Operations", "Ratios", "Algebraic Thinking", "Geometry", "Measurement", "Data & Probability"]);
  assert.match(await page.locator(".domain-cycle").innerText(), /Concept → Diagnostic → Clinic → Workbook → Check/);
  const source = page.locator('a[href="https://www.k12mathcontests.com/contest/sasmo"]');
  assert.ok(await source.count() >= 1);
  assert.equal(await source.first().getAttribute("target"), "_blank");
  assert.match(await page.locator(".availability-note").innerText(), /review-gated/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("Singapore Simplified Chinese entry uses natural student-teacher and learning-path terminology on mobile", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  const errors = errorsFor(page);
  await page.goto(`${baseUrl}international.html?locale=zh-Hans`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
  assert.equal(await page.locator("h1").innerText(), "美国数学课程与竞赛能力诊断");
  assert.equal(await page.locator('[data-entry-copy="sasmoAction"]').innerText(), "按年级选卷");
  assert.equal(await page.locator("[data-entry-study]").innerText(), "我的学习");
  await page.locator("#directory-details > summary").click();
  assert.match(await page.locator("body").innerText(), /学生版[\s\S]*教师版[\s\S]*SASMO 历届试题/);
  assert.match(await page.locator(".domain-cycle").innerText(), /概念学习 → 学习诊断 → 专项补强 → 个性化练习册 → 成效检验/);
  assert.deepEqual(await page.locator("#domain-grid b").allTextContents(), ["数与运算", "比与比例", "代数思维", "几何", "测量", "数据与概率"]);
  assert.equal(await page.locator('[data-route="student"]').first().getAttribute("href"), "./catalog.html?locale=zh-Hans&role=student");
  const dimensions = await page.evaluate(function () { return { scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }; });
  assert.equal(dimensions.scroll, dimensions.client);
  assert.deepEqual(errors, []);
  await page.close();
});

test("catalog accepts the locale route and retains the student-teacher boundary in Singapore Simplified Chinese", async function () {
  const page = await browser.newPage({ viewport: { width: 1000, height: 800 } });
  const errors = errorsFor(page);
  await page.goto(`${baseUrl}catalog.html?locale=zh-Hans&role=teacher&grade=6`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-Hans");
  assert.equal(await page.locator('[data-role="teacher"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator('[data-role="student"]').innerText(), "学生版");
  assert.equal(await page.locator('[data-role="teacher"]').innerText(), "教师版");
  assert.match(await page.locator("h1").innerText(), /K–12 全路径/);
  assert.deepEqual(errors, []);
  await page.close();
});

test("English and Singapore Chinese retain the same seven study programmes and locale-specific destinations",async function(){
 const page=await browser.newPage({viewport:{width:390,height:844}});
 for(const locale of ['en','zh-Hans']){
  await page.goto(baseUrl+'international.html?locale='+locale,{waitUntil:'networkidle'});
  const links=page.locator('[data-program-entry]');assert.equal(await links.count(),7);
  assert.equal(await links.filter({has:page.getByRole('heading',{name:'KMO',exact:true})}).count(),1);
  assert.equal(await page.locator('[data-program-entry=curriculum]').textContent(), locale === 'en' ? 'By course' : '按课程学习');assert.equal(await page.locator('[data-program-entry="aime"] h3').textContent(),'AIME');
  assert.doesNotMatch(await page.locator('.program-entry').innerText(),/[가-힣]/);
  for(const link of await links.all())assert.equal(new URL(await link.getAttribute('href'),baseUrl).searchParams.get('locale'),locale);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 await page.close();
});

test("return links open the requested home language and retain directory bookmarks", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const [requested, expected] of [["en", "en"], ["en-SG", "en"], ["zh-Hans", "zh-Hans"]]) {
    await page.goto(baseUrl + "index.html?grade=8&locale=" + requested + "#map");
    await page.waitForURL("**/international.html?grade=8&locale=" + expected + "#map");
    assert.equal(await page.locator("html").getAttribute("lang"), expected);
    assert.equal(await page.locator("#us-curriculum").isVisible(), true);
  }
  await page.locator('.entry-languages a[lang="ko"]').click();
  await page.waitForURL("**/index.html?grade=8#map");
  assert.equal(await page.locator("#map").isVisible(), true);
  await page.close();
});

// Direct entries open the common paper desk. Choose the action before using KMO controls.
async function enterKmo(page, action = "grade") {
  await page.locator('#exam-desk [data-act="' + action + '"]').click({ timeout: 7000 });
}

test("KMO opens from the competition card and can be added to My Study by round", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = errorsFor(page);
  await page.goto(baseUrl + "international.html?locale=zh-Hans");
  await page.locator('[data-program-entry="kmo"]').click();
  await page.waitForURL(/kmo\.html\?locale=zh-Hans/);
  await enterKmo(page);
  assert.equal(await page.locator("#exam").isVisible(), true);
  assert.equal(await page.locator("#rounds").isVisible(), true);
  await page.locator("#years a", { hasText: "2025" }).click();
  await enterKmo(page);
  await page.locator("#rounds a").nth(1).click();
  await enterKmo(page);
  assert.match(await page.locator("#exam-title").innerText(), /2025.*第 2 轮/);
  assert.equal(await page.locator("input[data-field=earned]").count(), 8);
  await page.goto(baseUrl + "boarding-roadmap.html?grade=7&program=kmo&locale=ko#study-add");
  const added = page.locator("#study-add-kmo-2025-2-written");
  await added.click();
  await added.click();
  assert.equal(await page.locator("#study-item-kmo-2025-2-written").isVisible(), true);
  const open = page.locator("#study-current-open");
  assert.match(await open.getAttribute("href"), /year=2025&round=2&form=written/);
  await open.click();
  await enterKmo(page);
  await page.getByRole("link", { name: "내 공부", exact: true }).click();
  await page.waitForURL(/boarding-roadmap\.html.*#my-study/);
  assert.equal(await page.locator("#study-item-kmo-2025-2-written").isVisible(), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test("KMO round-specific scoring, localized follow-up and isolation by exam form", async function () {
  const page = await browser.newPage({ viewport: { width: 320, height: 780 } });
  const errors = errorsFor(page);
  await page.goto(baseUrl + "kmo.html?year=2026&round=1&locale=ko");
  await enterKmo(page);
  assert.equal(await page.locator('[data-question="2"] .kmo-question-concept').getAttribute("href"),
    "#practice/geometry.trapezoid-midsegments/2");
  await page.locator('[data-question="1"] [data-field="answer"]').fill("００７");
  await page.locator('[data-question="1"] [data-field="key"]').fill("7");
  await page.locator('[data-question="2"] [data-field="key"]').fill("013");
  await page.locator('#exam button[type="submit"]').click();
  assert.match(await page.locator("#result").innerText(), /입력한 문항 기준 · 4 \/ 8/);
  assert.match(await page.locator("#result").innerText(), /2 · 미응답/);
  await page.locator("#result .kmo-review-list a[href='#practice/geometry.trapezoid-midsegments/2']").click();
  await page.waitForFunction(() => /사다리꼴/.test(document.getElementById("exercise").innerText));
  assert.match(await page.locator(".kmo-question-reference").innerText(), /2026.*2번/s);
  const plot = page.locator("#exercise .kmo-proof canvas");
  const before = await plot.evaluate(canvas => canvas.toDataURL());
  await page.locator("#exercise .kmo-proof button.kmo-primary").click();
  assert.match(await page.locator("#exercise ol.kmo-step").innerText(), /평행|parallel/);
  assert.notEqual(await plot.evaluate(canvas => canvas.toDataURL()), before);
  await page.locator('[data-lang="en"]').click();
  await page.locator('#workspaces [data-view="result"]').click();
  assert.match(await page.locator("#result").innerText(), /Marked questions only · 4 \/ 8/);
  assert.equal(await page.locator('[data-question="1"] [data-field="answer"]').inputValue(), "００７");
  assert.equal(await page.locator('[data-question="1"] [data-field="key"]').inputValue(), "");
  assert.doesNotMatch(await page.locator("main").innerText(), /[가-힣](?!\))/);
  assert.equal(await page.locator('[data-question="2"] .kmo-question-concept').count(), 1);

  await page.locator("#rounds a").nth(1).click();
  assert.match(await page.locator("#exam").innerText(), /Paper pending/);
  assert.equal(await page.locator("#exam form").count(), 0);
  await page.locator("#years a", { hasText: "2020" }).click();
  await enterKmo(page);
  assert.match(await page.locator("#exam").innerText(), /6 questions · 42 points · 240 min/);
  assert.equal(await page.locator("input[data-field=earned]").count(), 6);
  await page.locator('[data-question="1"] [data-field="earned"]').fill("8");
  await page.locator('#exam button[type="submit"]').click();
  assert.equal(await page.locator('[data-question="1"] [data-field="earned"]').evaluate(input => input.validity.customError), true);
  await page.locator('[data-question="1"] [data-field="earned"]').fill("6");
  await page.locator('[data-question="2"] [data-field="earned"]').fill("0");
  await page.locator('#exam button[type="submit"]').click();
  assert.match(await page.locator("#result").innerText(), /Marked questions only · 6 \/ 14/);
  assert.match(await page.locator("#result").innerText(), /2 · 0 \/ 7/);
  await page.locator('[data-lang="zh-Hans"]').click();
  assert.match(await page.locator("#result").innerText(), /仅统计已批改题目 · 6 \/ 14/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), true);

  await page.goto(baseUrl + "kmo.html?year=2019&round=1&form=ga");
  await enterKmo(page);
  await page.locator('[data-question="1"] [data-field="answer"]').fill("123");
  await page.locator('#exam nav a', { hasText: "유형 나" }).click();
  await enterKmo(page);
  assert.equal(await page.locator('[data-question="1"] [data-field="answer"]').inputValue(), "");

  await page.goto(baseUrl + "kmo.html?year=2021&round=1&locale=ko");
  await enterKmo(page);
  await page.locator(".kmo-timer summary").click();
  assert.equal(await page.locator(".kmo-timer output").innerText(), "75:00");
  await page.locator(".kmo-timer").getByRole("button", { name: "교시 2" }).click();
  await page.locator(".kmo-timer").getByRole("button", { name: "시작" }).click();
  assert.equal(await page.locator(".kmo-timer").getByRole("button", { name: "교시 1" }).isDisabled(), true);
  await page.locator(".kmo-timer").getByRole("button", { name: "일시정지" }).click();
  assert.equal(await page.locator(".kmo-timer").getByRole("button", { name: "교시 1" }).isEnabled(), true);
  await page.locator('[data-question="1"] [data-field="answer"]').fill("5");
  await page.locator('[data-question="1"] [data-field="key"]').fill("5");
  await page.locator('#exam button[type="submit"]').click();
  assert.match(await page.locator("#result").innerText(), /정답 수 1 \/ 1/);
  assert.doesNotMatch(await page.locator("#result").innerText(), /입력한 문항 기준/);

  await page.goto(baseUrl + "kmo.html?year=2021&round=2&locale=ko");
  await enterKmo(page);
  assert.match(await page.locator("#exam").innerText(), /6문항 · 42점 만점 · 120분/);
  assert.equal(await page.locator("input[data-field=earned]").count(), 6);
  await page.locator(".kmo-timer summary").click();
  assert.equal(await page.locator(".kmo-timer output").innerText(), "120:00");
  assert.deepEqual(errors, []);
  await page.close();
});

test("KMO function concept writes successive marks on the problem graph and checks its paired exercise", async function () {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const errors = errorsFor(page);
  await page.goto(baseUrl + "kmo.html");
  await enterKmo(page, "solutions");
  assert.equal(await page.locator("#practice-topics [data-concept]").count(), 36);
  await page.locator("#concept-picker summary").click();
  await page.locator('[data-concept="lines"]').click();
  await page.waitForURL(/#practice\/lines/);
  const board = page.locator("#exercise .kmo-proof canvas");
  const ticks = page.locator("#exercise .kmo-proof button.kmo-primary");
  const exposed = page.locator(".kmo-ink-lines li:visible");
  const copy = page.locator("ol.kmo-step");
  for (const [index, expected] of [/x \+ 1 = −x \+ 7/, /x = 3/, /\(3, 4\)/].entries()) {
    const previous = await board.evaluate(canvas => canvas.toDataURL());
    await ticks.click();
    assert.equal(await exposed.count(), index + 1);
    assert.match(await copy.innerText(), expected);
    assert.notEqual(await board.evaluate(canvas => canvas.toDataURL()), previous);
  }
  const paired = page.locator("#kmo-similar");
  const variantFigure = paired.locator("canvas");
  const before = await variantFigure.evaluate(canvas => canvas.toDataURL());
  const generated = await page.evaluate(() => window.GFIELDKMOBank.generate("lines", 0, "ko"));
  assert.equal(await paired.locator(".kmo-bank-stem").innerText(), generated.stem);
  const {dx, dy, ell} = generated.diagram;
  await paired.locator("input").fill(String(-dy * ell / dx));
  await paired.locator('button[type="submit"]').click();
  assert.equal(await paired.locator('[data-correct="true"]').innerText(), "맞았어요.");
  await page.waitForFunction(original => document.querySelector("#kmo-similar canvas").toDataURL() !== original, before);
  await page.locator('[data-lang="zh-Hans"]').click();
  await page.waitForURL(/locale=zh-Hans.*#practice\/lines/);
  assert.match(await page.locator("#exercise h2").innerText(), /一次函数/);
  assert.doesNotMatch(await page.locator("#practice").innerText(), /[가-힣]/);
  assert.equal(await page.evaluate(() => innerWidth === document.documentElement.scrollWidth), true);
  assert.deepEqual(errors, []);
  await page.close();
});

test("KMO geometry lessons add handwritten highlights to their diagrams at each step", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const errors = errorsFor(page);
  for (const concept of ["geometry.coordinate", "geometry.trapezoid-midsegments", "geometry.orthocenter-altitude", "counting.grid-rectangle-pairs"]) {
    await page.goto(baseUrl + "kmo.html?year=2026&round=1&locale=en#practice/" + concept + "/2");
    const canvas = page.locator("#exercise .kmo-proof canvas");
    assert.equal(await canvas.count(), 1, concept);
    const next = page.locator("#exercise .kmo-proof button.kmo-primary");
    for (let step = 1; step <= 3; step += 1) {
      const before = await canvas.evaluate((node) => node.toDataURL());
      await next.click();
      assert.notEqual(await canvas.evaluate((node) => node.toDataURL()), before, `${concept} step ${step} must change the drawing`);
      assert.equal(await page.locator(".kmo-ink-lines li:visible").count(), step);
    }
    assert.equal(await page.locator("#kmo-similar canvas").count(), 1, `${concept} similar exercise has an independent diagram`);
    await page.locator("#kmo-similar details summary").click();
    assert.ok((await page.locator("#kmo-similar details").innerText()).length > 30, `${concept} has a worked explanation`);
  }
  for (const [locale, titlePattern] of [["ko", /사다리꼴/], ["en", /Midsegments/], ["zh-Hans", /梯形/]]) {
    await page.goto(baseUrl + "kmo.html?year=2026&round=1&locale=" + locale + "#practice/geometry.trapezoid-midsegments/2");
    assert.match(await page.locator("#exercise h2").innerText(), titlePattern);
    assert.ok((await page.locator("#kmo-similar > p").first().innerText()).length > 20);
    const button = page.locator("#exercise .kmo-proof button.kmo-primary");
    await button.click();
    assert.equal(await page.locator(".kmo-ink-lines li:visible").count(), 1);
    if (locale !== "ko") assert.doesNotMatch(await page.locator("#exercise").innerText(), /[가-힣]/);
    if (locale !== "zh-Hans") assert.doesNotMatch(await page.locator("#exercise").innerText(), /[㐀-鿿]/);
  }
  assert.deepEqual(errors, []);
  await page.close();
});
