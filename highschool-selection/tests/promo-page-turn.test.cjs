'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const {chromium}=require('playwright');
const {startServer}=require('./fixtures/student-workspace.cjs');

let browser,server;
test.before(async()=>{
  server=await startServer();
  browser=await chromium.launch();
});
test.after(async()=>{
  await browser?.close();
  await server?.close();
});

async function moveNearStrategy(page, delta) {
  await page.evaluate(offset=>{
    const header=document.querySelector('.site-header').getBoundingClientRect().bottom;
    const target=document.querySelector('.mock-offer-strategy').getBoundingClientRect();
    window.scrollTo({top:window.scrollY+target.top-(header+(innerHeight-header)*.56)+offset,behavior:'instant'});
  },delta);
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
}
async function swipe(cdp, dy, dx=0) {
  const x=220,y=560;
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
  for(let step=1;step<=7;step++){
    await cdp.send('Input.dispatchTouchEvent',{
      type:'touchMove',touchPoints:[{x:Math.round(x+dx*step/7),y:Math.round(y+dy*step/7),id:1}],
    });
    await new Promise(resolve=>setTimeout(resolve,18));
  }
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
}

test('mobile intro turns at section boundaries and leaves the calendar links usable',async()=>{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const page=await context.newPage(),cdp=await context.newCDPSession(page);
  try {
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(server.base+'promo/');
    await page.evaluate(()=>document.fonts.ready);
    const overlay=page.locator('.home-turn-overlay');
    await page.waitForFunction(()=>document.documentElement.classList.contains('home-turn-enabled'));
    await moveNearStrategy(page,-44);
    await swipe(cdp,-118);
    assert.equal(await overlay.getAttribute('data-direction',{timeout:3000}),'next');
    assert.equal(await overlay.getAttribute('aria-hidden'),'true');
    assert(await overlay.evaluate(el=>el.inert));
    assert.equal(await overlay.locator('[id]').count(),0);
    assert.equal(await overlay.locator('.home-turn-sheet').count(),1);
    assert.equal(await overlay.locator('.home-turn-trail').count(),1);
    await overlay.waitFor({state:'detached'});

    await moveNearStrategy(page,60);
    await swipe(cdp,130);
    assert.equal(await overlay.getAttribute('data-direction',{timeout:3000}),'previous');
    await overlay.waitFor({state:'detached'});

    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await page.getByRole('button',{name:/학년별 응시 일정/}).click({timeout:3500});
    assert.equal(await page.evaluate(()=>document.activeElement.id),'admission-calendar-title');
    assert.equal(await overlay.count(),0);
    await page.getByRole('combobox',{name:'월 바로가기'}).selectOption({index:3});
    assert(await page.locator('.calendar-grid').evaluate(grid=>grid.scrollLeft>0));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);

    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await page.locator('.academy-choice').first().click({timeout:3500});
    await page.waitForFunction(()=>document.body.dataset.view==='academy'&&!document.documentElement.classList.contains('home-turn-enabled'));
    assert(!await page.locator('html').evaluate(el=>el.classList.contains('home-turn-enabled')));
    assert.deepEqual(errors,[]);
  } finally { await context.close(); }
});

test('the desktop and reduced-motion versions keep ordinary scrolling',async()=>{
  for(const options of [
    {viewport:{width:1440,height:900}},
    {viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'},
  ]){
    const page=await browser.newPage(options);
    try {
      await page.goto(server.base+'promo/');
      await moveNearStrategy(page,80);
      assert.equal(await page.locator('html').evaluate(el=>getComputedStyle(el).scrollSnapType),'none');
      assert.equal(await page.locator('.home-turn-overlay').count(),0);
    } finally { await page.close(); }
  }
});
