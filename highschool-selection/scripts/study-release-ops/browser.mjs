import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {runWithStudents} from './live-smoke.mjs';
const {chromium} = await import(pathToFileURL(process.argv[2]));

await runWithStudents(async ({origin, token, allToken, id, sample}) => {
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
        const open = async (exam, number) => {
          await page.goto(base+'study/?visual='+number+'#exam='+exam);
          await page.locator('[data-action="open:'+exam+':'+number+'"]').click();
          await page.getByRole('heading',{name:'문제 풀기',exact:true}).waitFor();
        };
        await open('sh-selection-r01',26);
        assert.equal(await page.locator('.problem-content mtext').first().textContent(),'cm');
        await page.getByRole('button',{name:'판서 풀이 보기',exact:true}).click();
        const next=page.getByRole('button',{name:'다음 단계',exact:true});
        while(await next.isEnabled()) await next.click();
        const art=page.locator('.board-sheet .source-figure-art');
        assert.equal(await art.locator('.stroke-area').count(),2);
        await page.locator('.board-sheet').getByRole('button',{name:'그림 크게 보기'}).click();
        const dialog=page.getByRole('dialog');
        await dialog.getByRole('button',{name:'2배 확대'}).click();
        assert.equal(await dialog.locator('.source-figure-overlay text').count(),5);
        await dialog.getByRole('button',{name:'닫기'}).click();
        await page.evaluate(session=>sessionStorage.setItem('highselectExamToken',session),allToken);
        await open('dp-11-s-transfer-r03',30);
        assert.equal(await page.locator('.problem-content > p mfrac').count(),1);
        await page.getByRole('button',{name:'판서 풀이 보기',exact:true}).click();
        while(await next.isEnabled()) await next.click();
        assert.equal(await page.locator('.coordinate-plane svg .coordinate-value').count(),2);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        await open('ed-middle1-authored-r04',11);
        assert.equal(await page.locator('.problem-content .geometry-figure text').count(),4);
        assert.deepEqual(errors,[]);
        console.log('Live study, saved result, photo zoom, coordinates and restored diagrams verified at '+width+'px.');
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});
