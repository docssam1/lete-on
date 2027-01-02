const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const repoRoot = path.resolve(__dirname, "..", "..");
let server;
let browser;
let url;

test.before(async function () {
  server = http.createServer(function (request, response) {
    const requestPath = new URL(request.url, "http://127.0.0.1").pathname;
    const relative = requestPath === "/boarding-school-math/" ? "/boarding-school-math/index.html" : requestPath;
    const target = path.resolve(repoRoot, `.${relative}`);
    if (!target.startsWith(repoRoot) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }
    const extension = path.extname(target);
    const type = extension === ".html" ? "text/html" : extension === ".css" ? "text/css" : extension === ".gif" ? "image/gif" : extension === ".svg" ? "image/svg+xml" : "text/javascript";
    response.writeHead(200, { "content-type": `${type}; charset=utf-8` });
    fs.createReadStream(target).pipe(response);
  });
  await new Promise(function (resolve) { server.listen(0, "127.0.0.1", resolve); });
  url = `http://127.0.0.1:${server.address().port}/boarding-school-math/`;
  browser = await chromium.launch({ headless: true });
});

test.after(async function () {
  await browser.close();
  await new Promise(function (resolve) { server.close(resolve); });
});

test("learning directory has connected landmarks, headings, and tab panels", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(url, { waitUntil: "networkidle" });

  const audit = await page.evaluate(function () {
    const ids = Array.from(document.querySelectorAll("[id]")).map(function (node) { return node.id; });
    const duplicates = ids.filter(function (id, index) { return ids.indexOf(id) !== index; });
    const headings = Array.from(document.querySelectorAll("h1,h2,h3")).map(function (heading) {
      return { level: Number(heading.tagName.slice(1)), text: heading.textContent.trim() };
    });
    const jumps = headings.filter(function (heading, index) {
      return index > 0 && heading.level > headings[index - 1].level + 1;
    });
    const disconnectedTabs = Array.from(document.querySelectorAll('[role="tab"]')).filter(function (tab) {
      const controls = tab.getAttribute("aria-controls");
      return !tab.id || !controls || !document.getElementById(controls);
    }).map(function (tab) { return tab.id || tab.textContent.trim(); });
    return { duplicates, headings, jumps, disconnectedTabs };
  });

  assert.deepEqual(audit.duplicates, []);
  assert.ok(audit.headings.length > 8);
  assert.equal(audit.headings.filter(function (heading) { return heading.level === 1; }).length, 1);
  assert.equal(audit.headings.some(function (heading) { return !heading.text; }), false);
  assert.deepEqual(audit.jumps, []);
  assert.deepEqual(audit.disconnectedTabs, []);
  await page.close();
});

test("skip link and every tab set work from the keyboard", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(url, { waitUntil: "networkidle" });

  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").getAttribute("href"), "#main");
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(function () { return location.hash; }), "#main");
  assert.equal(await page.locator(":focus").getAttribute("id"), "main");

  await page.locator("#directory-details > summary").click();
  await page.locator(".advanced-home-tools summary").click();
  await page.locator('[data-role-preview="student"]').focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator('[data-role-preview="teacher"]').getAttribute("aria-selected"), "true");
  assert.equal(await page.locator(":focus").getAttribute("data-role-preview"), "teacher");

  await page.locator('[data-grade-tab="6"]').focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator('[data-grade-tab="7"]').getAttribute("aria-selected"), "true");
  await page.keyboard.press("End");
  assert.equal(await page.locator('[data-grade-tab="8"]').getAttribute("aria-selected"), "true");

  await page.locator('[data-map-view="grade"]').focus();
  await page.keyboard.press("Home");
  assert.equal(await page.locator('[data-map-view="grade"]').getAttribute("aria-selected"), "true");
  await page.keyboard.press("ArrowRight");
  assert.equal(await page.locator('[data-map-view="domain"]').getAttribute("aria-selected"), "true");
  assert.equal(await page.locator("#domain-directory").isVisible(), true);
  await page.close();
});

test("official source links are external, isolated, and never embedded", async function () {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.goto(url + '#goals');
  assert.equal(await page.locator('#directory-details').evaluate(el => el.open), true);
  await page.locator('[data-goal="sasmo"]').click();
  assert.match(await page.locator("#goal-primary").getAttribute("href"), /^\.\/sasmo-real-paper\.html\?audience=(student|teacher)$/);
  assert.match(await page.locator("#goal-status-note").innerText(), /2019년, 2020년, 2023년 Grade 6.*25문항/);
  const original = page.locator("#goal-original");
  assert.equal(await original.getAttribute("target"), "_blank");
  const rel = await original.getAttribute("rel");
  assert.match(rel, /noopener/);
  assert.match(rel, /noreferrer/);
  assert.equal(await page.locator("iframe, embed, object").count(), 0);
  assert.equal(await page.locator('a[href$=".pdf"]').count(), 0);
  await page.locator('[data-goal="kangaroo"]').click();
  assert.match(await page.locator("#goal-primary").getAttribute("href"), /program=kangaroo/);
  await page.locator('[data-goal="amc"]').click();
  assert.match(await page.locator("#goal-primary").getAttribute("href"), /program=amc8/);
  assert.match(await page.locator("#goal-eligibility").innerText(), /공식 G8 이하.*연령 기준은 현재 MAA 안내 확인/);
  await page.close();
});

