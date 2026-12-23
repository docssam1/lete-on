'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');
const {chromium}=require('playwright');
const {startServer}=require('./fixtures/student-workspace.cjs');
require('../data/academy-engagement.js');
const programs=HIGHSELECT_ACADEMY_ENGAGEMENT.programs.filter(p=>['DP','WM','ED'].includes(p.code));
let server,browser;
test.before(async()=>{server=await startServer();browser=await chromium.launch({headless:true});});
test.after(async()=>{await browser?.close();await server?.close();});
for(const width of [320,390,1440])test(`admission and mock status stay separate on every course at ${width}`,async()=>{
  const page=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try {
    for(const program of programs){
      await page.goto(server.base+'promo/#academy='+program.code);
      assert.equal(await page.locator('.course-banner:visible').count(),program.courses.length,'all courses visible without expanding preparation');
      for(const course of program.courses){
        await page.goto(server.base+'promo/#academy='+program.code+'&course='+course.id);
        await page.locator('#admission-title').waitFor();
        assert.equal(await page.locator('#selected-course-title').textContent(),course.label);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,program.code+':'+course.id);
        for(const link of await page.locator('.admission-link').all()){
          assert.equal(new URL(await link.getAttribute('href')).hostname,'blog.naver.com');
          assert((await link.boundingBox()).height>=44);
        }
        if(['algebra-direct','calculus1-basic','common2-basic'].includes(course.id)){
          assert.equal(await page.locator('.round-card').count(),0,'guide must not open another course mock');
          assert((await page.locator('.course-admission').boundingBox()).y<(await page.locator('.course-empty').boundingBox()).y,'admission guidance comes before the unavailable-mock message');
        }
      }
    }
    if(process.env.HIGHSELECT_UI_ARTIFACT_DIR){
      await fs.mkdir(process.env.HIGHSELECT_UI_ARTIFACT_DIR,{recursive:true});
      await page.goto(server.base+'promo/#academy=WM&course=algebra-direct');
      await page.evaluate(()=>document.fonts.ready);
      await page.screenshot({path:path.join(process.env.HIGHSELECT_UI_ARTIFACT_DIR,'admission-wm-'+width+'.png'),fullPage:true});
    }
    assert.deepEqual(errors,[]);
  }finally{await page.close();}
});
test('notice filters follow course routes and can be changed on academy and home lists',async()=>{
  const page=await browser.newPage({viewport:{width:390,height:844}});
  try {
    await page.goto(server.base+'promo/#academy=DP&course=common1-basic');
    await page.locator('[data-admission-jump]').click();
    assert.equal(await page.locator('#admission-title').evaluate(e=>document.activeElement===e),true);
    assert.equal(await page.locator('.round-card').count(),5);
    await page.goto(server.base+'promo/#academy=WM&course=algebra-direct');
    assert.match(await page.locator('#notice-title').innerText(),/실력직행/);
    const titles=await page.locator('#academy-notice-board .news-content h3').allTextContents();
    assert(titles.length>0);assert(titles.every(title=>title.includes('대수')&&title.includes('실력직행')));
    await page.goto(server.base+'promo/#academy=WM');
    await page.locator('#academy-notice-board select').selectOption('high-dual');
    const dual=await page.locator('#academy-notice-board .news-content h3').allTextContents();
    assert(dual.length>0);assert(dual.every(title=>title.includes('듀얼')));
    await page.goto(server.base+'promo/');
    await page.locator('#home-notice-board [data-filter="academy"][data-value="ED"]').click();
    await page.locator('#home-notice-board select').selectOption('high-advance');
    assert((await page.locator('#home-notice-board .news-content h3').allTextContents()).every(title=>/공통수학1.*기본/.test(title)));
    await page.locator('#home-notice-board [data-filter="academy"][data-value="WM"]').click();
    assert.equal(await page.locator('#home-notice-board select').inputValue(),'');
  }finally{await page.close();}
});

