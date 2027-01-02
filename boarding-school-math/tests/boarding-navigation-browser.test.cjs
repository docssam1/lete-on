"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium, webkit } = require("playwright");
const engine = process.env.GFIELD_NAV_QA_ENGINE === "webkit" ? webkit : chromium;
const root = path.resolve(__dirname,"..");
const base = process.env.GFIELD_NAV_QA_BASE || "http://localhost/boarding-school-math/";
let browser;
test.before(async () => { browser = await engine.launch(); });
test.after(async () => { await browser?.close(); });

async function scenario(t, width, height) {
  const page = await browser.newPage({ viewport:{width,height}, isMobile:width<1000, hasTouch:width<1000 });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  if (!process.env.GFIELD_NAV_QA_BASE) {
    await page.route(base+"**", async route => {
      const target = path.resolve(root,decodeURIComponent(new URL(route.request().url()).pathname.slice("/boarding-school-math/".length)));
      if (!target.startsWith(root+path.sep) || !fs.statSync(target, {throwIfNoEntry:false})?.isFile()) return route.fulfill({status:404});
      return route.fulfill({path:target});
    });
  }
  t.after(async () => {await page.close(); assert.deepEqual(errors,[]);});
  return page;
}
async function fits(page) {
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page.url());
}
for (const [width,height] of [[320,640],[390,844],[844,390],[1366,850]]) {
  test("Direct roadmap and visible section selection · "+width, async t=>{
    const p=await scenario(t,width,height);
    await p.goto(base+"boarding-roadmap.html?grade=7");
    assert.equal(await p.locator("#my-study").isHidden(),true);
    assert.equal(await p.locator("#grade-map").isVisible(),true);
    await fits(p);
    for (const id of ["annual-plan","grade-comparison","competition-diagnostic","grade-map"]) {
      await p.locator('[data-roadmap-target="'+id+'"]').click();
      await p.waitForFunction(id=>location.hash==="#"+id && Math.abs(document.getElementById(id).getBoundingClientRect().top-72)<2,id);
      await p.waitForFunction(id=>document.querySelector(".roadmap-shortcuts [aria-current]")?.dataset.roadmapTarget===id,id);
      await fits(p);
    }
    assert.equal(await p.locator("#grade-buttons button:visible").count(), 10);
    await p.locator("#grade-buttons button").filter({hasText:/^G8$/}).click();
    await p.locator('[data-study-view="home"]').click();
    await p.locator("#my-study").waitFor();
    await p.locator('[data-study-view="curriculum"]').click();
    await p.reload();
    assert.equal(new URL(p.url()).searchParams.get("grade"),"8");
    assert.equal(await p.locator("#grade-map").isVisible(),true);
  });
  test("Competition exercises clear sticky toolbar and stale anchors · "+width,async t=>{
    const p=await scenario(t,width,height);
    await p.goto(base+"competition-practice.html?program=kangaroo");
    assert.equal(await p.locator("h1").innerText(),"경시 유형 연습");
    assert.ok(await p.locator("#locale-select").isVisible());
    await fits(p);
    await p.locator("#practice-next-link").click();
    await p.waitForFunction(()=>location.hash.startsWith("#problem-") &&
      document.querySelector(location.hash).getBoundingClientRect().top>=document.querySelector("header").getBoundingClientRect().bottom &&
      document.querySelector(location.hash).getBoundingClientRect().top<160);
    await p.locator(".problem-card .choice").first().click();
    assert.equal(await p.locator("#results-jump-count").innerText(),"1 / 10");
    assert.doesNotMatch(await p.locator("#diagnostic-content").innerText(),/미응답 · 미응답/);
    await p.locator('[data-program-id="amc-8-bridge"]').click();
    assert.ok(!new URL(p.url()).hash);
    await fits(p);
  });
}
for (const lang of ["ko","en","zh-Hans"]) {
  test("Topic paths lead to the selected unit and preserve the locale · " + lang, async t => {
    const p = await scenario(t, 390, 844);
    await p.goto(base + "index.html?locale=" + lang);
    const rows = p.locator("[data-entry-topics] details");
    await rows.first().waitFor();
    assert.equal(await rows.count(), 5);
    const intros = p.locator(".study-cover");
    assert.equal(await intros.count(), 2);
    for (const width of [320, 390, 768, 844, 1024, 1366]) {
      await p.setViewportSize({width, height: width === 844 ? 390 : 844});
      await fits(p);
      const a = await intros.first().boundingBox();
      const b = await intros.last().boundingBox();
      assert.ok(b.y + b.height < (width === 844 ? 390 : 844));
      assert.ok(width >= 844 ? a.y === b.y && a.x < b.x : a.y < b.y && a.x === b.x);
    }
    await p.setViewportSize({width: 390, height: 844});
    await intros.last().click();
    assert.equal(new URL(p.url()).hash, "#competitions");
    await intros.first().click();
    assert.equal(new URL(p.url()).hash, "#concepts");
    for (const row of await rows.all()) {
      await row.locator("summary").press("Enter");
      assert.ok(await row.locator("p").isVisible());
      assert.equal(await row.locator("ol a").count(), 3);
      // Read all positions in the same frame, including during keyboard scrolling.
      assert.ok(await row.evaluate(el => {
        const list = el.parentElement;
        const bounds = list.getBoundingClientRect();
        const panel = el.querySelector(".topic-panel").getBoundingClientRect();
        return Math.abs(panel.left - bounds.left) < 1 && Math.abs(panel.right - bounds.right) < 1 &&
          Array.from(list.querySelectorAll("summary")).every(trigger => {
            const box = trigger.getBoundingClientRect();
            return box.bottom <= panel.top || box.top >= panel.bottom;
          });
      }));
      await fits(p);
      for (const link of await row.locator("ol a").all()) {
        const next = new URL(await link.getAttribute("href"));
        assert.equal(next.searchParams.get("locale"), lang);
        assert.equal(next.searchParams.get("view"), "practice");
        assert.ok(next.searchParams.has("unit"));
        assert.ok((await link.boundingBox()).height >= 44);
      }
      await row.locator("summary").press("Enter");
    }
    const functions = rows.nth(2);
    await functions.locator("summary").click();
    await functions.locator("ol a").nth(1).click();
    await p.waitForURL(/algebra1-workbook\.html/);
    assert.equal(await p.locator("#unit-select").inputValue(), "linear-functions");
    assert.equal(new URL(p.url()).searchParams.get("locale"), lang);
    assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem("gfield-us-unit-study-v1"))["algebra-1:linear-functions"]), "started");
  });

  test("Subject diagrams and competition captions follow the selected row · "+lang, async t => {
    const p = await scenario(t, 390, 844);
    await p.emulateMedia({reducedMotion:"no-preference"});
    await p.goto(base+"index.html?locale="+lang);
    await p.locator("html[lang='"+lang+"'] .contests-cover .scene-stage").waitFor();
    const paths = p.locator(".topic-list summary");
    const cards = p.locator(".entry-paper");
    assert.equal(await paths.locator(".topic-art svg:visible").count(), 5);
    assert.equal(await paths.locator(".topic-example:visible").count(), 5);
    assert.equal(await cards.locator(".card-art svg").count(), 5);
    assert.equal(await cards.locator(".card-caption p").count(), 10);
    for (let i=0; i<5; i++) {
      await paths.nth(i).focus();
      const path = paths.nth(i);
      assert.equal(await path.locator(".topic-flow span:visible").count(), 3);
      const motion = await path.evaluate(el => el.getAnimations({subtree:true}).map(a => a.animationName));
      assert.equal(motion.filter(name => name === "topic-step").length, 3);
      assert.ok(motion.includes(["build-piece","balance","draw-line","enlarge-triangle","build-bar"][i]));
      const lesson = await paths.nth(i).evaluate(el => el.parentElement.dataset.lesson);
      assert.equal(await p.locator(".concepts-cover .scene-stage").getAttribute("data-lesson"), lesson);
      assert.equal(await p.locator(".concepts-cover .scene-caption strong").textContent(), await paths.nth(i).locator("strong").textContent());
      assert.equal(await p.locator(".concepts-cover img").isVisible(), lesson === "function");
      assert.equal(await p.locator(".concepts-cover svg.current").count(), lesson === "function" ? 0 : 1);
      await cards.nth(i).focus();
      const name = await cards.nth(i).locator("h3").textContent();
      assert.equal(await p.locator(".contests-cover .scene-caption strong").textContent(), name);
      assert.ok(await p.locator(".contests-cover .scene-caption span").innerText());
      assert.equal(await p.locator(".entry-paper-grid .in-spotlight").count(), 1);
      const names = await cards.nth(i).evaluate(el => el.getAnimations({subtree:true}).map(a => a.animationName));
      assert.ok(names.includes("feature-in") && names.includes("feature-out"));
      assert.ok(names.some(n => ["build-piece","draw-line","jump"].includes(n)));
    }
    await p.emulateMedia({reducedMotion:"reduce"});
    await p.waitForFunction(() => !document.querySelector(".playing"));
    assert.equal(await p.locator(".in-spotlight, .scene-stage .current").count(), 0);
    assert.equal(await p.locator(".study-cover img:visible").count(), 2);
    assert.equal(await paths.locator(".topic-flow span:visible").count(), 15);
    await p.waitForFunction(() => !document.querySelector(".topic-list").getAnimations({subtree:true}).length);
    await fits(p);
  });

  test("Order editing and KMO rounds · "+lang,async t=>{
    const p=await scenario(t,390,844);
    await p.goto(base+"index.html?locale="+lang);
    await p.locator("html[lang='"+lang+"']").waitFor({state:"attached"});
    await fits(p);
    assert.equal(await p.locator("[data-entry-move]:visible").count(),0);
    const edit=p.locator("#entry-edit-order");
    await edit.press("Enter");
    const first=p.locator("[data-entry-paper-item]").first();
    await first.locator('[data-entry-move="down"]').press("Enter");
    assert.equal(await first.getAttribute("data-entry-paper-item"),"aime");
    await p.keyboard.press("Escape");
    assert.ok(await edit.evaluate(e=>document.activeElement===e));
    await p.reload();
    assert.equal(await first.getAttribute("data-entry-paper-item"),"aime");
    await p.locator('[data-program-entry="kmo"]').click();
    await p.locator('#exam-desk [data-act="rounds"]').click();
    assert.equal(await p.locator('#exam-desk dialog [data-act^="group:"]').count(), 2);
    await p.locator('#exam-desk .pophead [data-act="close"]').click();
    await p.locator('#exam-desk [data-act="grade"]').click();
    await p.locator("#rounds").waitFor();
    assert.equal(await p.locator("#rounds a").count(),2);
    assert.equal(new URL(p.url()).searchParams.get("locale"),lang);
    await fits(p);
  });
  test("Course library separates online lessons, editions, solutions and language · "+lang,async t=>{
    const p=await scenario(t,390,844);
    await p.goto(base+"us-math.html?course=algebra-1&locale="+lang);
    await p.locator("#course-library").click();
    await p.locator("#algebra1:target").waitFor();
    assert.equal(await p.locator("#algebra1 .pdf:visible").count(),1);
    const file=lang==="zh-Hans"?"zh-sg":lang;
    for(const role of ["student","teacher"]) {
      const expected="algebra1-integrated-"+file+"-"+role+".pdf";
      if(role==="teacher")await p.locator("#algebra1 .volume summary").first().click();
      assert.ok(await p.locator('#algebra1 [href$="'+expected+'"]').isVisible());
      assert.ok(fs.statSync(path.join(root,"algebra1-print",expected)).size>0);
    }
    await fits(p);
    await p.locator("#algebra1 .online").click();
    await p.locator("#lesson-picker summary").first().waitFor();
    assert.equal(await p.locator("#lesson-picker a[href^='#lesson-']").count(),32);
    assert.equal(await p.locator("#rev-preview").isVisible(),false);
    await fits(p);
    await p.locator("#lesson-picker a[href^='#lesson-']").first().click();
    await p.locator(".lesson-page:target").waitFor();
    assert.equal(new URL(p.url()).searchParams.get("locale"),lang);
  });
}