test("first-screen programmes are seven distinct, directly connected study routes", async function () {
 const page=await browser.newPage({viewport:{width:1440,height:1000}});await page.goto(url,{waitUntil:"networkidle"});
 const entries=page.locator('[data-program-entry]');assert.equal(await entries.count(),7);
 assert.equal(await page.locator('[data-entry-copy="sasmoAction"]').innerText(), '학년별 기출');
 assert.deepEqual(await page.locator('.study-cover h2').allTextContents(), ['수학 계통 학습','핵심 유형별 진단']);
 assert.equal(await page.locator('[data-program-entry=boarding]').innerText(), '보딩 로드맵');
 assert.equal(await page.locator('[data-program-entry=curriculum]').innerText(), '과정별 학습');
 assert.deepEqual(await entries.locator('h3').allTextContents(), ['AMC','AIME','SASMO','KMO','매쓰 캥거루']);
 assert.equal(await page.locator("#directory-details").evaluate(el => el.open), false);
 assert.deepEqual(await page.locator(".study-cover img").evaluateAll(imgs => imgs.map(img => img.complete && img.naturalWidth > 0)), [true,true]);
 assert.ok(await page.locator('.program-entry').evaluate(el=>el.compareDocumentPosition(document.querySelector('#directory-details'))&Node.DOCUMENT_POSITION_FOLLOWING));
 const expected=[['curriculum','us-math.html',null],['amc','competition-paper-review.html','amc8'],['aime','competition-paper-review.html','aime'],['sasmo','sasmo.html',null],['kangaroo','competition-paper-review.html','kangaroo'],['kmo','kmo.html',null],['boarding','boarding-roadmap.html',null]];
 for(const [id,file,program] of expected){const href=await page.locator('[data-program-entry="'+id+'"]').getAttribute('href'),target=new URL(href,url);assert.ok(target.pathname.endsWith(file));assert.equal(target.searchParams.get('locale'),'ko');if(program)assert.equal(target.searchParams.get('program'),program);if(id==='boarding')assert.equal(target.hash,'#grade-map');const response=await page.request.get(target.href);assert.equal(response.status(),200,id);}
 for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'width '+width);for(const entry of await entries.all()){const rect=await entry.boundingBox();assert.ok(rect.height>=44);}}
 await page.locator('[data-program-entry="aime"]').click();await page.waitForFunction(()=>document.querySelector('#review-program')?.value==='aime');assert.equal(await page.locator('#review-program').inputValue(),'aime');await page.goBack();await page.locator('[data-program-entry="boarding"]').click();assert.equal(new URL(page.url()).hash,'#grade-map');
 await page.close();
});

test("home diagrams respect reduced motion and can be switched independently", async t => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  t.after(() => page.close());
  const requested = [];
  page.on("request", request => { if (request.url().endsWith(".gif")) requested.push(request.url()); });
  await page.goto(url, { waitUntil: "networkidle" });
  const panels = page.locator(".study-panel");
  const graph = page.getByRole("button", { name: "수학 계통 학습 애니메이션" });
  const angle = page.getByRole("button", { name: "경시대회 애니메이션" });
  assert.deepEqual(await panels.locator("p").allTextContents(),
    ["미국 수학 교육과정에 맞춘", "세계 주요 수학 경시대회"]);
  assert.match(await panels.locator(".cover-events").innerText(), /AMC.*AIME.*SASMO[\s\S]*KMO.*매쓰 캥거루/);
  assert.equal(requested.length, 0);
  assert.equal(await graph.getAttribute("aria-pressed"), "false");
  await graph.press("Enter");
  assert.equal(await graph.getAttribute("aria-pressed"), "true");
  assert.equal(await angle.getAttribute("aria-pressed"), "false");
  await angle.click();
  const images = panels.locator("img");
  assert.deepEqual(await images.evaluateAll(imgs => Promise.all(imgs.map(async img => {
    await img.decode();
    return [new URL(img.currentSrc).pathname.split("/").pop(), img.naturalWidth, img.naturalHeight];
  }))), [["entry-parabola.gif",456,384], ["entry-circle.gif",456,384]]);
  await angle.click();
  assert.equal(await angle.getAttribute("aria-pressed"), "false");
  assert.equal(await graph.getAttribute("aria-pressed"), "true");
  assert.equal(new URL(page.url()).hash, "");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.waitForSelector('.contests-cover + [aria-pressed="true"]');
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => [...document.querySelectorAll(".study-cover img")]
    .every(img => img.complete && img.naturalWidth && img.currentSrc.includes(".svg")));
});