test('annual schedule keeps twelve consecutive months in one table and preserves the mobile month when filtering', async () => {
  const local = await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  try {
    await local.clock.setFixedTime(new Date('2026-12-04T09:00:00Z'));
    await local.goto(server.base + 'promo/');
    const grid = local.locator('.calendar-grid');
    const monthHeaders = grid.locator('thead [data-month]');
    const jump = local.getByRole('combobox',{name:'월 바로가기'});
    const months = await monthHeaders.evaluateAll(cells=>cells.map(cell=>cell.dataset.month));
    assert.deepEqual(months, ['2026-11','2026-12','2027-01','2027-02','2027-03','2027-04',
      '2027-05','2027-06','2027-07','2027-08','2027-09','2027-10']);
    assert.equal(await jump.locator('option').count(), 12);
    assert.equal(await grid.locator('thead th').count(), 13);
    const dk = grid.locator('.calendar-academy-row').filter({hasText:'DK수학학원'});
    assert.equal(await dk.getByRole('link').getAttribute('href'), 'https://blog.naver.com/dkmath_');
    assert.equal(await local.locator('#academy-launcher [href="#academy=DK"]').count(), 0);
    assert.equal(await local.getByRole('link',{name:/카카오톡 문의/}).getAttribute('href'), 'https://open.kakao.com/me/gfield');
    assert.equal(await grid.getByText('3월 하순 시험 예상',{exact:true}).count() >= 1, true);
    assert.equal(await grid.getByText('2월 중순 시험 예상',{exact:true}).count(), 1);
    assert.equal(await grid.getByText('3~4월 개강 예상',{exact:true}).count(), 2);
    assert.equal(await grid.getByText('8월 하순 시험 예상',{exact:true}).count() >= 1, true);
    assert.equal(await local.locator('.news-upcoming .calendar-reference').count(), 0);
    const position = () => grid.evaluate(element => {
      const fixed = element.querySelector('thead th:first-child').getBoundingClientRect();
      const month = element.querySelector('[data-month="2027-06"]').getBoundingClientRect();
      return {left:element.scrollLeft, fixed:fixed.left, month:month.left, edge:fixed.right};
    });
    const before = await position();
    await jump.selectOption('2027-06');
    const after = await position();
    assert(after.left > 0);
    assert(Math.abs(after.fixed - before.fixed) <= 1);
    assert(Math.abs(after.month - after.edge) <= 2);
    assert.equal(await grid.locator('.calendar-picked-month').getAttribute('data-month'), '2027-06');
    await local.getByRole('button', {name:'초6',exact:true}).click();
    assert.equal(await jump.inputValue(), '2027-06');
    assert.equal((await position()).left, after.left);
    assert.equal(await local.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    await local.getByRole('button', {name:'다음 달부터 보기'}).click();
    assert.equal(await monthHeaders.first().getAttribute('data-month'), '2026-12');
    assert.equal(await monthHeaders.last().getAttribute('data-month'), '2027-11');
    assert.equal(await monthHeaders.count(), 12);
    assert.equal(await local.getByRole('button', {name:'다음 달부터 보기'}).isDisabled(), true);
    await local.getByRole('button', {name:'초1',exact:true}).click();
    assert.equal(await monthHeaders.count(), 12);
    assert.equal(await grid.getByRole('status').innerText(), '이 학년의 공개 일정이 없습니다.');
  } finally { await local.close(); }
});

test('Won Math December grade filter and D-day card show the reviewed applicant cohort', async () => {
  const local = await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  try {
    await local.clock.setFixedTime(new Date('2026-12-04T03:00:00Z'));
    await local.goto(server.base + 'promo/');

    const wonCard = local.locator('#home-notice-board .news-upcoming-list li')
      .filter({hasText:'원수학'}).filter({hasText:'12월 23일'});
    await wonCard.waitFor();
    assert.equal(await wonCard.locator('.news-dday').innerText(), 'D-19');
    assert.match(await wonCard.locator('.news-applicant').innerText(), /초3·초4·초5/);

    const grid = local.locator('.calendar-grid');
    const wonRow = grid.locator('tr').filter({hasText:'중2-1 기본반'});
    await local.getByRole('button',{name:'초5',exact:true}).click();
    assert.equal(await wonRow.count(), 1, '초5 filter includes the December 23 Won Math entry test');
    const decemberCell = wonRow.locator('td').nth(1); // November then December; the class header is a th
    assert.match(await decemberCell.innerText(), /12\/23/);
    assert.match(await decemberCell.locator('a').getAttribute('aria-label'), /초3·초4·초5/);

    await local.getByRole('button',{name:'초6',exact:true}).click();
    const historicalWonRow = grid.locator('tr').filter({hasText:'중2-1 기본반'});
    assert.equal(await historicalWonRow.count(), 1,
      'the course remains visible because its earlier opening records include 초6');
    assert.doesNotMatch(await historicalWonRow.locator('td').nth(1).innerText(), /12\/23/,
      '초6 filter excludes the December 23 entry test even while retaining the course row');
  } finally { await local.close(); }
});
