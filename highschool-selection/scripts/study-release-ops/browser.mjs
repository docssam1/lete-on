import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {runWithStudents} from './live-smoke.mjs';
const {chromium} = await import(pathToFileURL(process.argv[2]));

await runWithStudents(async ({origin, token, id, sample}) => {
  const browser = await chromium.launch({headless:true});
  try {
    for (const width of [320, 390]) {
      const context = await browser.newContext({viewport:{width,height:844}});
      try {
        await context.addInitScript(({session,site})=>{
          if(location.origin===site && !sessionStorage.getItem('highselectExamToken')) {
            sessionStorage.setItem('highselectExamToken',session);
          }
        },{session:token,site:origin});
        const page = await context.newPage();
        const errors=[];
        page.on('pageerror', err=>errors.push(err.name));
        const base = origin+'/highschool-selection/';
        await page.goto(base+'login.html');
        await page.locator('#library-view .study-link').click();
        await page.getByRole('heading',{name:'바로 학습',exact:true}).waitFor();
        await page.locator('.exam-card summary').click();
        const first= '[data-action="open:'+sample.id+':1"]';
        await page.locator(first).click();
        await page.getByRole('heading',{name:'문제 풀기',exact:true}).waitFor();
        await page.getByRole('button',{name:'힌트 보기',exact:true}).click();
        assert.equal(await page.locator('.revealed li').count(),1);
        await page.getByRole('button',{name:'판서 풀이 보기',exact:true}).click();
        await page.locator('.board-sheet').waitFor();
        await page.getByRole('button',{name:'같은 방법으로 풀기',exact:true}).click();
        await page.getByRole('button',{name:'조건을 바꾼 유사문제',exact:true}).click();
        await page.getByRole('heading',{name:'조건을 바꾼 유사문제',exact:true}).waitFor();
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        await page.goto(base+'login.html#result='+encodeURIComponent(id));
        await page.locator('#report-view').getByRole('link',{name:'오답 복습',exact:true}).click();
        await page.getByRole('heading',{name:'오답 복습',exact:true}).waitFor();
        await page.locator(first).waitFor();
        assert.equal(await page.locator('[data-action^="open:"]').count(),1);
        await page.locator(first).click();
        await page.getByRole('heading',{name:'원래 문제 다시 풀기',exact:true}).waitFor();
        await page.getByRole('button',{name:'판서 풀이 보기',exact:true}).click();
        await page.locator('.board-sheet').waitFor();
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        assert.deepEqual(errors,[]);
        console.log('Live student study and saved result flows verified at '+width+'px.');
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});
