// Run against a local server with BASE pointing at /boarding-school-math/.
const assert = require('node:assert/strict');
const engine = process.env.ENGINE || 'chromium';
const base = process.env.BASE || 'http://127.0.0.1:8997/boarding-school-math/';
(async () => {
  const browser = await require('playwright')[engine].launch();
  const failures = [];
  let checks = 0;
  try {
    let page;
    for (const [width,height] of [[1280,880],[320,690],[390,844],[844,390]]) {
      // A fresh browsing session per device keeps its navigation history independent.
      if (page) await page.close();
      page = await browser.newPage({ isMobile: true, hasTouch: true });
      page.setDefaultTimeout(12000);
      page.on('pageerror', error => failures.push(String(error)));
      await page.goto(base + 'boarding-roadmap.html?grade=7&locale=ko#grade-map');
      await page.locator('.map-topic').first().waitFor();
      await page.setViewportSize({width,height});
      for (const [l,locale] of ['ko','en','zh-Hans'].entries()) {
        await page.locator('#study-locale').selectOption(locale);
        for (let grade = 3; grade <= 12; grade++) {
          const result = await page.evaluate(({grade,l}) => {
            const get = id => document.getElementById(id);
            const problems = [];
            const buttons = get('grade-buttons').children;
            buttons[grade-3].click();
            GFIELDContentI18n.refresh();
            const markers = get('stage-map-markers');
            const rows = window.GFIELDMapExamples[grade];
            if (rows.length !== (grade === 7 ? 5 : 4) || markers.children.length !== rows.length)
              problems.push('count');
            if (+new URL(location.href).searchParams.get('grade') !== grade ||
                buttons.length !== 10 || Array.from(buttons).some(b => !b.offsetWidth)) problems.push('grades');
            const box = node => node.getBoundingClientRect();
            const bounds = box(markers);
            const labels = [...markers.querySelectorAll('.map-topic')];
            const obstacles = [...markers.children,...labels];
            if (get('grade7-road-intro').offsetWidth) obstacles.push(get('grade7-road-intro'));
            for (const label of labels) {
              const b = box(label);
              if (b.left < bounds.left - 1 || b.right > bounds.right+1 || b.top < bounds.top || b.bottom > bounds.bottom)
                problems.push('clipped ' + label.innerText);
              for (const other of obstacles) {
                if (other === label) continue;
                const r = box(other);
                if (Math.min(b.right,r.right) > Math.max(b.left,r.left)+1 &&
                    Math.min(b.bottom,r.bottom) > Math.max(b.top,r.top)+1)
                  problems.push('overlap ' + label.innerText + ' / ' + other.innerText);
              }
            }
            const tidy = text => text.replace(/[\s/]/g, '');
            rows.forEach(([topic,q,a],i) => {
              markers.children[i].click();
              GFIELDContentI18n.refresh();
              const work = get('map-check-work');
              if (work.open || !work.offsetWidth || get('map-before').disabled !== (i === 0) ||
                  get('map-after').disabled !== (i === rows.length - 1)) problems.push('state ' + i);
              work.querySelector('summary').click();
              if (get('map-check-topic').innerText !== topic[l] ||
                  tidy(get('map-check-question').textContent) !== tidy(q[l]) ||
                  tidy(get('map-check-answer').textContent) !== tidy(a[l])) problems.push('copy ' + i);
              if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('width');
            });
            return {problems,n:rows.length};
          },{grade,l});
          if (result.problems.length) failures.push([width,locale,grade,...new Set(result.problems)]);
          checks += result.n;
        }
      }
    }
    await page.locator('#grade-buttons button').nth(4).click();
    await page.locator('#stage-map-markers button').first().click();
    await page.locator('#map-check-work summary').click();
    await page.locator('#map-after').click();
    assert.equal(await page.locator('#map-check-work').evaluate(el => el.open),false);
    await page.locator('#study-locale').selectOption('en');
    await page.locator('#map-check-topic').getByText('Proportion').waitFor();
    await page.locator('#map-before').click();
    assert.equal(await page.locator('#map-check-topic').innerText(),'Rationals');
  } finally {
    console.log(engine,checks,'checks',failures.length,'failures',JSON.stringify(failures.slice(0,25)));
    await browser.close();
  }
  assert.equal(failures.length,0);
})().catch(e => { console.error(e); process.exitCode=1; });
