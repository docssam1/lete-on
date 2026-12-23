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
    await p.locator(".grade-track summary").click();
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
