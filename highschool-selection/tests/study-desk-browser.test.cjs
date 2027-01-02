'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { chromium, webkit } = require('playwright');
const engine = process.env.HIGHSELECT_WEBKIT === '1' ? webkit : chromium;
const { stagePublicIntro } = require('../scripts/stage-public-intro.cjs');
const { startServer, installApi } = require('./fixtures/student-workspace.cjs');

let tmp, server, browser;
test.before(async () => {
  tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'lete-student-flow-'));
  const directory = path.join(tmp, 'site');
  stagePublicIntro(directory);
  server = await startServer({ directory });
  browser = await engine.launch({ headless: true });
});
test.after(async () => {
  await browser?.close();
  await server?.close();
  if (tmp) await fs.rm(tmp, { force: true, recursive: true });
});

const wrong = [2,4,7,9,10,14,17,19,20,28];
const lesson = {
  prompt: 'x=√3+√2일 때, x⁴+1/x⁴의 값을 구하시오.',
  board: { frames: [
    { write: ['1 / x = √3 − √2이므로 x + 1 / x = 2√3이다.'] },
    { write: ['x²+1/x²=(x+1/x)²−2=12−2=10이다.'] },
    { write: ['x⁴+1/x⁴=(x²+1/x²)²−2=100−2=98이다.'] },
  ] }, answer: '98'
};
async function open(t, width, height) {
  const page = await browser.newPage({ viewport: {width,height}, hasTouch: true, isMobile: width < 720, reducedMotion: 'reduce' });
  t.after(() => page.close());
  page.setDefaultTimeout(6000);
  const errors = [], requested = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (r.url().includes('private-pack')) errors.push('preview access'); });
  await page.addInitScript(() => {
    window.printCalls = 0;
    window.print = () => window.printCalls++;
  });
  const api = await installApi(page, {compact:true, study: ([exam], state, params) => {
    const numbers = params.has('attempt') ? state.attempts[0].report.items
      .filter(item => item.state === 'wrong').map(item => item.number) : [1,2,3];
    const exams = numbers.map(number => ({id:'ui-workspace:'+number, title:exam.title,
      examId:exam.id, version:'ui-v1', original:{number, unit:'검수용 수식'}}));
    if (!params.has('number')) return {exams,review:{title:exam.title,count:exams.length,unavailable:[]}};
    const n = Number(params.get('number'));
    if (params.has('attempt')) requested.push([params.get('attempt'),n]);
    const entry = exams.find(item => item.original.number === n);
    if (!entry || state.unavailable === n) return {family:null};
    return {family:{...entry,original:{...entry.original,...lesson},
      twin:{...lesson,prompt:'유사문제 '+n+'번 · x=√3−√2일 때, x⁴+1/x⁴의 값을 구하시오.'},
      transfer:{...lesson,prompt:'응용문제 '+n+'번 · x=√3+√2일 때, x²+1/x²의 값을 구하시오.',answer:'10',board:{frames:lesson.board.frames.slice(0,2)}}}};
  }});
  const click = selector => page.locator(selector).tap();
  await page.goto(server.base+'login.html?exam=ui-workspace');
  await page.locator('#student-name').fill('화면 검수');
  await page.locator('#student-code').fill('fixture-code');
  await click('#student-login button');
  await page.locator('.exam-page.is-current img').waitFor();
  if (width < 800) await click('#mobile-answers');
  await click('[data-mode=manual]');
  for (const n of [1,...wrong]) {
    await page.locator('[name="ox-'+n+'"][value="'+(n===1?'O':'X')+'"]').check({force:true});
  }
  await click('#submit-responses');
  await click('#confirm-save');
  await page.locator('#report-view:not([hidden]) .report-study-links').waitFor();
  return { page, click, errors, requested, api };
}

