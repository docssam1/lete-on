const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');const {chromium}=require('playwright');
let server,browser,base;test.before(async()=>{const root=path.resolve(__dirname,'..');server=http.createServer((req,res)=>{const p=new URL(req.url,'http://localhost').pathname;const file=path.resolve(root,'.'+p);if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'})[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);});await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;browser=await chromium.launch({headless:true,executablePath:process.env.GFIELD_CHROME_EXECUTABLE});});test.after(async()=>{await browser.close();await new Promise(r=>server.close(r));});
test('available course units open their real workbook and preserve explicit study completion',async()=>{
 const page=await browser.newPage({viewport:{width:390,height:844}});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'/us-math.html',{waitUntil:'networkidle'});
 assert.equal(await page.locator('[data-course]').count(),5);assert.equal(await page.locator('select').count(),0);assert.equal(await page.locator('.us-unit').count(),4);assert.equal(await page.locator('a[data-course-diagnostic]').count(),3);assert.equal(await page.locator('[data-course-lecture]').isDisabled(),true);
 const unit=page.locator('.us-unit').first(),unitId=await unit.getAttribute('data-unit');await unit.locator('a').click();assert.equal(new URL(page.url()).pathname,'/prealgebra-workbook.html');assert.equal(new URL(page.url()).searchParams.get('unit'),unitId);await page.goBack({waitUntil:'networkidle'});
 assert.equal(await page.locator('.us-unit').first().getAttribute('data-study-state'),'started');await page.locator('.us-unit').first().getByRole('button').click();assert.equal(await page.locator('.us-unit').first().getAttribute('data-study-state'),'complete');const colour=await page.locator('.us-unit').first().evaluate(e=>getComputedStyle(e).backgroundColor);await page.reload({waitUntil:'networkidle'});assert.equal(await page.locator('.us-unit').first().getAttribute('data-study-state'),'complete');assert.equal(await page.locator('.us-unit').first().evaluate(e=>getComputedStyle(e).backgroundColor),colour);
 await page.locator('[data-course="algebra-2"]').click();assert.equal(await page.locator('[data-course-diagnostic]').getAttribute('href'),base+'/us-math-check.html?course=algebra-2&locale=ko');assert.equal(await page.locator('.us-unit').count(),5);assert.deepEqual(errors,[]);await page.close();
});
test('course buttons, ready/pending actions and progress remain readable in all three languages and screen sizes',async()=>{
 const page=await browser.newPage();for(const locale of ['ko','en','zh-Hans']){await page.goto(base+'/us-math.html?locale='+locale+'&course=algebra-2',{waitUntil:'networkidle'});if(locale!=='ko')assert.doesNotMatch(await page.locator('main').innerText(),/[가-힣]/);for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}}
 await page.close();
});

test('the US curriculum preserves the selected language in the workbook and the unit diagnostic', async () => {
 const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
 await page.goto(base + '/us-math.html?locale=zh-Hans&course=pre-algebra');
 await page.locator('[data-course-diagnostic]').last().click();
 await page.waitForURL(/grade7-rp-a-mock-exam/);
 assert.equal(await page.locator('html').getAttribute('lang'), 'zh-Hans');
 await page.goBack();
 await page.locator('.us-unit a').first().click();
 await page.waitForURL(/prealgebra-workbook/);
 assert.equal(await page.locator('html').getAttribute('lang'), 'zh-Hans');
 await page.close();
});

test('all course check questions point to a lesson in their own published workbook unit', () => {
 const banks = require('../assessment/us-course-check-items.js');
 let count = 0;
 for (const [id, units] of Object.entries(banks)) {
  const fileId = id === 'pre-algebra' ? 'prealgebra' : id;
  const course = require('../curriculum/' + fileId + '-course.js');
  assert.deepEqual(Object.keys(units), course.units.map(unit => unit.id), id);
  for (const [unitId, questions] of Object.entries(units)) {
   const unit = course.units.find(entry => entry.id === unitId);
   assert.ok(unit, id + ' ' + unitId);
   for (const question of questions) {
    assert.ok(Number.isInteger(question.lesson) && unit.lessons[question.lesson - 1], id + ' ' + question.prompt[1]);
    count++;
   }
  }
 }
 assert.equal(count, 101);
});

test('all five courses diagnose every workbook unit and link review to the same lesson and language', async () => {
 const banks = require('../assessment/us-course-check-items.js');
 const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
 const errors = [];
 page.on('pageerror', error => errors.push(error.message));
 for (const [course, units] of Object.entries(banks)) {
  for (const locale of ['ko', 'en', 'zh-Hans']) {
   await page.goto(base + '/us-math.html?course=' + course + '&locale=' + locale);
   await page.locator('a[data-course-diagnostic]').first().click();
   await page.waitForURL(/us-math-check/);
   assert.equal(await page.locator('html').getAttribute('lang'), locale);
   assert.equal(await page.locator('#check-review article').count(), 0);
   await page.locator('#check-start').click();
   const questions = page.locator('#check-questions .mock-question');
   const questionCount = { 'pre-algebra': 16, 'algebra-1': 15, 'algebra-2': 40, geometry: 15, precalculus: 15 }[course];
   const checkUnits = Object.values(units);
   assert.equal(await questions.count(), questionCount);
   assert.equal(await page.locator('#check-submit').isDisabled(), true);
   const [firstUnit, entries] = Object.entries(units)[0];
   const jumpButtons = page.locator('#check-units button');
   assert.equal(await jumpButtons.count(), checkUnits.length);
   await jumpButtons.last().click();
   const lastUnitFirst = questionCount - checkUnits.at(-1).length + 1;
   assert.equal(await page.locator(':focus').getAttribute('id'), 'check-question-' + lastUnitFirst);
   await questions.nth(0).locator('button').nth(entries[0].answer).click();
   await questions.nth(1).locator('button').nth((entries[1].answer + 1) % 4).click();
   const alternateLocale = locale === 'en' ? 'ko' : 'en';
   await page.locator('[data-locale="' + alternateLocale + '"]').click();
   assert.equal(await questions.nth(0).locator('button').nth(entries[0].answer).getAttribute('aria-pressed'), 'true');
   await page.locator('[data-locale="' + locale + '"]').click();
   await page.locator('#check-submit').click();
   assert.equal(await page.locator('#check-summary .mock-score strong').innerText(), `1 / ${questionCount}`);
   assert.equal(await page.locator('#check-summary article').count(), checkUnits.length);
   assert.equal(await page.locator('#check-review article[data-correct="true"]').count(), 1);
   assert.equal(await page.locator('#check-review article[data-correct="false"]').count(), 1);
   assert.equal(await page.locator('#check-review article[data-correct="blank"]').count(), questionCount - 2);
   if (locale !== 'ko') assert.doesNotMatch(await page.locator('main').innerText(), /[가-힣]/);
   for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
   }
   const reviewLink = page.locator('#check-summary article[data-unit="' + firstUnit + '"] a');
   const href = new URL(await reviewLink.getAttribute('href'));
   assert.equal(href.searchParams.get('unit'), firstUnit);
   assert.equal(href.searchParams.get('locale'), locale);
   assert.equal(href.hash, '');
   assert.match(href.searchParams.get('checkAttempt'), /^[a-f0-9-]{8,40}$/);
   const question = page.locator('#check-review article[data-correct="false"]');
   const lessonLink = question.locator('a');
   const expectedLessonId = 'lesson-' + firstUnit + '-' + entries[1].lesson;
   assert.equal(new URL(await lessonLink.getAttribute('href')).hash, '#' + expectedLessonId);
   await lessonLink.click();
   await page.waitForURL(/workbook\.html/);
   assert.equal(await page.locator('html').getAttribute('lang'), locale);
   assert.equal(new URL(page.url()).searchParams.get('unit'), firstUnit);
   assert.equal(await page.locator('#edition-select').inputValue(), 'student');
   const lesson = page.locator('#' + expectedLessonId);
   const back = lesson.locator('a.workbook-check-return');
   await page.waitForFunction(id => document.activeElement.closest('.lesson-page')?.id === id, expectedLessonId);
   assert.equal(await page.locator('#' + expectedLessonId + ' + .practice-page').count(), 1);
   if (locale !== 'ko') assert.doesNotMatch(await lesson.locator('.lesson-title').innerText(), /[가-힣]/);
   await page.emulateMedia({ media: 'print' });
   assert.equal(await back.isVisible(), false);
   await page.emulateMedia({ media: 'screen' });
   await page.locator('[data-locale="' + alternateLocale + '"]').click();
   assert.equal(new URL(await back.getAttribute('href')).searchParams.get('locale'), alternateLocale);
   await back.click();
   await page.waitForURL(/us-math-check/);
   assert.equal(await page.locator('html').getAttribute('lang'), alternateLocale);
   assert.equal(await page.locator('#check-summary .mock-score strong').innerText(), `1 / ${questionCount}`);
   assert.equal(await page.locator(':focus').getAttribute('id'), 'check-result-2');
   await page.reload();
   assert.equal(await page.locator('#check-review article[data-correct="false"]').count(), 1);
   await page.locator('#check-retry').click();
   const expiredUrl = new URL(base + '/us-math-check.html');
   expiredUrl.search = new URLSearchParams({course,locale,attempt:href.searchParams.get('checkAttempt')});
   await page.goto(expiredUrl.href);
   assert.equal(await page.locator('#check-start').isVisible(), true);
  }
 }
 assert.deepEqual(errors, []);
 await page.close();
});
