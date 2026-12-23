const {before,after,test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {chromium} = require('playwright');
const pdfFixture = require('./paper-edition-pdf-fixture.cjs');

let web, browser, origin;
const root = path.resolve(__dirname, '..');
const desk = '/prototypes/study-desk.html';
before(async () => {
  web = http.createServer((req,res) => {
    const file = path.resolve(root,'.' + new URL(req.url,'http://localhost').pathname);
    const type = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.wasm':'application/wasm','.svg':'image/svg+xml'};
    if (!file.startsWith(root + path.sep) || !fs.statSync(file,{throwIfNoEntry:false})?.isFile()) return res.writeHead(404).end();
    res.setHeader('content-type', type[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  });
  await new Promise(resolve=>web.listen(0,'127.0.0.1',resolve));
  origin = 'http://127.0.0.1:' + web.address().port;
  browser = await chromium.launch({headless:true,executablePath:process.env.GFIELD_CHROME_EXECUTABLE});
});
after(async () => {
  if (browser) await browser.close();
  if (web) { web.closeAllConnections(); await new Promise(resolve=>web.close(resolve)); }
});

async function pageFor(t,query,viewport={width:1440,height:960},missingDiagramPath) {
  const context = await browser.newContext({viewport,reducedMotion:'reduce'}), page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(5000);
  // Exercise the real reader and local content without relying on an external contest host.
  await page.route('**/*', r => {
    const url=new URL(r.request().url());
    if (url.origin===origin && url.pathname===missingDiagramPath) return r.fulfill({contentType:'text/javascript',body:''});
    if (url.origin===origin || !/^https?:$/.test(url.protocol)) return r.continue();
    if (url.pathname.includes('/images/past-contests/pdf/')) return r.fulfill({contentType:'application/pdf',headers:{'access-control-allow-origin':'*'},body:pdfFixture(url.pathname.includes('aime')?15:25)});
    return r.abort();
  });
  t.after(async()=>{await context.close();assert.deepEqual(errors,[]);});
  await page.goto(origin + desk + '?' + new URLSearchParams(query));
  return page;
}
const languageButton = (scope, locale) => scope.locator('button[data-locale="'+locale+'"]');
const board = page=>page.locator('#study-board-window');
const action = (scope,key) => scope.locator('[data-sb="'+key+'"]');
async function assertURL(page,expected) {
  await page.waitForFunction(entries=>entries.every(([k,v])=>new URL(location.href).searchParams.get(k)===v),Object.entries(expected));
  assert.equal(new URL(page.url()).pathname,desk);
}

test('review requests only the chosen form, keeps its practice cached, and loads its drawing on open', async t => {
  const page=await pageFor(t,{program:'aime',year:'2022',form:'II',locale:'en'});
  const host=page.locator('#desk-board-box');
  const practice=host.locator('[data-action=practice]');
  const resources=()=>page.evaluate(()=>performance.getEntriesByType('resource').map(r=>new URL(r.name).pathname.split('/').at(-1)));
  await page.waitForFunction(()=>window.GFIELDAMCItemPractice?.forPaper('aime',2022,'II'));
  const pairFiles=files=>files.filter(f=>f.endsWith('-item-practice.js'));
  const sceneFiles=files=>files.filter(f=>/^motion-aime-/.test(f));
  assert.deepEqual(pairFiles(await resources()),['aime-2022-ii-item-practice.js']);
  assert.deepEqual(sceneFiles(await resources()),[]);
  await page.locator('#desk-picker-trigger').click();
  await page.locator('[data-choices=form]').getByRole('button',{name:'I',exact:true}).click();
  await page.waitForFunction(()=>window.GFIELDAMCItemPractice?.forPaper('aime',2022,'I'));
  assert.deepEqual(pairFiles(await resources()).sort(),['aime-2022-i-item-practice.js','aime-2022-ii-item-practice.js']);
  assert.deepEqual(sceneFiles(await resources()),[]);
  await page.locator('[data-choices=form]').getByRole('button',{name:'II',exact:true}).click();
  await host.locator('[data-q="15"]').click();
  const dlg=board(page);
  await dlg.locator('[data-sb=animationOriginal],[data-sb=openAnimation]').first().waitFor();
  assert.deepEqual(sceneFiles(await resources()),['motion-aime-2022-ii.js']);
  assert.deepEqual(pairFiles(await resources()).sort(),['aime-2022-i-item-practice.js','aime-2022-ii-item-practice.js']);
  await action(dlg,'close').click();
  await practice.click();
  await dlg.locator('.sb-twin-figure svg').waitFor();
  await action(dlg,'close').click();
  await page.locator('[data-choices=contest]').getByRole('button',{name:'AMC 10',exact:true}).click();
  await page.locator('[data-choices=year]').getByRole('button',{name:'2026',exact:true}).click();
  await page.waitForFunction(()=>window.GFIELDAMCItemPractice?.forPaper('amc10',2026,'A'));
  assert.equal(await page.evaluate(()=>window.GFIELDStudyPaperIndex.practice({program:'aime',year:2022,form:'II'},15).practiceVersion),'cyclic-trapezoid-v2');
});

test('a slow practice file cannot reopen a form the student has left', async t => {
  const page=await pageFor(t,{program:'aime',year:'2022',form:'I',locale:'en'});
  let release;
  const blocked=new Promise(resolve=>{release=resolve;});
  let requested;
  const started=new Promise(resolve=>{requested=resolve;});
  await page.route('**/aime-2022-ii-item-practice.js?*',async route=>{
    requested();
    await blocked;
    await route.continue();
  });
  const host=page.locator('#desk-board-box');
  await page.locator('#desk-picker-trigger').click();
  const forms=page.locator('[data-choices=form]');
  await forms.getByRole('button',{name:'II',exact:true}).click();
  await started;
  try{
    await host.locator('[data-q="15"]').click();
    await forms.getByRole('button',{name:'I',exact:true}).click();
  }finally{release();}
  await page.waitForFunction(()=>window.GFIELDAMCItemPractice?.forPaper('aime',2022,'II'));
  assert.equal(await board(page).isVisible(),false);
  await host.locator('[data-q="1"]').click();
  await board(page).locator('.sb-nav-title').waitFor();
  assert.equal(await board(page).locator('.sb-nav-title').textContent(),'2022 AIME I');
});

test('the study desk opens and grades the same item-specific practice as the exam reader', async t => {
  const scenarios = [
    ['amc10', '2019', 'B', '1', 'en', 'amc10-2019-b-item-practice.js'],
    ['amc10', '2019', 'A', '12', 'en', 'amc10-2019-a-item-practice.js'],
    ['amc10', '2020', 'B', '16', 'zh-Hans', 'amc10-2020-b-item-practice.js'],
    ['amc10', '2021', 'C', '19', 'en', 'amc10-2021-c-item-practice.js'],
    ['amc10', '2021', 'D', '25', 'zh-Hans', 'amc10-2021-d-item-practice.js'],
    ['amc12', '2022', 'B', '8', 'zh-Hans', 'amc12-2022-b-item-practice.js'],
    ['amc12', '2019', 'A', '4', 'ko', 'amc12-2019-a-item-practice.js'],
    ['amc12', '2019', 'B', '10', 'zh-Hans', 'amc12-2019-b-item-practice.js'],
    ['amc12', '2020', 'A', '6', 'en', 'amc12-2020-a-item-practice.js'],
    ['amc12', '2020', 'B', '14', 'zh-Hans', 'amc12-2020-b-item-practice.js'],
    ['amc12', '2021', 'A', '25', 'zh-Hans', 'amc12-2021-a-item-practice.js'],
    ['amc12', '2021', 'B', '22', 'ko', 'amc12-2021-b-item-practice.js'],
    ['amc12', '2021', 'C', '25', 'en', 'amc12-2021-c-item-practice.js'],
    ['amc12', '2021', 'D', '25', 'zh-Hans', 'amc12-2021-d-item-practice.js'],
    ['aime', '2024', 'II', '13', 'ko', 'aime-2024-ii-item-practice.js']
  ];
  for (const [program, year, form, number, locale, file] of scenarios) {
    const expected = require('../competition/' + file).forPaper(program, +year, form)[number];
    const query = {program, year, form, number, locale, board:'review', explain:'1', practice:'1'};
    const page = await pageFor(t, query);
    const dlg = board(page);
    await dlg.locator('.sb-twin-prompt').waitFor();
    const result = await page.evaluate(({program, year, form, number}) => {
      return window.GFIELDStudyPaperIndex.practice({program, year, form}, number);
    }, query);
    assert.equal(result.direct, true);
    assert.deepEqual(result.version[locale], expected.version[locale]);
    const practice = dlg.locator('[data-for="practice"]');
    await practice.locator('input').fill(expected.answer);
    await practice.locator('button[type="submit"]').click();
    await practice.locator('[data-status="right"]').waitFor();
  }
});

test('2023 AMC 8 question 7 to corrections, rectangle intersection practice and back; memo and mastery are paper-specific',async t=>{
  const page=await pageFor(t,{program:'amc8',year:'2023',locale:'ko',view:'guide'});
  const dlg=board(page), list=page.locator('#desk-board-box');
  assert.equal(await list.locator('[data-q]').count(),25);
  assert.match(await list.locator('h2').innerText(),/2023 AMC 8/);
  await list.locator('[data-q="7"]').click();
  await assertURL(page,{board:'review',number:'7',year:'2023',program:'amc8',notebook:null});
  assert.equal(await dlg.isVisible(),true);
  assert.equal(await action(dlg,'pick').count(),25);
  assert.equal(await dlg.locator('[data-sb="pick"][aria-current="true"]').getAttribute('data-number'),'7');
  // The real diagram and the paired practice must refer to the same geometry problem.
  await action(dlg,'walk').click();
  assert.equal(await dlg.locator('.sb-visual svg').count(),1);
  await dlg.locator('[data-sb="pick"][data-number="8"]').click();
  assert.equal(await action(dlg,'walk').count(),0);
  await dlg.locator('[data-sb="pick"][data-number="7"]').click();
  await action(dlg,'add').click();
  await dlg.locator('.sb-flags [data-sb="notebook"]').click();
  await assertURL(page,{number:'7',notebook:'1'});
  const entry=dlg.locator('[data-note-number="7"]');
  await entry.locator('textarea').fill('직선이 직사각형의 꼭짓점을 스칠 때 두 변에서 중복으로 세지 않는다.');
  await entry.locator('[role="status"]').getByText('이 기기에 저장됐어요.').waitFor();
  // Revisit the original from the notebook, then return to the correct notebook row.
  await action(entry,'again').click();
  assert.equal(await dlg.locator('.sb-printed-no').textContent(),'7번');
  await dlg.locator('.sb-flags [data-sb="notebook"]').click();
  await action(entry,'twinNote').click();
  // Original 2023 Q7 asks where two lines meet an axis-aligned rectangle.
  // A digit-reversal exercise would not match this item.
  assert.match(await dlg.locator('.sb-twin-prompt').innerText(),/직사각형/);
  assert.match(await dlg.locator('.sb-twin-prompt').innerText(),/직선/);
  assert.equal(await dlg.locator('.sb-practice h2').innerText(),'유사문제');
  const practice=dlg.locator('[data-for="practice"]');
  await practice.locator('input').fill('4');
  await practice.locator('button[type="submit"]').click();
  await practice.locator('[data-status="wrong"]').waitFor();
  await action(dlg,'practiceWork').click();
  assert.match(await dlg.locator('.sb-twin-note').innerText(),/12, 2/);
  // The first line touches (8,5); the other intersects (8,4) and (12,2).
  await practice.locator('input').fill('3');
  await practice.locator('button[type="submit"]').click();
  await practice.locator('[data-status="right"]').waitFor();
  await action(dlg.locator('.sb-nav'),'notebook').click();
  await entry.locator('.sb-solved').waitFor();
  await page.reload();
  await entry.locator('.sb-solved').waitFor();
  assert.match(await entry.locator('textarea').inputValue(),/꼭짓점/);
  await assertURL(page,{board:'review',number:'7',notebook:'1',year:'2023'});
  await page.goBack();
  await dlg.waitFor({state:'hidden'});
  await assertURL(page,{board:null,number:null,notebook:null,year:'2023'});
  assert.match(await list.locator('[data-action="notebook"]').innerText(),/1/);
  assert.equal(await list.locator('[data-q="7"]').evaluate(node=>node.classList.contains('desk-q-saved')),true);
  await page.goForward();
  await entry.locator('.sb-solved').waitFor();
  await action(dlg,'close').click();
  await dlg.waitFor({state:'hidden'});
  await page.locator('#desk-picker-trigger').click();
  await page.locator('[data-choices="year"]').getByRole('button',{name:'2024',exact:true}).click();
  await assertURL(page,{board:null,year:'2024'});
  await list.locator('[data-action="notebook"]').click();
  assert.equal(await dlg.locator('[data-note-number]').count(),0);
  assert.match(await dlg.locator('.sb-note-page').innerText(),/담은 문항이 없어요/);
  await action(dlg,'close').click();
  await dlg.waitFor({state:'hidden'});
  await list.locator('[data-q="7"]').click();
  await action(dlg,'add').click();
  await dlg.locator('.sb-flags [data-sb="notebook"]').click();
  assert.equal(await entry.locator('textarea').inputValue(),'');
  assert.equal(await entry.locator('.sb-solved').count(),0);
});

test('a numbered direct link opens a selected real paper; dismissing a pasted link stays on the desk',async t=>{
  const page=await pageFor(t,{program:'aime',year:'2024',form:'II',locale:'en',number:'13',board:'review'});
  const dlg=board(page);
  assert.equal(await dlg.locator('.sb-printed-no').innerText(),'Question 13');
  assert.equal(await action(dlg,'pick').count(),15);
  assert.match(await dlg.locator('.sb-paper-name').innerText(),/2024 AIME II/);
  const details=dlg.locator('.sb-local-steps details');
  await details.locator('summary').click();
  assert.ok((await details.locator('li').allTextContents()).some(line=>/[a-zA-Z]/.test(line)));
  await page.keyboard.press('Escape');
  await dlg.waitFor({state:'hidden'});
  await assertURL(page,{program:'aime',year:'2024',form:'II',locale:'en',number:null,board:null});
});

test('a question link opens its note in view and practice returns to the same note',async t=>{
  const paper={program:'amc8',year:'2023',form:''};
  const page=await pageFor(t,{...paper,locale:'ko'},{width:844,height:390});
  await page.evaluate(p=>{
    const notes=window.GFIELDStudyNotebook;
    for(let number=1;number<=25;number++)notes.add(p,number);
    notes.write(p,24,'24번 메모');
  },paper);
  await page.goto(origin+desk+'?'+new URLSearchParams({...paper,locale:'ko',board:'review',number:'24',notebook:'1'}));
  const dlg=board(page),target=dlg.locator('[data-note-number="24"]'),heading=target.locator('h3');
  async function assertNote(label){
    assert.equal(await dlg.locator('[data-note-number][aria-current="true"]').getAttribute('data-note-number'),'24');
    assert.equal(await heading.innerText(),label);
    assert.equal(await heading.evaluate(node=>{
      const sheet=node.closest('.sb-sheet');
      const title=node.getBoundingClientRect(),bounds=sheet.getBoundingClientRect();
      return node===document.activeElement&&title.top>=bounds.top&&title.bottom<=bounds.bottom;
    }),true);
    assert.equal(await target.locator('textarea').inputValue(),'24번 메모');
  }
  await assertNote('24번');
  await action(target,'again').click();
  assert.equal(await dlg.locator('.sb-printed-no').innerText(),'24번');
  await dlg.locator('.sb-foot').getByRole('button',{name:'오답노트로',exact:true}).click();
  await assertNote('24번');
  await action(target,'twinNote').click();
  await dlg.locator('.sb-twin-prompt').waitFor();
  await languageButton(dlg,'zh-Hans').click();
  const returnToNote=dlg.locator('.sb-foot').getByRole('button',{name:'返回错题本',exact:true});
  assert.equal(await dlg.locator('.sb-foot [data-sb="notebook"]').count(),1);
  await returnToNote.click();
  await assertNote('第24题');
});

test('standalone AIME handwriting follows localized working and stays with the question through practice',async t=>{
  const query={program:'aime',year:'2019',form:'I',number:'15',locale:'en',board:'review',explain:'1'};
  // Exercise the text board when the question-specific artwork is unavailable.
  const page=await pageFor(t,query,{width:844,height:390},'/prototypes/motion-aime-2019-i.js'),dlg=board(page);
  const figure=dlg.locator('[data-board-kind=authored-equations]');
  const ink=figure.locator('[data-authored-step]');
  const selected=dlg.locator('.sb-diagram-steps [aria-current=step]');
  const expected=locale=>page.evaluate(({query,locale})=>window.GFIELDStudyPaperIndex.item(query,Number(query.number),locale),{query,locale});
  async function sameStep(locale,step){
    const actual=await expected(locale);
    await figure.locator('[data-ink-step="'+step+'"]').waitFor({state:'attached'});
    assert.equal(await ink.textContent(),actual.steps[step-1]);
    assert.equal(await selected.evaluate(el=>Array.from(el.parentElement.children).indexOf(el)+1),step);
  }
  await sameStep('en',1);
  const drawing=await figure.locator('.sb-visual svg').boundingBox();
  const nextStep=await action(dlg,'workedNext').boundingBox();
  const footer=await dlg.locator('.sb-foot').boundingBox();
  assert.ok(drawing.y+drawing.height<=footer.y,'drawing fits above the footer');
  assert.ok(nextStep.y+nextStep.height<=footer.y,'next step fits above the footer');
  await action(figure,'boardNext').click();
  assert.equal(await figure.locator('[data-ink-step="1"]').getAttribute('data-ink-page'),'1');
  const pageControl=(await action(figure,'boardNext').isDisabled())?'boardBack':'boardNext';
  assert.equal(await action(figure,pageControl).evaluate(el=>el===document.activeElement),true);
  const original=dlg.locator('.sb-original-fold');
  await original.locator('summary').click();
  await original.locator('.sb-original-link').waitFor();
  assert.match(await original.locator('.sb-original-link').getAttribute('href'),/aime.*2019I/);
  await original.locator('summary').click();
  await action(dlg,'workedNext').click();
  await sameStep('en',2);
  assert.equal(await figure.locator('[data-ink-step="2"]').getAttribute('data-ink-page'),'0');
  await languageButton(dlg,'ko').click();
  await sameStep('ko',2);
  await figure.locator('[data-sb=twin]').click();
  await dlg.locator('.sb-twin-prompt').waitFor();
  await languageButton(dlg,'zh-Hans').click();
  await action(dlg,'original').click();
  await sameStep('zh-Hans',2);
  assert.equal(await dlg.evaluate(el=>el.scrollWidth<=el.clientWidth),true);
});

test('a 390px diagram updates with the student’s steps and language without horizontal overflow',async t=>{
  const page=await pageFor(t,{program:'amc8',year:'2026',locale:'ko'},{width:390,height:844});
  const dlg=board(page);
  await page.locator('#desk-board-box [data-q="6"]').click();
  await action(dlg,'walk').click();
  const picture=dlg.locator('.sb-visual svg'), phase=dlg.locator('.sb-phase');
  assert.equal(await picture.count(),1); assert.match(await phase.innerText(),/1단계$/);
  const first=await picture.innerHTML();
  await action(dlg,'nextStep').click();
  assert.notEqual(await picture.innerHTML(),first);
  await languageButton(dlg, 'en').click();
  await assertURL(page,{locale:'en',year:'2026',number:'6'});
  assert.match(await phase.innerText(),/^Step 2 /);
  assert.equal(await languageButton(dlg,'en').getAttribute('aria-pressed'),'true');
  await languageButton(dlg, 'zh-Hans').click();
  assert.match(await phase.innerText(),/^第2步/);
  assert.equal(await dlg.getAttribute('lang'),'zh-Hans');
  const rect=await picture.boundingBox();
  assert.ok(rect && rect.width>100 && rect.x>=0 && rect.x+rect.width<=391,JSON.stringify(rect));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await action(dlg,'backStep').click();
  assert.match(await phase.innerText(),/^第1步/);
  await action(dlg,'mobileList').click();
  await dlg.locator('[data-sb="pick"][data-number="22"]').click();
  await assertURL(page,{locale:'zh-Hans',year:'2026',number:'22'});
  assert.equal(await dlg.locator('.sb-printed-no').textContent(),'第22题');
});

test('2023 paired practice shows its own diagram for square areas, grid arrows and horizontal triangle cuts', async t=>{
  const page=await pageFor(t,{program:'amc8',year:'2023',locale:'en'});
  const dlg=board(page);
  for(const [n,condition,result] of [[19,'3k','4/9'],[23,'Four possible directions','1/128'],[24,'10 cm','14.5']]){
    await page.locator('#desk-board-box [data-q="'+n+'"]').click();
    await action(dlg,'twin').click();
    const svg=dlg.locator('.sb-twin-figure svg[role="img"]');
    assert.ok((await svg.getAttribute('aria-label')).length>20);
    assert.match(await svg.textContent(),new RegExp(condition));
    const initial=await svg.innerHTML();
    assert.equal((await svg.textContent()).includes(result),false);
    const f=dlg.locator('[data-for="practice"]');
    await f.locator('input').fill(result);
    await f.locator('button[type="submit"]').click();
    await f.locator('[data-status="right"]').waitFor();
    await action(dlg,'practiceWork').click();
    assert.notEqual(await svg.innerHTML(),initial);
    const bbox=await svg.boundingBox();
    assert.ok(bbox.width>100 && bbox.height>100);
    await action(dlg,'close').click();
    await dlg.waitFor({state:'hidden'});
  }
});

test('all 25 original AMC 8 2023 explanations switch between Korean, Singapore Chinese and English in the same window',async t=>{
  const pack=require('../competition/paper-solutions/amc8-2023.json');
  const page=await pageFor(t,{board:'review',program:'amc8',year:'2023',number:'12',locale:'ko',explain:'1'}),dlg=board(page);
  const normalize=s=>s.replace(/\s+/g,'').replaceAll('/','');
  for(let n=1;n<=25;n++){
    await page.evaluate(n=>window.dispatchEvent(new CustomEvent('study-board-open',{detail:{program:'amc8',year:2023,form:'',number:n,explain:true,lang:'ko'}})),n);
    for(const lang of ['ko','zh-Hans','en']){
      await languageButton(dlg, lang).click();await assertURL(page,{program:'amc8',year:'2023',number:String(n),locale:lang});
      if(n===7){const caption=await dlg.locator('.sb-reading h3').innerText();assert(caption.trim());assert.equal(await dlg.locator('.sb-visual svg').count(),1);assert.equal(await dlg.getAttribute('lang'),lang);continue;}
      const detail=dlg.locator('details.sb-work-details[open]'),v=pack.items[n-1].versions[lang];await detail.locator('h3').getByText(v.title,{exact:true}).waitFor();
      const first=normalize(await detail.locator('li[aria-current=step]').textContent());
      assert.equal(first,normalize(v.steps[0]),n+' '+lang);
    }
  }
  await page.evaluate(()=>window.dispatchEvent(new CustomEvent('study-board-open',{detail:{program:'amc8',year:2023,form:'',number:12,explain:true,lang:'ko'}})));
  await action(dlg,'workedNext').click();
  await languageButton(dlg, 'zh-Hans').click();const version=pack.items[11].versions['zh-Hans'];
  await dlg.locator('.sb-work-details[open] h3').getByText(version.title,{exact:true}).waitFor();
  assert.equal(normalize(await dlg.locator('.sb-diagram-steps [aria-current=step]').textContent()),normalize(version.steps[1]));
  assert.equal(await dlg.locator('.sb-diagram-steps li').count(),2);
});

test('the drawing moves in time, pauses at a chosen coordinate and retains the same frame in three languages',async t=>{
  const page=await pageFor(t,{program:'amc8',year:2023,locale:'ko',number:7,board:'review',explain:1},{width:390,height:844});
  const dlg=board(page), play=dlg.locator('.sb-motion-play'),slider=dlg.locator('.sb-motion-range'),svg=dlg.locator('.sb-motion svg'),cue=dlg.locator('.sb-motion-cue');
  assert.equal(await slider.inputValue(),'100');
  await page.bringToFront();
  // Playback started by the reader works even when autoplay is skipped at load.
  await play.click();
  await page.waitForFunction(()=>{
    const progress=Number(document.querySelector('.sb-motion-range')?.value ?? 100);
    return progress>1 && progress<100;
  });
  assert.equal(await dlg.locator('.sb-motion').getAttribute('data-playing'),'true');
  await play.click();const atRest=await svg.innerHTML();await page.waitForTimeout(180);assert.equal(await svg.innerHTML(),atRest);
  const print = require('../competition/paper-solutions/amc8-2023.json').items[6].versions;
  const reading = dlg.locator('.sb-reading [aria-current=step]');
  const normalize = value => value.replaceAll('/', '').replace(/\s+/g, '');
  await slider.fill('20');assert.doesNotMatch(await svg.textContent(), /직선의 방정식/);
  await slider.fill('74');
  assert.match(await svg.textContent(), /Δx = 3/);
  assert.match(await cue.textContent(), /y = x3/);
  assert.equal(normalize(await reading.textContent()), normalize(print.ko.steps[0]));
  assert.equal(await reading.locator('.math-fraction').count(), 2);
  await languageButton(dlg, 'zh-Hans').click();assert.equal(await slider.inputValue(),'74');
  assert.match(await cue.textContent(), /所以 y = x3/);
  assert.equal(normalize(await reading.textContent()), normalize(print['zh-Hans'].steps[0]));
  await action(dlg,'nextStep').click();await slider.fill('75');
  assert.match(await svg.textContent(), /Δy = −1/);
  assert.match(await svg.textContent(), /y = 10 −/);
  assert.equal(normalize(await reading.textContent()), normalize(print['zh-Hans'].steps[1]));
  await action(dlg,'nextStep').click();await slider.fill('51');
  assert.match(await svg.textContent(), /\(15, 2.5\)/);
  assert.doesNotMatch(await svg.textContent(), /2.5 < 3/);
  await slider.fill('100');await languageButton(dlg, 'en').click();
  assert.match(await svg.textContent(), /15 ≤ x ≤ 16/);
  assert.match(await svg.textContent(), /y ≤ 2.5 < 3/);
  assert.match(await cue.textContent(), /only intersection/);
  assert.equal(normalize(await reading.textContent()), normalize(print.en.steps[2]));
  await dlg.locator('.sb-motion-replay').click();assert.ok(Number(await slider.inputValue())<8);await play.click();
  const bounds=await dlg.locator('.sb-motion-controls').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=391);
  await action(dlg,'twin').click();assert.equal(await dlg.locator('.sb-motion').count(),0);
});

test('paper to animated explanation to paper, stage navigation and exam lock',async t=>{
  const page=await pageFor(t,{program:'amc8',year:2023,locale:'en',number:17,board:'review'}),dlg=board(page);
  const figure=dlg.locator('.sb-motion'),slider=dlg.locator('.sb-motion-range');
  assert.equal(await figure.count(),0);await action(dlg,'openAnimation').click();await assertURL(page,{explain:'1'});
  await action(dlg,'workedNext').click();assert.equal(await figure.getAttribute('data-stage'),'2');await slider.fill('60');
  assert.ok(await figure.locator('svg path').count()>0);
  await languageButton(dlg, 'zh-Hans').click();assert.equal(await slider.inputValue(),'60');assert.match(await figure.textContent(),/面/);
  await action(dlg,'animationOriginal').click();assert.equal(await figure.count(),0);await assertURL(page,{explain:null});
  await dlg.locator('.sb-work-details summary').click();await figure.waitFor();
  await page.evaluate(()=>{const startedAt=Date.now();sessionStorage.setItem('gfield-original-exam-clock-v1:amc8:2023:',JSON.stringify({status:'running',startedAt,deadline:startedAt+40*60000}));});await page.reload();
  await dlg.locator('.sb-practice').waitFor();assert.equal(await dlg.getAttribute('data-view'),'locked');assert.equal(await figure.count(),0);assert.equal(await dlg.locator('.sb-motion-cue').count(),0);
});

test('a 2026 contest solution opens its matched original practice and grades it in the study desk',async t=>{
  const paper={program:'amc12',year:2026,form:'B'};
  const page=await pageFor(t,{...paper,locale:'ko',board:'review',explain:'1',number:18});
  const dlg=board(page);
  const exercise=await page.evaluate(p=>window.GFIELDPaperReviewStudy.paperFor(p).itemSpecific[18],paper);
  assert.match(await action(dlg,'twin').innerText(),/유사문제/);
  await action(dlg,'twin').click();
  await dlg.locator('.sb-twin-prompt').waitFor();
  await languageButton(dlg,'zh-Hans').click();
  const input=dlg.locator('form[data-for="practice"] input');
  await input.fill(exercise.answer);
  await dlg.locator('form[data-for="practice"] button[type="submit"]').click();
  assert.equal(await dlg.locator('.sb-verdict').getAttribute('data-status'),'right');
  await action(dlg,'practiceWork').click();
  assert.equal(
    (await dlg.locator('.sb-twin-note').textContent()).replace(/\s/gu,''),
    exercise.version['zh-Hans'].working.replace(/\s|\//gu,'')
  );
  await action(dlg,'original').click();
  assert.match(await dlg.locator('.sb-paper-name').innerText(),/2026 AMC 12 B/);
});

test('language buttons link to the bilingual original and localise the annotated solution',async t=>{
  const page=await pageFor(t,{program:'amc8',year:2023,locale:'en',number:12,board:'review'},{width:320,height:844});
  const dlg=board(page);
  const original=dlg.locator('.sb-original-host .sb-original-link');
  const url='https://live.poshenloh.com/past-contests/amc8/2023/problem/12';
  assert.equal(await dlg.locator('.sb-head select').count(),0);
  assert.equal(await languageButton(dlg,'en').getAttribute('aria-pressed'),'true');
  await languageButton(dlg,'ko').focus();
  await page.keyboard.press('Enter');
  assert.equal(await original.getAttribute('href'),url);
  assert.equal(await languageButton(dlg,'ko').evaluate(button=>document.activeElement===button),true);
  await languageButton(dlg,'zh-Hans').click();
  assert.equal(await original.getAttribute('href'),'https://live.poshenloh.com/zh/past-contests/amc8/2023/problem/12');
  assert.equal(await original.textContent(),'查看中英双语原题 ↗');
  assert.equal(await dlg.locator('.sb-printed-no').textContent(),'第12题');
  const bounds=await dlg.locator('.sb-head-tools').boundingBox();
  assert.ok(bounds.x>=0 && bounds.x+bounds.width<=320);
  await action(dlg,'openAnimation').click();
  await dlg.locator('.sb-animated-statement').getByText(/涂色部分/).waitFor();
  const drawing=dlg.locator('.sb-motion svg');
  await dlg.locator('.sb-motion-range').fill('12');
  const start=await drawing.innerHTML();
  await dlg.locator('.sb-motion-range').fill('88');
  assert.notEqual(await drawing.innerHTML(),start);
  await languageButton(dlg,'en').click();
  await dlg.locator('.sb-animated-statement').getByText(/large circle/).waitFor();
  assert.equal(await dlg.locator('.sb-motion-range').inputValue(),'88');
  await action(dlg,'animationOriginal').click();
  assert.equal(await original.getAttribute('href'),url);
});

test('the stacked fraction bar follows the text axis in every language', async t => {
  const page = await pageFor(t,{program:'amc8',year:2023,locale:'ko',number:12,board:'review',explain:1},{width:390,height:844});
  const dlg = board(page);
  await action(dlg,'workedNext').click();

  for (const width of [390,1360]) {
    await page.setViewportSize({width,height:844});
    for (const locale of ['ko','en','zh-Hans']) {
      await languageButton(dlg,locale).click();
      const fraction = dlg.locator('.sb-diagram-steps [aria-current=step] .math-fraction').first();
      await fraction.waitFor();
      const axisOffset = await fraction.evaluate(node => {
        const numerator = node.querySelector('.math-fraction-numerator');
        const denominator = node.querySelector('.math-fraction-denominator');
        const baseline = document.createElement('span');
        baseline.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
        const measure = document.createElement('span');
        measure.style.whiteSpace = 'nowrap';
        const xHeight = document.createElement('span');
        xHeight.style.cssText = 'position:absolute;width:0;height:1ex';
        node.before(measure);
        measure.append(baseline,node,xHeight);
        const axis = baseline.getBoundingClientRect().top - xHeight.getBoundingClientRect().height / 2;
        const top = numerator.getBoundingClientRect();
        const bottom = denominator.getBoundingClientRect();
        const borderWidth = parseFloat(getComputedStyle(numerator).borderBottomWidth);
        measure.replaceWith(node);
        return {offset:top.bottom - borderWidth / 2 - axis, stacked:top.top < bottom.top && borderWidth > 0};
      });
      assert.ok(axisOffset.stacked);
      assert.ok(Math.abs(axisOffset.offset) <= 2, locale + ' at ' + width + 'px: ' + axisOffset.offset + 'px off the text axis');
    }
  }
});

test('circle area working is written stroke by stroke and the reader can jump to its completed step', async t => {
  const page = await pageFor(t,{program:'amc8',year:2023,locale:'ko',number:12,board:'review',explain:1},{width:320,height:844});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.reload();
  const dlg = board(page), slider = dlg.locator('.sb-motion-range');
  const figure = dlg.locator('.sb-motion'), ink = figure.locator('.sb-handwritten-math');
  const steps = dlg.locator('.sb-diagram-steps li'), active = dlg.locator('.sb-diagram-steps [aria-current=step]');
  const outerRadius = figure.locator('[data-ink=outer-radius]'), smallRadii = figure.locator('[data-ink=small-radii]');
  assert.match(await active.textContent(), /바깥 원의 반지름/);
  assert.equal(await smallRadii.count(),0);
  await action(dlg,'workedNext').click();
  assert.equal(await figure.getAttribute('data-stage'),'2');
  assert.equal(await figure.getAttribute('data-playing'),'true');
  await page.waitForFunction(() => document.querySelector('.sb-motion-range')?.value==='100');
  assert.equal(await steps.count(),2);
  assert.match(await steps.first().textContent(), /바깥 원의 반지름/);
  assert.match(await active.textContent(), /오른쪽의 색칠한 원 세 개/);
  assert.equal(await smallRadii.locator('line').count(),3);
  assert.equal(await outerRadius.locator('line').count(),1);
  assert.equal(await dlg.locator('.sb-key').count(),0);
  assert.equal(await figure.locator('.sb-motion-cue').isVisible(),false);
  await action(dlg,'workedNext').press('Enter');
  assert.equal(await figure.getAttribute('data-stage'),'3');
  assert.equal(await steps.count(),3);
  assert.match(await active.textContent(), /왼쪽의 큰 원/);
  assert.equal(await smallRadii.locator('line').count(),3);
  assert.equal(await dlg.locator('.sb-key').count(),0);
  await action(dlg,'answer').press('Enter');
  assert.equal(await dlg.locator('.sb-key').count(),1);
  await action(dlg,'workedBack').press('Enter');
  assert.equal(await figure.getAttribute('data-stage'),'2');
  assert.equal(await steps.count(),2);
  assert.equal(await dlg.locator('.sb-key').count(),0);

  const paths = ink.locator('path');
  await slider.fill('54');
  assert.ok(await paths.count() > 0);
  assert.ok(await ink.locator('path[stroke-dashoffset]').count() > 0);
  const drawn = await paths.count();

  await figure.getByRole('button',{name:'끝으로',exact:true}).click();
  assert.equal(await slider.inputValue(),'100');
  assert.equal(await ink.locator('path[stroke-dashoffset]').count(),0);
  assert.ok(await paths.count() > drawn);
  const controls = await figure.locator('.sb-motion-controls').boundingBox();
  assert.ok(controls.x >= 0 && controls.x + controls.width <= 320);
  const end = await figure.locator('svg').innerHTML();

  await page.bringToFront();
  await page.clock.install();
  await figure.locator('.sb-motion-replay').click();
  await page.clock.runFor(2500);
  const middle = Number(await slider.inputValue());
  assert.ok(middle >= 50 && middle < 100);
  await page.clock.runFor(1800);
  assert.equal(await slider.inputValue(),'100');
  assert.equal(await figure.locator('svg').innerHTML(),end);
});

test('continuous explanation advances drawing and text together, pauses, and waits to reveal the answer', async t => {
  const page=await pageFor(t,{program:'amc8',year:2023,locale:'en',number:12,board:'review',explain:1});
  const dlg=board(page);
  const figure=dlg.locator('.sb-motion');
  const steps=dlg.locator('.sb-diagram-steps li');
  await action(dlg,'auto').waitFor();
  await page.clock.install();
  await action(dlg,'auto').click();
  await page.clock.runFor(500);
  assert.equal(await figure.getAttribute('data-stage'),'2');
  assert.equal(await steps.count(),2);
  await action(dlg,'auto').click();
  await page.clock.runFor(15000);
  assert.equal(await figure.getAttribute('data-stage'),'2');
  await action(dlg,'auto').click();
  await page.clock.runFor(600);
  assert.equal(await figure.getAttribute('data-stage'),'3');
  assert.equal(await steps.count(),3);
  assert.equal(await dlg.locator('.sb-key').count(),0);
  await languageButton(dlg,'zh-Hans').click();
  await action(dlg,'answer').click();
  assert.equal(await action(dlg,'answer').getAttribute('aria-expanded'),'true');
  assert.match(await dlg.locator('.sb-key').textContent(),/答案/);
  await action(dlg,'nextQ').click();
  await page.clock.runFor(15000);
  assert.equal(await dlg.locator('.sb-motion').count(),0);
  assert.equal(await dlg.locator('.sb-key').count(),0);
});

// ---- GFIELDAnnualInk (new standalone boards) shared helpers -------------------------------------
const mathNorm=s=>s.replace(/\s+/g,'').replaceAll('/','').replace(/[−–]/g,'-');
const openQuestion=(page,year,number)=>page.evaluate(([year,number])=>window.dispatchEvent(new CustomEvent('study-board-open',
  {detail:{program:'amc8',year,form:'',number,explain:true,lang:'ko'}})),[year,number]);
const LEGACY_MARKS='[data-mark],[data-ring],[data-row],[data-position],[data-grid-point],[data-axis]';
async function canAdvance(dlg){const b=action(dlg,'workedNext');return await b.count()>0 && await b.isVisible() && await b.isEnabled();}
// Active only when the pack-level renderer is registered AND the visible final stage carries none of the older data-mark artwork.
async function annualActive(page,dlg,year,number){
  if(!await page.evaluate(([y,n])=>Boolean(window['GFIELDProcess'+y]?.[n]?.inkAnnual),[year,number])) return false;
  await openQuestion(page,year,number);
  await dlg.locator('.sb-diagram-steps li').first().waitFor();
  while(await canAdvance(dlg)) await action(dlg,'workedNext').click();
  const legacy=await dlg.locator('.sb-motion svg').locator(LEGACY_MARKS).count();
  await openQuestion(page,year,number);
  await dlg.locator('.sb-diagram-steps li').first().waitFor();
  return legacy===0;
}
// Real renderer: <g data-ink="problem-geometry"> plus cumulative <g data-ink-step="n"> groups.
// Geometry paths carry .ink-annual-stroke; numeric pen paths sit under .ink2023-part inside .ink2023-write / .sb-handwritten-math.
// Paths may legitimately repeat (a line drawn in two stages), so nothing here assumes uniqueness or segment counts.
const inkState=dlg=>dlg.locator('.sb-motion svg').first().evaluate(svg=>{
  const penPaths=root=>[...root.querySelectorAll('.ink2023-part path')].filter(p=>p.closest('.ink2023-write,.sb-handwritten-math'));
  const base=svg.querySelector('g[data-ink="problem-geometry"]');
  return {base:base?base.outerHTML:null,
    geo:[...svg.querySelectorAll('.ink-annual-stroke')].map(p=>p.getAttribute('d')),
    groups:[...svg.querySelectorAll('g[data-ink-step]')].map(g=>({step:g.getAttribute('data-ink-step'),html:g.outerHTML,
      strokes:[...g.querySelectorAll('.ink-annual-stroke')].map(p=>p.getAttribute('d')),
      pen:penPaths(g).map(p=>p.getAttribute('d'))}))};
});
// Walks the real visible board of a new-renderer question: steps, locales, cumulative ink, back, separate answer.
async function walkAnnual(page,dlg,{year,number,spec}){
  const item=require('../competition/paper-solutions/amc8-'+year+'.json').items[number-1], tag=year+' Q'+number;
  const ws=s=>s.replace(/\s+/g,' ').trim();
  // Expected steps go through the same renderer as the UI so fractions, superscripts and numeric commas normalize identically.
  const render=(text)=>page.evaluate(s=>{const n=document.createElement('span');window.GFIELDMathText.append(n,s,{preserveLanguage:true});return n.textContent;},text).then(ws);
  const steps={};
  for(const lang of ['ko','en','zh-Hans']) steps[lang]=await Promise.all(item.versions[lang].steps.map(render));
  const total=steps.ko.length;
  const li=dlg.locator('.sb-diagram-steps li'), active=dlg.locator('.sb-diagram-steps [aria-current=step]'), key=dlg.locator('.sb-key');
  const settle=()=>page.waitForSelector('.sb-motion[data-playing=false]');
  const visible=async()=>(await li.allTextContents()).map(ws);
  assert.ok(item.result!=null&&item.answer!=null,tag+': pack lacks result/answer');
  assert.equal(mathNorm(String(item.result)),mathNorm(String(spec.result)),tag+' pack result vs verified result');
  const states=[];   // states[stage][locale]
  for(let i=0;i<total;i++){
    if(i){assert.ok(await canAdvance(dlg),tag+' next at '+i);await action(dlg,'workedNext').click();}
    await settle();
    const byLocale={};
    for(const lang of ['ko','en','zh-Hans','ko']){
      await languageButton(dlg,lang).click();await settle();
      const where=tag+' step '+(i+1)+' '+lang, expected=steps[lang].slice(0,i+1);
      assert.deepEqual(await visible(),expected,where);
      assert.equal(ws(await active.textContent()),expected[i],where);
      assert.equal(await key.count(),0,where+' answer must stay hidden');
      const s=await inkState(dlg);
      byLocale.ko??=s;
      // Geometry d is language independent; the surrounding outerHTML is localized, so only compare it within a locale.
      assert.deepEqual(s.geo,byLocale.ko.geo,where+' geometry changed with locale');
      const group=s.groups.find(g=>g.step===String(i+1));
      assert.ok(group&&group.html&&group.strokes.length>0&&group.pen.length>0,where+' new ink group needs .ink-annual-stroke and a pen path');
      assert.ok(s.base,where+' problem-geometry group missing');
      const prev=i?states[i-1][lang]:null;
      if(prev){
        assert.equal(s.base,prev.base,where+' base geometry changed across stages');
        assert.deepEqual(s.groups.slice(0,i).map(g=>g.html),prev.groups.slice(0,i).map(g=>g.html),where+' earlier stages not cumulative');
      }
      byLocale[lang]=s;
    }
    states.push(byLocale);
  }
  await action(dlg,'answer').click();
  assert.equal(await key.count(),1,tag);
  const keyText=await key.textContent();
  assert.ok(keyText.includes(String(item.answer)),tag+' key answer '+item.answer);
  assert.ok(mathNorm(keyText).includes(mathNorm(String(item.result))),tag+' key result '+item.result);
  for(let i=total-2;i>=0;i--){
    await action(dlg,'workedBack').click();await settle();
    assert.equal(await key.count(),0,tag+' key must close on back');
    assert.equal(await li.count(),i+1,tag);
    const s=await inkState(dlg);
    assert.deepEqual(s,states[i].ko,tag+' back to step '+(i+1));
  }
}
const annualOrLegacy=async(page,dlg,{year,number,spec},legacy)=>{
  await openQuestion(page,year,number);
  if(await annualActive(page,dlg,year,number)) await walkAnnual(page,dlg,{year,number,spec});
  else await legacy();
};

test('2018 connects each added area diagram to the right step and opens its answer separately', async t=>{
  const page=await pageFor(t,{program:'amc8',year:2018,locale:'ko',number:4,board:'review',explain:1},{width:390,height:844});
  const dlg=board(page),svg=dlg.locator('.sb-motion svg');
  const active=dlg.locator('.sb-diagram-steps [aria-current=step]');
  const next=()=>action(dlg,'workedNext').click();
  const run=(number,spec,legacy)=>annualOrLegacy(page,dlg,{year:2018,number,spec},legacy);
  await run(4,{result:'13'},async()=>{
    await active.getByText(/한 변이 3cm/).waitFor();
    assert.equal(await svg.locator('[data-mark=square]').count(),1);
    assert.equal(await svg.locator('[data-mark=outer-triangle]').count(),0);
    await next();
    assert.equal(await svg.locator('[data-mark=outer-triangle]').count(),4);
    assert.match(await svg.textContent(),/9 \+ 4 × 1 = 13/);
  });
  await run(15,{result:'1'},async()=>{
    await active.getByText(/큰 원의 반지름/).waitFor();
    await next();
    assert.equal(await svg.locator('[data-mark=radii]').count(),1);
    assert.equal(await svg.locator('[data-mark=shaded-area]').count(),1);
  });
  await run(20,{result:'4/9'},async()=>{
    await active.getByText(/평행선 때문에/).waitFor();
    await next();
    assert.equal(await svg.locator('[data-mark=similar-triangles]').count(),1);
    assert.equal(await svg.locator('[data-mark=target-area]').count(),1);
  });
  await run(22,{result:'108'},async()=>{
    await active.getByText(/F에서 CE까지/).waitFor();
    await next();
    await next();
    assert.equal(await svg.locator('[data-mark=altitudes]').count(),1);
    assert.match(await svg.textContent(),/45 ÷ 5\/12 = 108/);
    assert.equal(await dlg.locator('.sb-key').count(),0);
    await languageButton(dlg,'zh-Hans').click();
    await active.getByText(/正方形的面积为108/).waitFor();
    await action(dlg,'answer').click();
    assert.match(await dlg.locator('.sb-key').textContent(),/108/);
  });
});

test('2024 original opens its exact three-language working and reveals the answer on request', async t => {
  const page=await pageFor(t,{program:'amc8',year:2024,locale:'ko',number:25,board:'review',explain:1});
  const dlg=board(page);
  const active=dlg.locator('.sb-diagram-steps [aria-current=step]');
  await active.getByText(/빈자리 4개/).waitFor();
  await action(dlg,'workedNext').click();
  await action(dlg,'workedNext').click();
  assert.equal(await dlg.locator('.sb-diagram-steps li').count(),3);
  await languageButton(dlg,'zh-Hans').click();
  await active.getByText(/三种情况/).waitFor();
  assert.equal(await dlg.locator('.sb-key').count(),0);
  await action(dlg,'answer').click();
  assert.equal(await dlg.locator('.sb-key .math-fraction').count(),1);
  await languageButton(dlg,'en').click();
  await active.getByText(/three cases/).waitFor();
  await dlg.locator('.sb-key').getByText(/^Answer C/).waitFor();
  await action(dlg,'workedBack').click();
  assert.equal(await dlg.locator('.sb-key').count(),0);
});

test('2022 diagrams keep the original geometry and advance only the relevant marks with their explanation', async t => {
  const page=await pageFor(t,{program:'amc8',year:2022,locale:'ko',number:1,board:'review',explain:1},{width:390,height:844});
  const dlg=board(page);
  const svg=dlg.locator('.sb-motion svg');
  const active=dlg.locator('.sb-diagram-steps [aria-current=step]');
  const run=(number,spec,legacy)=>annualOrLegacy(page,dlg,{year:2022,number,spec},legacy);
  await run(1,{result:'10'},async()=>{
    await active.getByText(/온전한 칸/).waitFor();
    assert.equal(await svg.locator('[data-mark=full-squares] rect').count(),4);
    assert.equal(await svg.locator('[data-mark=half-squares]').count(),0);
    await action(dlg,'workedNext').click();
    assert.equal(await svg.locator('[data-mark=full-squares] rect').count(),4);
    assert.equal(await svg.locator('[data-mark=half-squares] polygon').count(),12);
    assert.match(await active.textContent(),/직각삼각형 12개/);
    const lastStroke=await svg.locator('.sb-handwritten-math').last().locator('path').last().getAttribute('d');
    const endpoints=lastStroke.match(/[ML][^ML]+/g).map(segment=>segment.slice(1).trim());
    assert.equal(endpoints[0],endpoints.at(-1),'the zero in 10 has a closed outline');
    await languageButton(dlg,'en').click();
    await active.getByText(/twelve pieces/).waitFor();
    assert.match(await svg.textContent(),/12 half squares/);
    assert.equal(await dlg.locator('.sb-key').count(),0);
    await action(dlg,'answer').click();
    assert.match(await dlg.locator('.sb-key').textContent(),/^Answer A/);
  });
  await run(4,{result:'E'},async()=>{
    await active.getByText(/대각선 q/).waitFor();
    assert.equal(await svg.locator('[data-mark=reflection-q]').count(),1);
    assert.equal(await svg.locator('[data-mark=reflection-p]').count(),0);
    await action(dlg,'workedNext').click();
    assert.equal(await svg.locator('[data-mark=reflection-q]').count(),1);
    assert.equal(await svg.locator('[data-mark=reflection-p]').count(),1);
    assert.match(await active.textContent(),/p에 대해/);
  });
  await run(19,{result:'4'},async()=>{
    await active.getByText(/10번째와 11번째/).waitFor();
    assert.equal(await svg.locator('[data-position]').count(),20);
    await action(dlg,'workedNext').click();
    await action(dlg,'workedNext').click();
    assert.equal(await svg.locator('[data-mark=raised-score]').count(),4);
    assert.equal(await svg.locator('[data-position]').count(),20);
    assert.match(await active.textContent(),/최소 4명/);
    await languageButton(dlg,'zh-Hans').click();
    await active.getByText(/最少是4人/).waitFor();
    assert.equal(await active.evaluate(node=>getComputedStyle(node).wordBreak),'normal');
    await action(dlg,'workedBack').click();
    assert.equal(await svg.locator('[data-mark=raised-score]').count(),0);
  });
});

test('2020 original diagrams show the correct counts, segments and step text after language changes', async t => {
  const page=await pageFor(t,{program:'amc8',year:2020,locale:'ko',number:4,board:'review',explain:1},{width:390,height:844});
  const dlg=board(page);
  const svg=dlg.locator('.sb-motion svg');
  const active=dlg.locator('.sb-diagram-steps [aria-current=step]');
  const run=(number,spec,legacy)=>annualOrLegacy(page,dlg,{year:2020,number,spec},legacy);

  await run(4,{result:'37'},async()=>{
    await active.getByText(/넷째 그림/).waitFor();
    for(const [ring,count] of [1,6,12,18].entries()){
      assert.equal(await svg.locator('[data-ring="'+ring+'"]').count(),count);
    }
    await action(dlg,'workedNext').click();
    assert.match(await svg.textContent(),/1 \+ 6 \+ 12 \+ 18 = 37/);
  });
  await run(18,{result:'240'},async()=>{
    await active.getByText(/중심 O/).waitFor();
    assert.equal(await svg.locator('[data-mark=radius-to-corner]').count(),0);
    await action(dlg,'workedNext').click();
    assert.equal(await svg.locator('[data-mark=centre]').count(),1);
    assert.equal(await svg.locator('[data-mark=radius-to-corner]').count(),1);
    await languageButton(dlg,'zh-Hans').click();
    await active.getByText(/勾股定理/).waitFor();
    assert.match(await svg.textContent(),/半径17/);
  });
  await run(21,{result:'28'},async()=>{
    await active.getByText(/출발 칸 P/).waitFor();
    assert.equal(await svg.locator('[data-row="1"]').count(),2);
    await action(dlg,'workedNext').click();
    assert.equal(await svg.locator('[data-row="6"][data-column="5"]').getAttribute('data-count'),'19');
    assert.equal(await svg.locator('[data-row="6"][data-column="7"]').getAttribute('data-count'),'9');
    await action(dlg,'workedNext').click();
    assert.match(await svg.textContent(),/19 \+ 9 = 28/);
    assert.equal(await dlg.locator('.sb-key').count(),0);
  });
  await run(25,{result:'651'},async()=>{
    await active.getByText(/가로로 나란히/).waitFor();
    assert.equal(await svg.locator('[data-mark=height]').count(),0);
    await action(dlg,'workedNext').click();
    assert.equal(await svg.locator('[data-mark=width]').count(),1);
    assert.equal(await svg.locator('[data-mark=height]').count(),1);
    await action(dlg,'workedNext').click();
    assert.equal(await svg.locator('[data-mark=middle-square]').count(),1);
    assert.match(await svg.textContent(),/3322 − 2020 = 2 × 651/);
  });
});

test('2019 diagrams keep the base construction across steps and show the matching three-language working', async t => {
  const page=await pageFor(t,{program:'amc8',year:2019,locale:'ko',number:2,board:'review',explain:1},{width:390,height:844});
  const dlg=board(page), svg=dlg.locator('.sb-motion svg');
  const active=dlg.locator('.sb-diagram-steps [aria-current=step]');
  const next=()=>action(dlg,'workedNext').click();
  const run=(number,spec,legacy)=>annualOrLegacy(page,dlg,{year:2019,number,spec},legacy);

  await run(2,{result:'150'},async()=>{
    await active.getByText(/5 \+ 5/).waitFor();
    assert.equal(await svg.locator('[data-mark=width]').count(),0);
    await next();
    assert.equal(await svg.locator('[data-mark=width]').count(),1);
    assert.match(await svg.textContent(),/10 × 15 = 150/);
  });
  await run(4,{result:'120'},async()=>{
    await active.getByText(/서로 수직으로/).waitFor();
    assert.equal(await svg.locator('[data-mark=right-triangle]').count(),0);
    await next();
    assert.equal(await svg.locator('[data-mark=diagonals]').count(),1);
    assert.equal(await svg.locator('[data-mark=right-triangle]').count(),1);
  });
  await run(6,{result:'2/5'},async()=>{
    await active.getByText(/대칭축에는/).waitFor();
    assert.equal(await svg.locator('[data-grid-point]').count(),81);
    assert.equal(await svg.locator('[data-axis]').count(),4);
    await next();
    assert.equal(await svg.locator('[data-mark=symmetric-point]').count(),32);
    await languageButton(dlg,'en').click();
    await active.getByText(/32 distinct choices/).waitFor();
    assert.match(await svg.textContent(),/Four symmetry axes/);
  });
  await run(21,{result:'16'},async()=>{
    await active.getByText(/밑변의 양 끝/).waitFor();
    assert.equal(await svg.locator('[data-mark=altitude]').count(),0);
    await next();
    assert.equal(await svg.locator('[data-mark=altitude]').count(),1);
    await next();
    assert.match(await svg.textContent(),/8 × 4 ÷ 2 = 16/);
  });
  await run(24,{result:'30'},async()=>{
    await active.getByText(/AF와 평행한 선/).waitFor();
    assert.equal(await svg.locator('[data-mark=parallel]').count(),1);
    await next();
    assert.equal(await svg.locator('[data-mark=base-ratios]').count(),1);
    assert.equal(await svg.locator('[data-mark=area-segment]').count(),0);
    await next();
    assert.equal(await svg.locator('[data-mark=parallel]').count(),1);
    assert.equal(await svg.locator('[data-mark=area-segment]').count(),1);
    await languageButton(dlg,'zh-Hans').click();
    await active.getByText(/面积为60/).waitFor();
    assert.match(await svg.textContent(),/面积240 → 60 → 30/);
    assert.equal(await dlg.locator('.sb-key').count(),0);
  });
});