for (const [width,height] of [[320,600],[390,844],[1440,900]]) {
  test('saved mistakes, variant navigation and selected print at '+width, async t => {
    const {page,click,errors,requested,api} = await open(t,width,height);
    const see = selector => page.locator(selector).waitFor({state:'visible'});
    const verifyWidth = async () => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),true);
    const back = async () => {
      await page.getByRole('link',{name:'응시 결과로',exact:true}).tap();
      await see('.report-study-links');
    };
    assert.equal(api.submissions.length,1);
    assert.match(await page.locator('.report-figures').innerText(),/미확인\s*39/);
    await verifyWidth();
    await page.getByRole('link',{name:'오답 10개 복습',exact:true}).tap();
    await see('.lesson-board');
    assert.deepEqual(await page.locator('.question-rail-grid button').allTextContents(),wrong.map(String));
    assert.equal(await page.locator('.print-fold').evaluate(e=>e.open),false);
    assert.ok(await page.locator('.problem').evaluate(el=>el.getBoundingClientRect().top<innerHeight-110));
    assert.equal(await page.locator('.problem mfrac msup').textContent(),'x4');
    for (let step=1;step<3;step++) await click('[data-action="board-next"]');
    assert.equal(await page.locator('.ink-line mfrac').count(),6);
    await verifyWidth();
    await click('[data-action="kind:1"]');
    await see('#app[data-type="twin"]');
    await click('[data-action="kind:2"]');
    await see('#app[data-type="transfer"]');
    await click('[data-action="kind:0"]');
    assert.equal(await page.locator('.ink-frame').count(),3);
    if (width<720) {
      await page.getByRole('button',{name:'다음 오답',exact:true}).tap();
      await see('.question-rail-grid button[aria-label="문항 4번"][aria-current]');
      await page.getByRole('button',{name:'이전 오답',exact:true}).tap();
      await see('.question-rail-grid button[aria-label="문항 2번"][aria-current]');
      assert.equal(await page.locator('.ink-frame').count(),3);
    }
    await back();
    await click('.study-link-twin');
    await see('#app[data-type="twin"]');
    assert.match(await page.locator('.problem').innerText(),/유사문제 2번/);
    await back();
    await click('.study-print-choice');
    await see('.print-fold[open] .print-now');
    assert.equal(await page.locator('[data-print-count]').textContent(),'20');
    const activePreset = () => page.locator('[data-preset][aria-pressed=true]').allTextContents();
    assert.deepEqual(await activePreset(),['원문+유사문제']);
    await click('[data-preset="original"]');
    assert.deepEqual(await activePreset(),['원문만']);
    assert.equal(await page.locator('[data-print-kind="original"]:checked').count(),10);
    await click('[data-preset="both"]');
    assert.equal(await page.locator('[data-print-count]').textContent(),'20');
    await click('[data-preset="twin"]');
    assert.deepEqual(await activePreset(),['유사문제만']);
    assert.equal(await page.locator('[data-print-kind="original"]:checked').count(),0);
    assert.equal(await page.locator('[data-print-count]').textContent(),'10');
    await verifyWidth();
    const quantity=page.locator('[data-kind-count="twin"]');
    assert.ok(await quantity.evaluate(el=>el.getBoundingClientRect().height>=44));
    await quantity.selectOption('3');
    assert.deepEqual(await activePreset(),[]);
    assert.deepEqual(await page.locator('[data-print-kind="twin"]:checked').evaluateAll(
      inputs => inputs.map(input=>input.dataset.printFamily)), ['ui-workspace:2','ui-workspace:4','ui-workspace:7']);
    assert.equal(await page.locator('[data-print-count]').textContent(),'3');
    await quantity.selectOption('10');
    assert.deepEqual(await activePreset(),['유사문제만']);
    await verifyWidth();
    api.unavailable=7;
    await click('[data-print-answers="false"]');
    await page.getByText(/인쇄 자료를 불러오지 못했습니다/).waitFor();
    assert.equal(await page.evaluate(()=>window.printCalls),0);
    api.unavailable=null;
    for (const withAnswers of [false,true]) {
      await click('[data-print-answers="'+withAnswers+'"]');
      await page.waitForFunction(count=>window.printCalls===count,withAnswers?2:1);
      await page.emulateMedia({media:'print'});
      assert.equal(await page.locator('#study-print .print-question').count(),10);
      assert.equal(await page.locator('#study-print .printed-answer').count(),withAnswers?10:0);
      assert.equal(await page.locator('#study-print .printed-prompt mfrac msup').count(),10);
      const titles=await page.locator('#study-print h2').allTextContents();
      assert.deepEqual(titles,wrong.map((n,i)=>String(i+1).padStart(2,'0')+'원문 '+n+'번 · 유사문제 1'));
      await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      await page.emulateMedia({media:'screen'});
    }
    assert.equal(await page.locator('#study-print').innerHTML(),'');
    await click('[data-print-answers="key"]');
    await page.waitForFunction(()=>window.printCalls===3);
    assert.deepEqual(await page.locator('#study-print .answer-key b').allTextContents(),
      wrong.map((n,i)=>String(i+1).padStart(2,'0')+' · 원문 '+n+'번 · 유사문제 1'));
    await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
    assert.ok(requested.every(([attempt,n])=>attempt==='fixture-attempt' && wrong.includes(n)));
    assert.deepEqual(errors,[]);
  });
}
