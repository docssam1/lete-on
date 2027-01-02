// Start a local server at the project root. Set ENGINE=webkit for Safari's engine.
// EXTERNAL=1 also checks the on-demand English question PDF without storing it.
const assert = require('node:assert/strict');
const pw = require('playwright');
const base = process.env.BASE || 'http://127.0.0.1:8997/boarding-school-math/';
const engine = process.env.ENGINE || 'chromium';
const tests = [
  ['competition-paper-review.html?program=kangaroo&grade=7&year=2023&locale=ko', 30, /체스/],
  ['competition-paper-review.html?program=kangaroo&grade=9&year=2023&locale=en', 30, /gradient/],
  ['competition-paper-review.html?program=kangaroo&grade=8&year=2019&locale=ko', 30, /초록색 막대/],
  ['competition-paper-review.html?program=kangaroo&grade=3&year=2026&locale=zh-Hans', 24],
  ['competition-paper-review.html?program=amc8&year=2024&locale=ko', 25],
  ['amc8-grade7-mock-exam.html?locale=ko', 25],
  ['amc10-gfield-mock-exam.html?locale=en', 25],
  ['amc12-gfield-mock-exam.html?locale=zh-Hans', 25],
  ['kmo.html?year=2026&round=1&form=ga', 0],
  ['kmo.html?year=2022&round=2&form=written', 0],
  ['sasmo-real-paper.html?year=2023&locale=ko', 0],
];
if (process.env.EXTERNAL) tests.push(
  ['competition-paper-review.html?program=amc8&year=2023&locale=ko', 25],
  ['competition-paper-review.html?program=amc10&year=2022&form=A&locale=en', 25],
  ['competition-paper-review.html?program=amc12&year=2025&form=B&locale=zh-Hans', 25],
  ['competition-paper-review.html?program=aime&year=2026&form=I&locale=ko', 15],
);
(async () => {
  const browser = await pw[engine].launch();
  try {
    const page = await browser.newPage({ viewport:{width:375,height:810}, isMobile:true, hasTouch:true });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('popup', p => errors.push(p.url()));
    await page.addInitScript(() => { window.print = () => { window.didPrint = true; }; });
    const desk = page.locator('#exam-desk');
    const act = id => desk.locator('[data-act="' + id + '"]').first();
    for (const [path, count, content] of tests) {
      await page.goto(base + path);
      await act('print').waitFor();
      const entry = page.url();
      await act('print').click();
      await desk.locator('.print-stack:not([aria-busy]) .page').first().waitFor();
      const papers = desk.locator('#print .page');
      assert.equal(await desk.locator('#print article').count(), count, path);
      if (content) assert.match(await desk.locator('[data-question="23"]').textContent(), content);
      assert.equal(await desk.locator('#print a, #print .keys').count(), 0);
      assert.equal(await page.evaluate(() => !!window.didPrint), false);
      for (const viewport of [{width:375,height:810}, {width:812,height:375}]) {
        await page.setViewportSize(viewport);
        await page.waitForFunction(() => document.querySelector('#exam-desk').shadowRoot
          .querySelector('.page').getBoundingClientRect().width <= innerWidth);
        assert.ok(await papers.evaluateAll(nodes => nodes.every(n =>
          n.textContent.includes('G·MAP') && n.scrollHeight <= n.clientHeight + 2 &&
          Array.from(n.querySelectorAll('article')).every(a => a.scrollHeight <= a.clientHeight + 2)
        )), path);
      }
      await act('printStudent').click();
      assert.ok(await page.evaluate(() => window.didPrint));
      await page.emulateMedia({media:'print'});
      assert.ok((await papers.first().boundingBox())?.width > 788, path);
      await page.emulateMedia({media:'screen'});
      if (count) {
        await act('sheet:key').click();
        await desk.locator('.keys').waitFor();
        assert.equal(await desk.locator('#print article').count(), 0);
        assert.equal(await desk.locator('.keys div').count(), count);
        if (path.includes('program=kangaroo')) {
          const query = new URLSearchParams(path.split('?')[1]);
          const start = Number(query.get('grade')) - (Number(query.get('grade')) % 2 === 0 ? 1 : 0);
          assert.ok((await desk.locator('#print .sheet-meta').innerText()).includes(start + '-' + (start + 1)));
          if (query.get('year') === '2019') {
            assert.equal(await desk.locator('.keys div b').nth(5).innerText(), '–');
            assert.match(await desk.locator('.key-note').innerText(), /6번 채점 제외 · 총점 117점/);
          }
        }
      }
      await act('closePrint').click();
      await act('print').waitFor();
      assert.equal(await papers.count(), 0);
      assert.equal(page.url(), entry);
    }
    assert.deepEqual(errors, []);
    console.log(engine, tests.length, 'paper previews OK');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
