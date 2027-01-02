// BASE=http://127.0.0.1:8997/boarding-school-math/ ENGINE=webkit node tests/exam-years-browser.cjs
const assert = require('node:assert/strict');
const engine = process.env.ENGINE || 'chromium';
const base = process.env.BASE || 'http://127.0.0.1:8987/boarding-school-math/';
(async () => {
  const browser = await require('playwright')[engine].launch();
  try {
    const page = await browser.newPage({ hasTouch: true, isMobile: true });
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const desk = page.locator('#exam-desk');
    const current = desk.locator('.paper-nav .year-grid [aria-current]');
    const act = a => desk.locator('[data-act="' + a + '"]').first().click();
    const open = async path => {
      await page.goto(base + path, { waitUntil: 'domcontentloaded' });
      await current.waitFor();
    };
    const select = async (selector, text, year) => {
      const link = desk.locator(selector).getByText(text, { exact: true });
      const target = await link.evaluate(a => a.href);
      await Promise.all([page.waitForURL(target, { waitUntil: 'domcontentloaded' }), link.click()]);
      assert.equal(await current.innerText(), year);
    };
    const direct = year => select('.paper-nav .year-grid', year, year);
    const review = 'competition-paper-review.html?grade=7&program=';
    const aime = review + 'aime&year=2026&form=I&locale=en';
    await open(aime);
    for (const [width, height] of [[1263,780],[320,640],[390,760],[844,360],[375,710]]) {
      await page.setViewportSize({width, height});
      for (const [n, label] of ['전체 연도','All years','全部年份'].entries()) {
        await act('lang:' + n);
        assert.equal(await desk.locator('.all-years').innerText(), label);
        assert.equal(await desk.locator('.paper-nav .year-grid > *').count(), 8);
        assert.ok(await desk.locator('.paper-nav').evaluate(nav =>
          [...nav.querySelectorAll('a, span, button')].every(el => {
            const r = el.getBoundingClientRect();
            return r.left >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight;
          })));
        await act('years');
        assert.equal(await desk.locator('.decades .year-grid > *').count(), 44);
        assert.ok(await desk.locator('dialog').evaluate(d => d.scrollWidth <= d.clientWidth + 1));
        await act('close');
      }
    }
    await act('lang:1');
    await act('grade');
    await desk.locator('[data-answer="1"]').fill('028');
    await act('home');
    await direct('2023');
    await select('.paper-forms', 'AIME II', '2023');
    await direct('2026');
    assert.equal(await desk.locator('.cover h2').innerText(), '2026 AIME II');
    await act('grade');
    assert.equal(await desk.locator('[data-answer="1"]').inputValue(), '');
    await act('home');
    await select('.paper-forms', 'AIME I', '2026');
    await act('grade');
    assert.equal(await desk.locator('[data-answer="1"]').inputValue(), '028');
    await act('home');
    await act('years');
    await select('.decades', '1983', '1983');
    assert.equal(await desk.locator('.paper-forms').count(), 0);
    await open(review + 'amc10&year=2021&form=D&locale=zh-Hans');
    assert.equal(await desk.locator('.paper-forms > *').count(), 4);
    await direct('2023');
    assert.ok(page.url().includes('form=B') && page.url().includes('locale=zh-Hans'));
    await open(review + 'amc8&year=2026');
    assert.ok(!(await desk.locator('.paper-nav').innerText()).includes('2021'));
    await direct('2020');
    await open('kmo.html?round=2&year=2025');
    assert.ok(!(await desk.locator('.paper-nav').innerText()).includes('2026'));
    await direct('2019');
    assert.ok(page.url().includes('round=2'));
    await open(review + 'kangaroo&year=2025');
    await direct('2022');
    assert.ok(page.url().includes('grade=7'));
    await open('sasmo-real-paper.html?year=2019');
    await direct('2023');
    assert.deepEqual(errors, []);
    console.log(engine, 'year navigation, localisation, mobile & separate draft answers passed');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
