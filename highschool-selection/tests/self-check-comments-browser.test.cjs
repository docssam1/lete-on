'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');const {chromium}=require('playwright');const {startServer,installApi}=require('./fixtures/student-workspace.cjs');let browser,server;const output=process.env.HIGHSELECT_COMMENTS_ARTIFACT_DIR;
test.before(async()=>{server=await startServer();browser=await chromium.launch({headless:true});if(output)await fs.mkdir(output,{recursive:true});});test.after(async()=>{await browser?.close();await server?.close();});
async function prepare(width){const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(e.message));const api=await installApi(p,{compact:true});await p.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copiedParentComment=text;}}}));await p.goto(server.base+'login.html?exam=ui-workspace');await p.locator('#student-name').fill('화면 검수');await p.locator('#student-code').fill('fixture-code');await p.locator('#student-login button').click();await p.waitForFunction(()=>!document.getElementById('print-paper').disabled);if(width<=800)await p.locator('#mobile-answers').click();await p.locator('[data-mode=manual]').click();await p.locator('[name="ox-1"][value="O"]').check({force:true});await p.locator('[name="ox-2"][value="X"]').check({force:true});await p.locator('#submit-responses').click();await p.locator('#confirm-save').click();await p.locator('#report-view:not([hidden])').waitFor();return {p,api,errors};}
for(const width of [1440,390,320])test('comments cite saved evidence and connect to review at '+width,async()=>{const {p,errors}=await prepare(width);try{await p.locator('.learning-comments').waitFor();assert.match(await p.locator('.diagnostic-takeaway').innerText(),/50문항 중 2문항/);assert.match(await p.locator('.diagnostic-topics').innerText(),/X 2번/);assert.doesNotMatch(await p.locator('.diagnostic-topics').innerText(),/3번/);assert.match(await p.locator('.diagnostic-takeaway').innerText(),/미확인 48문항/);await p.locator('[data-copy-comment]').click();assert.equal(await p.evaluate(()=>window.copiedParentComment),await p.locator('[data-parent-comment]').innerText());assert.match(await p.locator('.comment-copy-status').innerText(),/복사했습니다/);if(output)await p.screenshot({path:path.join(output,'comments-'+width+'.png'),fullPage:true});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);const small=await p.locator('.learning-comments button').evaluateAll(nodes=>nodes.filter(n=>{const r=n.getBoundingClientRect();return r.width<44||r.height<44;}).map(n=>n.textContent));assert.deepEqual(small,[]);await p.locator('[data-comment-filter="wrong"]').click();await p.waitForFunction(()=>document.querySelectorAll('.result-items li:not([hidden])').length===1);assert.match(await p.locator('.result-items li:visible').innerText(),/2번/);await p.reload();await p.locator('#report-view:not([hidden])').waitFor();assert.match(await p.locator('[data-parent-comment]').innerText(),/미확인 48문항/);await p.locator('[data-comment-answers]').click();await p.locator('#exam-view:not([hidden])').waitFor();await p.waitForFunction(()=>document.getElementById('view-answers').getAttribute('aria-pressed')==='true');assert.equal(await p.locator('[name="ox-1"][value="O"]').isChecked(),true);assert.deepEqual(errors,[]);}finally{await p.close();}});
test('denied clipboard access leaves the full parent note selectable',async()=>{const {p}=await prepare(390);try{await p.evaluate(()=>navigator.clipboard.writeText=async()=>{throw Error('not allowed');});await p.locator('[data-copy-comment]').click();assert.match(await p.locator('.comment-copy-status').innerText(),/문장을 선택/);assert.equal(await p.evaluate(()=>window.getSelection().toString()),await p.locator('[data-parent-comment]').innerText());}finally{await p.close();}});
test('teacher sees the same evidence-based parent note on an existing result',async()=>{const {p,api}=await prepare(390);const saved=api.attempts[0].report;const parent=await p.locator('[data-parent-comment]').innerText();await p.close();const teacher=await browser.newPage({viewport:{width:390,height:900}});try{await teacher.addInitScript(()=>sessionStorage.setItem('highselectExamStaff','synthetic-teacher-token'));await teacher.route('https://fgahqumaldheqettmvqg.supabase.co/**',route=>{const action=new URL(route.request().url()).searchParams.get('action');const body=action==='admin-list'?{exams:[saved.exam],students:[]}:action==='admin-attempts'?{attempts:[{id:'fixture-attempt',student:{name:'화면 검수'},report:saved}]}:{id:'fixture-attempt',revision:0,student:{name:'화면 검수'},responses:['O','X',...Array(48).fill('')],report:saved};return route.fulfill({contentType:'application/json',body:JSON.stringify(body)});});await teacher.goto(server.base+'login.html');await teacher.locator('[data-attempt]').click();await teacher.locator('#teacher-comments-title').waitFor();assert.equal(await teacher.locator('#teacher-review [data-parent-comment]').innerText(),parent);assert.equal(await teacher.locator('#teacher-review [data-comment-answers]').count(),0);assert.equal(await teacher.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);if(output)await teacher.screenshot({path:path.join(output,'teacher-comments-390.png')});}finally{await teacher.close();}});

