'use strict';
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/amc10-2026-a-item-practice.js');
const languages=['ko','en','zh-Hans'];

test('2026 AMC 10A has 25 unique item-specific practice questions with complete trilingual solutions',()=>{
  const bank=pack.forPaper('amc10',2026,'A');
  assert.equal(Object.keys(bank).length,25);
  assert.equal(pack.forPaper('amc12',2026,'A'),null);
  assert.equal(pack.forPaper('amc10',2025,'A'),null);
  for(let n=1;n<=25;n++){
    const q=bank[n];assert.ok(q,`Q${n}`);assert.equal(q.number,n);assert.ok(q.tags.length);
    assert.match(q.answer,/^[+-]?(?:\d+(?:\.\d+)?|\d+\/\d+)$/);
    for(const locale of languages){
      const v=q.version[locale];assert.ok(v?.prompt?.trim(),`Q${n} ${locale} prompt`);
      assert.ok(v?.hint?.trim(),`Q${n} ${locale} hint`);assert.ok(v?.working?.trim(),`Q${n} ${locale} working`);
      assert.ok(v.working.split('\n').filter(Boolean).length>=3,`Q${n} ${locale} has worked steps`);
    }
  }
  const sourceRows=fs.readFileSync(path.join(root,'competition/amc-item-concept-source-inventory.csv'),'utf8').trim().split(/\r?\n/).slice(1);
  const csv=line=>{const out=[];let part='',quoted=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&quoted){part+='"';i++;}else if(c==='"')quoted=!quoted;else if(c===','&&!quoted){out.push(part);part='';}else part+=c;}out.push(part);return out;};
  const refs=new Map(sourceRows.map(csv).filter(r=>r[0]==='amc10'&&r[1]==='2026'&&r[2]==='A').map(r=>[Number(r[3]),r[4].split(';')]));
  for(let n=1;n<=25;n++)assert.deepEqual(bank[n].tags,refs.get(n),`Q${n} tags follow the item reference`);
  for(const locale of languages){
    const prompts=Object.values(bank).map(q=>q.version[locale].prompt);
    assert.equal(new Set(prompts).size,25,`${locale} prompts are distinct`);
  }
  assert.equal(bank[21].answer,'11');assert.match(bank[21].version.en.working,/3 \+ 4 \+ 0 \+ 4 = 11/);
  assert.equal(bank[23].answer,'18');assert.match(bank[23].version.en.working,/2\s*\+\s*3\s*\+\s*2\s*\+\s*3\s*\+\s*3\s*\+\s*3\s*\+\s*2\s*=\s*18/);
  for(const interval of ['[1,1]','[4,4]','[1,3]','[1,4]','[4,8]','[1,6]','[1,8]','[9,15]','[1,9]','[4,12]','[5,15]','[1,12]','[4,16]','[1,15]','[1,16]','[4,20]','[1,18]','[1,20]']){
    assert.ok(bank[23].version.en.working.includes(interval),`Q23 supplies a witness interval ${interval}`);
  }
});

test('study and tutor matcher prefer the exact authored practice for all 25 questions in 2026 AMC 10A',()=>{
  const c={console};c.window=c;vm.createContext(c);
  for(const f of [
    'competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js',
    'competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js',
    'competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js',
    'competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'
  ])vm.runInContext(read(f),c,{filename:f});
  const paper={program:'amc10',year:2026,form:'A'},study=c.GFIELDPaperReviewStudy.paperFor(paper);
  assert.equal(Object.keys(study.itemSpecific).length,25);
  const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);
  for(let n=1;n<=25;n++){
    assert.equal(matched.info[n].status,'direct',`Q${n}`);
    assert.equal(matched.bank[n].number,n,`Q${n} routes its own exercise`);
    assert.equal(matched.bank[n].answer,pack.forPaper('amc10',2026,'A')[n].answer,`Q${n}`);
  }
});

let server,browser,base;
before(async()=>{
  server=http.createServer((req,res)=>{
    const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile())return res.writeHead(404).end();
    res.writeHead(200,{'Content-Type':({'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json'})[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.GFIELD_CHROME_EXECUTABLE});
});
after(async()=>{await browser?.close();server?.closeAllConnections();if(server)await new Promise(r=>server.close(r));});

test('question helper opens the item-specific practice, checks its answer and shows the solution in all three languages',async t=>{
  const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'});t.after(()=>page.close());
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  await page.goto(base+'/competition-paper-review.html?grade=9&program=amc10&year=2026&form=A&locale=ko#amc10-2026A-q1',{waitUntil:'domcontentloaded'});
  const dlg=page.locator('#paper-tutor[open]');await dlg.locator('.tutor-steps').waitFor();
  const entry=dlg.locator('.tutor-practice-entry[data-action="practice"]');await entry.waitFor();
  assert.equal(await entry.textContent(),'유사문제');await entry.click();
  const q=pack.forPaper('amc10',2026,'A')[1];
  for(const locale of languages){
    await dlg.locator(`[data-tutor-lang="${locale}"]`).click();
    assert.equal((await dlg.locator('.tutor-prompt').textContent()).trim(),q.version[locale].prompt);
    const hint=dlg.locator('[data-action="hint"]');if(await hint.getAttribute('aria-expanded')!=='true')await hint.click();
    assert.ok((await dlg.locator('.tutor-reply').allTextContents()).some(text=>text.trim()===q.version[locale].hint));
    if(locale==='ko'){
      await dlg.locator('input[name="answer"]').fill(q.answer);
      await dlg.locator('[data-action="grade"]').click();
      assert.ok((await dlg.locator('.tutor-feedback').textContent()).trim());
    }
    const worked=dlg.locator('[data-action="worked"]');if(await worked.getAttribute('aria-expanded')!=='true')await worked.click();
    assert.ok((await dlg.locator('.tutor-reply').allTextContents()).some(text=>text.trim()===q.version[locale].working),JSON.stringify(await dlg.locator('.tutor-reply').allTextContents()));
  }
  assert.deepEqual(errors,[]);
});
