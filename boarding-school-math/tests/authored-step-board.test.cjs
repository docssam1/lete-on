'use strict';
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const languages=['ko','en','zh-Hans'];
function context(){
  const c={console};c.window=c;vm.createContext(c);
  for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','competition/paper-edition-catalog.js','prototypes/motion-ink.js','prototypes/motion-handwriting.js','prototypes/ink-2023-core.js','prototypes/motion-authored-steps.js'])vm.runInContext(read(f),c,{filename:f});
  const source=read('shared/paper-tutor.js');
  vm.runInContext('let pack=null,lang="ko";'+source.slice(source.indexOf('  const motionBase='),source.indexOf('  const clearMotion='))+';globalThis.audit={motionFiles,sceneFor,specificSceneFor,set(p,l){pack=p;lang=l;paperLoads.set(paperKey(p.paper),true)}}',c);
  c.GFIELDProcessPlayer={};return c;
}
test('all 52 authored packs keep specific renderers first; every other localized step has exact nonempty ink',()=>{
  const c=context(),counts={amc10:[0,0,0],amc12:[0,0,0],aime:[0,0,0]};let totalSteps=0,multipart=0,boardSteps=0;
  for(const program of Object.keys(counts))for(const year of c.GFIELDAMCOriginalPaperLibrary.studyYearsFor(program))for(const form of c.GFIELDAMCOriginalPaperLibrary.formsFor(program,year)){
    const paper={program,year,form},entry=c.GFIELDPublicPaperEditions.solutionEntryFor(program,year,form);
    const pack=program==='aime'?c.GFIELDPaperReviewStudy.solutionPackFor(paper):JSON.parse(read(entry.url.replace(/^\.\//,'')));
    assert.ok(pack);counts[program][0]++;
    for(const f of c.audit.motionFiles(paper)||[])vm.runInContext(read('prototypes/'+f.split('?')[0]),c);
    for(const item of pack.items){
      counts[program][1]++;
      for(const [li,locale] of languages.entries()){
        c.audit.set(pack,locale);const v=item.versions[locale],specific=c.audit.specificSceneFor(item.number,v.steps.length);
        if(!li&&specific.scene)counts[program][2]++;
        if(!li)totalSteps+=v.steps.length;
        for(let k=0;k<=v.steps.length;k++){
          const found=c.audit.sceneFor(item.number,v,k);assert.ok(found.scene);
          if(specific.scene){assert.equal(found.scene.render,specific.scene.render);continue;}
          assert.equal(found.scene.kind,'authored-equations');const svg=found.scene.render(k,1,li);
          if(!k){assert.equal(svg,'');continue;}
          assert.match(svg,/<g class="sb-handwritten-math/);assert.doesNotMatch(svg,/\b(?:NaN|undefined|Infinity)\b/);
          assert.ok(svg.includes('<desc data-authored-step="'+k+'">'+c.GFIELDProcessInk.esc(v.steps[k-1])+'</desc>'));
          assert.match(svg,/aria-current="step"/);
          // Every handwritten row of every part concatenates back to the exact authored source. No algebra is inferred,
          // and no part is taller than the standard board, so a long step is never shrunk to fit.
          const api=c.GFIELDAuthoredStepBoard;let rows='';
          assert.equal(found.scene.pages,api.pagesFor(v.steps[k-1]));
          for(let page=0;page<found.scene.pages;page++){
            const part=api.create(v.steps,k,page),partSvg=part.render(k,1,li);
            assert.equal(part.render.viewBox,'0 0 500 275','part '+(page+1)+' keeps the standard height');
            assert.ok(Array.from(partSvg.matchAll(/<title>/g)).length<=api.ROWS_PER_PAGE);
            if(found.scene.pages>1)assert.match(partSvg,new RegExp('· '+['부분','Part','部分'][li]+' '+(page+1)+'/'+found.scene.pages+'</text>'));
            else assert.doesNotMatch(partSvg,new RegExp(['부분','Part','部分'][li]+' \\d+/'));
            rows+=Array.from(partSvg.matchAll(/<title>([\s\S]*?)<\/title>/g),m=>m[1]).join('');
            if(page===0)assert.equal(partSvg,svg,'part 1 is the default board');
          }
          assert.equal(api.create(v.steps,k,found.scene.pages),null,'no part beyond the last');
          assert.equal(rows,c.GFIELDProcessInk.esc(v.steps[k-1]));
          boardSteps++;if(found.scene.pages>1)multipart++;
          assert.equal(found.scene.render(k+1,1,li),'','cannot draw a future step');
          const start=found.scene.render(k,0,li);assert.doesNotMatch(start,/class="sb-handwritten-math/);
        }
      }
    }
  }
  assert.deepEqual(counts,{amc10:[18,450,146],amc12:[18,450,198],aime:[16,240,0]});assert.equal(totalSteps,3466);console.log("authored-board step-locales",boardSteps,"in more than one part",multipart);
});
test('missing steps stay absent; a prose-only step and unsupported glyphs are preserved without invented math',()=>{
  const c=context(),api=c.GFIELDAuthoredStepBoard;
  for(const steps of [undefined,[],[''],[null]])assert.equal(api.create(steps,1),null);
  const lines=['변수를 정하고 조건을 읽으세요.','Read the conditions carefully.','先读清条件。'];
  for(let li=0;li<3;li++){
    const board=api.create([lines[li]],1),svg=board.render(1,1,li);
    assert.ok(svg.includes(c.GFIELDProcessInk.esc(lines[li])));assert.doesNotMatch(svg,/<(?:circle|polygon|polyline)\b/);
  }
  const source='z = −3/7; log₂(x) ≤ √5';const svg=api.create([source,'FINAL_SENTINEL = 999'],1).render(1,1,1);
  assert.ok(svg.includes(c.GFIELDProcessInk.esc(source)));assert.doesNotMatch(svg,/FINAL_SENTINEL|999/);
});
test('the board is named in short natural locale labels and highlights the whole step at once',()=>{
  const c=context(),api=c.GFIELDAuthoredStepBoard,{C}=c.GFIELDProcessInk;
  const names=[['풀이 판서','단계'],['Worked solution','Step'],['解题板书','步骤']];
  const luminance=hex=>{const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b;};
  const board=api.create(['z = 3 + 4','So z is 7.'],1);
  assert.deepEqual(Array.from(board.labels),names.map(([name])=>name));
  assert.doesNotMatch(board.labels.join('|'),/아닙니다|not a |非|diagram|도형/i);
  for(const [li,[name,word]] of names.entries())for(const progress of [0,1]){
    const svg=board.render(1,progress,li);
    assert.ok(svg.includes('>'+name+' · '+word+' 1 / 2</text>'),'one-line label in locale '+li);
    // Light teal fill with a teal outline, already present before the first pen stroke exists.
    const rect=(svg.match(/<rect\b[^>]*>/g)||[]).find(r=>r.includes('fill="'+C.light+'"'));
    assert.ok(rect&&rect.includes('stroke="'+C.teal+'"'),'highlight in locale '+li+' at progress '+progress);
    if(!progress)assert.doesNotMatch(svg,/sb-handwritten-math/);
  }
  assert.ok(1.05/(luminance(C.light)+.05)>=1.15,'highlight fill is distinguishable from the white board');
});
let server,browser,base;
before(async()=>{
  server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return res.writeHead(404).end();res.writeHead(200,{'Content-Type':({'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json'})[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);});
  await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.GFIELD_CHROME_EXECUTABLE});
});
after(async()=>{await browser?.close();server?.closeAllConnections();if(server)await new Promise(r=>server.close(r));});
for(const program of ['amc10','amc12','aime'])test(program+' tutor synchronizes locale, ink, controls and answer gate offline with reduced motion',async t=>{
  const p=await browser.newPage({viewport:{width:844,height:390},reducedMotion:'reduce'});t.after(()=>p.close());const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  const form=program==='aime'?'II':'A',year=2026;
  await p.goto(base+'/competition-paper-review.html?grade=9&program='+program+'&year='+year+'&form='+form+'&locale=en#'+program+'-'+year+form+'-q1',{waitUntil:'domcontentloaded'});
  const d=p.locator('#paper-tutor[open]');await d.locator('.tutor-art-label').waitFor();
  // Before the first step: a short natural label in every locale; English stays selected afterwards.
  for(const [locale,text] of [['ko','풀이 판서 · 시작하기'],['zh-Hans','解题板书 · 开始'],['en','Worked solution · Begin']]){
    await d.locator('[data-tutor-lang="'+locale+'"]').click();assert.equal(await d.locator('.tutor-art-label').textContent(),text);
  }
  await d.locator('[data-action=next]').click();const host=d.locator('[data-board-kind="authored-equations"]');await host.locator('svg path').first().waitFor();
  for(const locale of languages){
    await d.locator('[data-tutor-lang="'+locale+'"]').click();
    assert.equal(await host.getAttribute('data-stage'),'1');assert.equal(await host.getAttribute('data-playing'),'false');
    const expected=await p.evaluate(([program,year,form,locale])=>program==='aime'?GFIELDPaperReviewStudy.solutionPackFor({program,year,form}).items[0].versions[locale].steps[0]:fetch('./competition/paper-solutions/'+program+'-'+year+'-a.json').then(r=>r.json()).then(p=>p.items[0].versions[locale].steps[0]),[program,year,form,locale]);
    assert.equal(await host.locator('desc[data-authored-step]').textContent(),expected);
    // One short label line, then a light-teal highlight and every stroke fully inside the visible board.
    const head={ko:'풀이 판서 · 단계',en:'Worked solution · Step','zh-Hans':'解题板书 · 步骤'}[locale];
    assert.match(await host.locator('svg text').first().textContent(),new RegExp('^'+head+' 1 / \\d+$'));
    const look=await host.locator('g.tutor-authored-ink').evaluate(g=>{
      const rect=g.querySelector('rect'),style=getComputedStyle(rect),frame=g.ownerSVGElement.getBoundingClientRect(),C=window.GFIELDProcessInk.C;
      const within=b=>b.left>=frame.left-1&&b.right<=frame.right+1&&b.top>=frame.top-1&&b.bottom<=frame.bottom+1;
      const resolve=c=>{const i=document.createElement('i');i.style.color=c;document.body.append(i);const v=getComputedStyle(i).color;i.remove();return v;};
      const ink=[...g.querySelectorAll('.sb-handwritten-math')];
      return {fill:style.fill,stroke:style.stroke,light:resolve(C.light),teal:resolve(C.teal),boxed:within(rect.getBoundingClientRect()),written:ink.length,inked:ink.every(w=>within(w.getBoundingClientRect()))};
    });
    assert.equal(look.fill,look.light);assert.equal(look.stroke,look.teal);
    assert.ok(look.boxed,'highlight is not clipped');assert.ok(look.written>0&&look.inked,'handwriting is not clipped');
    assert.equal(await d.locator('.tutor-current-text').getAttribute('aria-current'),'step');
    assert.equal(await d.locator('[data-action=showAnswer]').count(),0);assert.equal(await d.locator('.tutor-key').count(),0);
    assert.doesNotMatch(await host.innerHTML(),/\b(?:NaN|undefined|Infinity)\b/);
    assert.ok(await p.locator('#paper-tutor').evaluate(e=>e.scrollWidth<=e.clientWidth+2));
    assert.ok(await host.locator('svg').evaluate(e=>{const r=e.getBoundingClientRect();return r.y>=0&&r.bottom<=innerHeight;}));
  }
  await d.locator('[data-action=next]').click();await host.locator('[data-ink-step="2"]').waitFor();
  await d.locator('[data-action=prev]').click();assert.equal(await host.getAttribute('data-stage'),'1');
  while(!await d.locator('[data-action=next]').isDisabled())await d.locator('[data-action=next]').click();
  assert.equal(await d.locator('.tutor-key').count(),0);await d.locator('[data-fold=answer] summary').click();await d.locator('[data-action=showAnswer]').click();assert.equal(await d.locator('.tutor-key').count(),1);
  await d.locator('[data-action=prev]').click();assert.equal(await d.locator('.tutor-key').count(),0);
  // Exam lock still closes the helper, including a drawn fallback.
  await p.evaluate(()=>{window.GFIELDOriginalPaperExam={isRunning:()=>true};});
  await d.locator('[data-action=next]').click();assert.equal(await p.locator('#paper-tutor').evaluate(e=>e.open),false);assert.deepEqual(errors,[]);
});
test('normal motion uses the existing quick draw and replay controls without advancing the authored step',async t=>{
  const p=await browser.newPage({reducedMotion:'no-preference'});t.after(()=>p.close());
  await p.goto(base+'/competition-paper-review.html?grade=9&program=amc10&year=2026&form=A&locale=en#amc10-2026A-q1',{waitUntil:'networkidle'});
  const d=p.locator('#paper-tutor[open]');await d.locator('[data-action=next]').click();
  const host=d.locator('[data-board-kind="authored-equations"]');
  assert.equal(await host.getAttribute('data-playing'),'true');
  await p.waitForFunction(()=>document.querySelector('[data-board-kind="authored-equations"]')?.dataset.playing==='false');
  assert.equal(await host.getAttribute('data-stage'),'1');
  const prose=await d.locator('.tutor-current-text').textContent();
  await host.locator('summary').click();await host.locator('.sb-motion-replay').click();
  assert.equal(await host.getAttribute('data-playing'),'true');await host.locator('.sb-motion-finish').click();
  assert.equal(await host.getAttribute('data-playing'),'false');assert.equal(await d.locator('.tutor-current-text').textContent(),prose);
  await d.locator('[data-tutor-lang=ko]').click();assert.equal(await host.getAttribute('data-stage'),'1');assert.equal(await host.getAttribute('data-playing'),'false');
});
test('missing authored steps retain concept-only guidance, not a fake board',async t=>{
  const p=await browser.newPage({reducedMotion:'reduce'});t.after(()=>p.close());
  await p.goto(base+'/competition-paper-review.html?grade=9&program=amc10&year=2026&form=A&locale=en',{waitUntil:'networkidle'});
  await p.evaluate(async()=>{const paper={program:'amc10',year:2026,form:'A'},pack=await fetch('./competition/paper-solutions/amc10-2026-a.json').then(r=>r.json());pack.items[0].versions.en.steps=[];GFIELDPaperTutor.sync(paper,pack,'en');});
  await p.locator('#paper-tutor-open').click();const d=p.locator('#paper-tutor[open]');assert.equal(await d.locator('.tutor-motion svg').count(),0);assert.equal(await d.locator('[data-action=next]').count(),0);
  await d.locator('[data-fold=ask] summary').click();await d.locator('[data-action=start]').click();assert.ok((await d.locator('.tutor-reply').textContent()).length>0);assert.equal(await d.locator('.tutor-motion svg').count(),0);
});
test('stacked fractions in the explanation are named in the tutor language',async t=>{
  const p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'});t.after(()=>p.close());
  await p.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  await p.goto(base+'/competition-paper-review.html?grade=9&program=amc10&year=2026&form=A&locale=en#amc10-2026A-q1',{waitUntil:'domcontentloaded'});
  await p.locator('#paper-tutor[open] .tutor-art-label').waitFor();
  // In each language, walk the steps until the current explanation contains a stacked fraction.
  const found=await p.evaluate(()=>{
    const nav=document.getElementById('tutor-list'),board=document.getElementById('tutor-board'),out={};
    for(const lang of ['ko','en','zh-Hans']){
      document.querySelector('[data-tutor-lang="'+lang+'"]').click();
      search:for(let n=1;n<=25;n++){
        nav.querySelector('[data-action=pick][data-number="'+n+'"]').click();
        for(let k=0;k<12;k++){
          const next=board.querySelector('.tutor-steps [data-action=next]');if(!next||next.disabled)break;next.click();
          const fractions=[...board.querySelectorAll('.tutor-current-text .math-fraction')];
          if(fractions.length){out[lang]=fractions.map(f=>({label:f.getAttribute('aria-label'),parts:Array.from(f.children,c=>c.textContent)}));break search;}
        }
      }
    }
    return out;
  });
  const name={ko:([a,b])=>b+'분의 '+a,en:([a,b])=>a+' over '+b,'zh-Hans':([a,b])=>b+'分之'+a};
  for(const locale of languages){
    assert.ok(found[locale]?.length,'a stacked fraction is found in '+locale);
    for(const f of found[locale])assert.equal(f.label,name[locale](f.parts),locale+' fraction name');
  }
});