for (const width of [320,390]) test('saved wrong answers and the exam library both open protected study at '+width, async () => {
 const {stagePublicIntro}=require('../scripts/stage-public-intro.cjs');
 const {selectStudy,selectStudyEntry,studyFamily}=await import('../../supabase/functions/highselect-exams/study.mjs');
 const scratch=await fs.mkdtemp(path.join(require('node:os').tmpdir(),'lete-on-study-test-'));
 const directory=path.join(scratch,'public');
 stagePublicIntro(directory);
 const staged=await startServer({directory});
 const page=await browser.newPage({viewport:{width,height:844}});
 try {
  const wrongItemRequests=[];
  const api=await installApi(page,{compact:true,study:(samples,state,query)=>{
   const exam={...samples[0],version:'ui-v1'};
   const family=number=>({
    examId:exam.id,version:exam.version,title:exam.title,approved:true,
    original:{number,unit:'복습 예시',
     prompt:number===1?String.raw`연립방정식 $\begin{cases}x+y=5\\x-y=1\end{cases}$의 해를 구하시오. y=−32/x와 $12\,\mathrm{cm^2}$를 살펴봅시다.`:'3+2의 값을 구하시오.',
     answer:number===1?'x=3, y=2':'5',
     figure:{kind:'cell_grid',columns:3,rows:2,stages:[{mark:'pair',rectangles:[[0,0,2,1]],label:'두 칸을 표시'}]},
     board:{frames:[{write:['3+2=5'],note:' 3+2=5 ',mark:['pair']}] }},
    twin:{prompt:'$\\dfrac{4^2}{2}-\\sqrt{4}$의 값을 구하시오.',answer:'6',
     figure:{kind:'geometry',alt:'색칠한 삼각형',paths:[{points:[[40,180],[160,60],[260,180]],closed:true,shaded:true},{points:[[160,60],[160,180]],mark:'height'}]},
     board:{frames:[{write:['$\\dfrac{4^2}{2}-\\sqrt{4}$=8−2=6'],note:'거듭제곱과 제곱근을 먼저 계산합니다.',mark:['height']}]}},
    transfer:{prompt:'A=[[6,0],[0,2]]입니다.\\n위쪽 대각 성분에서 아래쪽 대각 성분을 뺀 값이 n일 때 $\\binom{n}{2}=\\square$를 구하시오.',answer:'6',
     figure:{kind:'source_image',width:4,height:4,alt:'행렬 참고 그림',
      png:'iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAIAAAAmkwkpAAAAE0lEQVR4nGP8//8/AwwwwVl4OQCWbgMF7ZjH1AAAAABJRU5ErkJggg==',
      highlights:[{mark:'diagonal',points:[[0,0],[4,4]]},{mark:'diagonal',points:[[0,0],[5,5]]}]},
     board:{frames:[{write:['6−2=4','$\\binom{4}{2}=6$'],note:'같은 대각선에 놓인 성분을 비교합니다.',mark:['diagonal']}]}},
   });
   const pack={exams:[family(1),family(2)]};
   const report=query.has('attempt')?state.attempts[0].report:null;
   if(!query.has('number'))return selectStudy(pack,[exam],report);
   if(report)wrongItemRequests.push(query.get('number'));
   const selected=selectStudyEntry(pack,[exam],report,{examId:query.get('exam'),number:Number(query.get('number'))});
   return {family:selected&&studyFamily(selected.item,selected.source)};
  }});
  await page.goto(staged.base+'login.html');
  await page.locator('#student-name').fill('화면 검수');
  await page.locator('#student-code').fill('fixture-code');
  await page.locator('#student-login button').click();
  await page.locator('#exam-list .exam-study-entry').click();
  await page.getByRole('heading',{name:'손글씨 풀이',exact:true}).waitFor();
  assert.equal(new URLSearchParams(new URL(page.url()).hash.slice(1)).get('exam'),'ui-workspace');
  assert.equal(await page.locator('.question-rail-grid [aria-current]').innerText(),'1');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await page.getByRole('link',{name:'모든 학습 회차 보기',exact:true}).click();
  await page.getByText('문항 선택',{exact:true}).click();
  await page.getByRole('button',{name:'1번 · 복습 예시',exact:true}).click();
  await page.getByRole('heading',{name:'문제 풀기',exact:true}).waitFor();
  assert.equal(await page.locator('.question-rail-grid [aria-current="step"]').innerText(),'1');
  assert.equal(await page.getByRole('button',{name:'문항 2번',exact:true}).count(),1);
  await page.getByRole('heading',{name:'손글씨 풀이',exact:true}).waitFor();
  if(output)await page.screenshot({path:path.join(output,'study-navigation-'+width+'.png'),fullPage:true});
  assert.equal(await page.locator('.ink-frame').count(),1);
  assert.deepEqual(await page.getByRole('group',{name:'연립방정식'}).locator('.math-cases-rows .math-inline').allTextContents(),['x+y=5','x−y=1']);
  assert.deepEqual(await page.locator('.problem-content mfrac > *').allTextContents(),['32','x']);
  assert.deepEqual(await page.locator('.problem-content msup > *').allTextContents(),['cm','2']);
  assert.doesNotMatch(await page.locator('.problem-content').innerText(),/\\begin|\\end|\$/);
  assert.equal(api.submissions.length,0);
  assert.equal(api.requests.includes('manifest'),false);
  await page.getByRole('button',{name:'학습 목록',exact:true}).click();
  await page.getByRole('link',{name:'내 모의고사로',exact:true}).click();
  await page.locator('[data-exam="ui-workspace"]').click();
  await page.locator('#exam-view:not([hidden])').waitFor();
  await page.locator('#mobile-answers').click();
  await page.locator('[data-mode=manual]').click();
  await page.locator('[name="ox-1"][value="O"]').check({force:true});
  await page.locator('[name="ox-2"][value="X"]').check({force:true});
  await page.locator('#submit-responses').click();
  await page.locator('#confirm-save').click();
  await page.getByRole('link',{name:'오답 1개 복습',exact:true}).click();
  await page.getByText('오답 1문항 · 판서 1문항',{exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'1번 · 복습 예시',exact:true}).count(),0);
  assert.equal(await page.locator('.question-rail-grid .button').allTextContents().then(a=>a.join(',')),'2');
  await page.getByRole('heading',{name:'손글씨 풀이',exact:true}).waitFor();
  assert.equal(await page.locator('.ink-frame').count(),1);
  assert.equal(await page.locator('.cell-grid-step').count(),1);
  assert.equal(await page.locator('.ink-frame p').count(),0);
  await page.getByRole('button',{name:'같은 방법으로 풀기',exact:true}).click();
  const triangle=page.getByRole('img',{name:'색칠한 삼각형'});
  assert.equal(await triangle.locator('.geometry-line.is-shaded').count(),1);
  await page.getByRole('button',{name:'다시 볼래요',exact:true}).click();
  await page.getByText('다시 풀 목록에 담았어요.',{exact:true}).waitFor();
  await page.getByRole('button',{name:'오답 목록',exact:true}).click();
  await page.getByText('다시 풀 문제 1개',{exact:true}).waitFor();
  await page.getByRole('link',{name:'응시 결과로',exact:true}).click();
  await page.locator('#report-view:not([hidden])').waitFor();
  assert.deepEqual(await page.locator('.review-item-link').evaluateAll(links=>links.map(link=>link.getAttribute('aria-label'))),['2번 다시 풀기']);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await page.getByRole('link',{name:'2번 다시 풀기',exact:true}).click();
  await page.getByRole('heading',{name:'원래 문제 다시 풀기',exact:true}).waitFor();
  assert.deepEqual(wrongItemRequests,['2','2']);
  await page.goto(staged.base+'study/#attempt=fixture-attempt&number=1');
  await page.getByRole('heading',{name:'오답 복습',exact:true}).waitFor();
  assert.deepEqual(wrongItemRequests,['2','2']);
  await page.getByRole('link',{name:'응시 결과로',exact:true}).click();
  await page.locator('#report-view:not([hidden])').waitFor();
  await page.getByRole('link',{name:'바로 학습',exact:true}).click();
  await page.getByRole('button',{name:'학습 목록',exact:true}).click();
  await page.getByText('다시 풀 문제 1개',{exact:true}).click();
  assert.equal(new URLSearchParams(new URL(page.url()).hash.slice(1)).get('exam'),'ui-workspace');
  await page.getByRole('button',{name:'같은 방법 문제',exact:true}).click();
  await page.getByRole('heading',{name:'같은 방법으로 풀기',exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'다시 볼래요 ✓',exact:true}).getAttribute('aria-pressed'),'true');
  await page.getByRole('button',{name:'이해했어요',exact:true}).click();
  await page.getByRole('button',{name:'학습 목록',exact:true}).click();
  assert.equal(await page.locator('.study-queue').count(),0);
  await page.getByRole('button',{name:'1번 · 복습 예시',exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'2번 · 복습 예시',exact:true}).count(),1);
  await page.getByRole('button',{name:'1번 · 복습 예시',exact:true}).click();
  assert.equal(api.submissions.length,1);
  await page.evaluate(()=>{ window.print=()=>{}; });
  await page.getByRole('button',{name:'유사문제 인쇄',exact:true}).click();
  await page.locator('#study-print:not([hidden])').waitFor({state:'attached'});
  await page.emulateMedia({media:'print'});
  const columns=await page.locator('#study-print .print-question').evaluateAll(rows=>rows.map(row=>row.getBoundingClientRect().x));
  assert.ok(columns[0]<columns[1]);
  assert.equal(await page.locator('#study-print .print-question').count(),2);
  assert.equal(await page.locator('#study-print .printed-answer').count(),0);
  assert.equal(await page.locator('#study-print .geometry-line.is-trace').count(),0);
  assert.equal(await page.locator('#study-print .source-figure img').count(),1);
  assert.equal(await page.locator('#study-print .source-figure-overlay').count(),0);
  assert.equal(await page.locator('#app').isVisible(),false);
  assert.deepEqual(await page.locator('#study-print mfrac > *').allTextContents(),['42','2']);
  assert.equal(await page.locator('#study-print mfrac msup > :last-child').textContent(),'2');
  assert.equal(await page.locator('#study-print msqrt').textContent(),'4');
  assert.deepEqual(await page.locator('#study-print .math-matrix .math-inline').allTextContents(),['6','0','0','2']);
  assert.deepEqual(await page.locator('#study-print .printed-prompt msub > :last-child').allTextContents(),['n','2']);
  assert.match(await page.locator('#study-print .printed-prompt').nth(1).innerText(),/□/);
  assert.doesNotMatch(await page.locator('#study-print .printed-prompt').nth(1).innerText(),/\\n|\[\[/);
  assert.doesNotMatch(await page.locator('#study-print').innerText(),/\$|dfrac|sqrt|binom/);
  await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({media:'screen'});
  await page.getByRole('button',{name:'정답·풀이 인쇄',exact:true}).click();
  await page.emulateMedia({media:'print'});
  assert.equal(await page.locator('#study-print .printed-answer').count(),2);
  assert.equal(await page.locator('#study-print .geometry-line.is-trace').count(),1);
  assert.equal(await page.locator('#study-print .source-figure-overlay path').count(),1);
  assert.equal(await page.locator('#study-print .printed-steps p').count(),2);
  assert.match(await page.locator('#study-print').innerText(),/6−2=4/);
  await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({media:'screen'});
  await page.locator('[data-action="practice-mode"][data-mode="both"]').click();
  await page.locator('[data-action="print-key"]').click();
  assert.deepEqual(await page.locator('#study-print .answer-key b').allTextContents(),
    ['01 · 원문 1번','02 · 원문 1번 · 유사문제 1','03 · 원문 1번 · 유사문제 2']);
  await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  await page.goto(staged.base+'login.html#library');
  await page.locator('#past-results .exam-study-entry').click();
  await page.getByRole('heading',{name:'원래 문제 다시 풀기',exact:true}).waitFor();
  assert.deepEqual(await page.locator('.question-rail-grid .button').allTextContents(),['2']);
  assert.equal(await page.getByRole('button',{name:'1번 · 복습 예시',exact:true}).count(),0);
  await page.goto(staged.base+'study/#exam=unavailable');
  await page.getByText('이 회차에서 열 수 있는 학습 자료가 아직 없습니다.',{exact:true}).waitFor();
  assert.equal(await page.locator('.exam-row').count(),0);
  await page.getByRole('link',{name:'모든 학습 회차 보기',exact:true}).click();
  await page.getByText('문항 선택',{exact:true}).waitFor();
 } finally {
  await page.close();
  await staged.close();
  await fs.rm(scratch,{recursive:true,force:true});
 }
});

