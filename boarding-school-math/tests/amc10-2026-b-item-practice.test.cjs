'use strict';
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/amc10-2026-b-item-practice.js'),bank=pack.forPaper('amc10',2026,'B');
const languages=['ko','en','zh-Hans'];

test('2026 AMC 10B has 25 distinct, complete trilingual item-specific exercises',()=>{
  assert.equal(Object.keys(bank).length,25);
  assert.equal(pack.forPaper('amc10',2026,'A'),null);
  for(let n=1;n<=25;n++){
    const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);
    assert.match(q.answer,/^[+-]?(?:\d+(?:\.\d+)?|\d+\/\d+)$/);
    for(const locale of languages){const v=q.version[locale];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.split('\n').filter(Boolean).length>=3);}
  }
  for(const locale of languages)assert.equal(new Set(Object.values(bank).map(q=>q.version[locale].prompt)).size,25);
  assert.equal(bank[5].answer,'91');
  assert.equal(bank[13].answer,'1/3');
  assert.equal(bank[17].answer,'35');
  assert.match(bank[5].version.ko.working,/45·2\/2 = 45/);
  assert.match(bank[13].version.ko.working,/4cos/);
  assert.match(bank[17].version.ko.working,/F < 30/);
  assert.equal(bank[12].answer,'35/128');
  for(const locale of languages)assert.match(bank[12].version[locale].working,/ballot|ballot|选票|정리/i);
});

test('all 2026 AMC 10B questions select their own direct bank entry over concept practice',()=>{
  const c={console};c.window=c;vm.createContext(c);
  for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
  const paper={program:'amc10',year:2026,form:'B'},study=c.GFIELDPaperReviewStudy.paperFor(paper);
  assert.equal(Object.keys(study.itemSpecific).length,25);
  const m=c.GFIELDContestPracticeMatch.bankFor(paper,study);
  for(let n=1;n<=25;n++){assert.equal(m.info[n].status,'direct',`Q${n}`);assert.equal(m.bank[n].number,n);assert.equal(m.bank[n].answer,bank[n].answer);}
});

let server,browser,base;
before(async()=>{
  server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile())return res.writeHead(404).end();res.writeHead(200,{'Content-Type':({'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json'})[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);});
  await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;browser=await chromium.launch({executablePath:process.env.GFIELD_CHROME_EXECUTABLE});
});
after(async()=>{await browser?.close();server?.closeAllConnections();if(server)await new Promise(r=>server.close(r));});

test('Q12 2026 AMC 10B checks 35/128 and displays the corrected ballot-theorem solution in all locales',async t=>{
  const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'});t.after(()=>page.close());const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  await page.goto(base+'/competition-paper-review.html?grade=9&program=amc10&year=2026&form=B&locale=ko#amc10-2026B-q12',{waitUntil:'domcontentloaded'});
  const dlg=page.locator('#paper-tutor[open]');await dlg.locator('.tutor-steps').waitFor();
  const entry=dlg.locator('.tutor-practice-entry[data-action="practice"]');await entry.waitFor();assert.equal(await entry.textContent(),'유사문제');await entry.click();
  const q=bank[12];
  for(const locale of languages){
    await dlg.locator(`[data-tutor-lang="${locale}"]`).click();assert.equal((await dlg.locator('.tutor-prompt').textContent()).trim(),q.version[locale].prompt);
    if(locale==='ko'){await dlg.locator('input[name="answer"]').fill(q.answer);await dlg.locator('[data-action="grade"]').click();assert.ok((await dlg.locator('.tutor-feedback').textContent()).trim());}
    const worked=dlg.locator('[data-action="worked"]');if(await worked.getAttribute('aria-expanded')!=='true')await worked.click();
    const solution=dlg.locator('.tutor-reply').filter({hasText:'14 + 14 + 6 + 1 = 35'});
    assert.equal(await solution.count(),1,locale+' solution arithmetic is visible');
    assert.ok(await solution.locator('.math-fraction').count(),locale+' fractions render as numerator/denominator layout');
  }
  assert.deepEqual(errors,[]);
});