test('the approved library opens by academy and course, then prints, checks, saves and opens the diagnostic', async () => {
 const page=await browser.newPage({viewport:{width:390,height:844}});
 try {
  const api=await installApi(page);
  await page.addInitScript(()=>{window.print=()=>{window.printClicks=(window.printClicks||0)+1;};});
  await page.goto(server.base+'login.html');
  await page.locator('#student-name').fill('화면 검수');
  await page.locator('#student-code').fill('fixture-code');
  await page.locator('#student-login button').click();
  const library=page.locator('#exam-list');
  const dolpa=library.locator('[data-academy="DP"]');
  const hwangso=library.locator('[data-academy="SH"]');
  await dolpa.locator('summary').waitFor();
  assert.equal(await hwangso.locator('summary').isVisible(),true);
  assert.equal(await dolpa.locator('[data-exam]').first().isVisible(),false);
  await dolpa.locator('summary').click();
  await dolpa.getByRole('heading',{name:'공통수학1 기본 · 중등관',exact:true}).waitFor();
  assert.equal(await hwangso.locator('[data-exam]').first().isVisible(),false);
  await dolpa.locator('[data-exam="dp-common1-r02"]').click();
  await page.locator('#print-paper:enabled').waitFor();
  await page.locator('#print-paper').click();
  assert.equal(await page.evaluate(()=>window.printClicks),1);
  await page.locator('#view-answers').click();
  await page.waitForFunction(()=>document.querySelector('#view-answers').getAttribute('aria-pressed')==='true');
  assert.match(await page.locator('#print-paper').textContent(),/정답·풀이/);
  await page.locator('#flow-marks').click();
  await page.locator('[data-mode=manual]').click();
  await page.getByRole('radio',{name:'1번 O',exact:true}).check({force:true});
  await page.getByRole('radio',{name:'2번 X',exact:true}).check({force:true});
  await page.locator('#submit-responses').click();
  await page.locator('#confirm-save').click();
  await page.getByRole('heading',{name:'이번 회차 진단과 복습 순서'}).waitFor();
  assert.deepEqual(api.submissions[0].responses.slice(0,3),['O','X','']);
  await page.locator('#report-print').click();
  assert.equal(await page.evaluate(()=>window.printClicks),2);
  await page.locator('#report-library').click();
  await page.locator('#past-results [data-academy="DP"] [data-result]').click();
  await page.getByRole('heading',{name:'난이도별 결과',exact:true}).waitFor();
  assert.match(await page.locator('.diagnostic-takeaway').innerText(),/O 1개, X 1개/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 } finally { await page.close(); }
});
