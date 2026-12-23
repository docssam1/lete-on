'use strict';
// Question-specific practice tiers for AMC 10 / AMC 12 / AIME, shown inside the board-solving view, plus the
// long-step board parts. Targeted file: pure matcher tests first, then local-only (no network) browser checks.
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const languages=['ko','en','zh-Hans'];
function context(){
  const c={console};c.window=c;vm.createContext(c);
  for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
  return c;
}
// Every recent form with its study paper, matched practice and the item's own source concepts.
function census(){
  const c=context(),rows=[];
  const library=c.GFIELDAMCOriginalPaperLibrary,reference=c.GFIELDAMCOriginalItemConceptReference;
  for(const program of ['amc10','amc12','aime'])for(const year of library.studyYearsFor(program))for(const form of library.formsFor(program,year)){
    const paper={program,year,form},study=c.GFIELDPaperReviewStudy.paperFor(paper),result=c.GFIELDContestPracticeMatch.bankFor(paper,study);
    for(const item of study.items)rows.push({paper,number:item.number,info:result.info[item.number],exercise:result.bank[item.number],concepts:reference.referenceFor(program,year,form,item.number).sourceConcepts});
  }
  return {c,rows};
}
const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));

test('matcher tiers: exact only for a reviewed identical concept set; otherwise honest partial or unavailable',()=>{
  const {match,REVIEWED_EXACT}=context().GFIELDContestPracticeMatch;
  const reviewed={tags:['difference-of-squares'],answer:'75'};
  const unreviewed={tags:['difference-of-squares'],answer:'76'};
  const superset={tags:['difference-of-squares','factoring'],answer:'1'};
  const other={tags:['geometry-x'],answer:'1'};
  assert.ok(REVIEWED_EXACT.includes('difference-of-squares=75'));
  let r=match(['difference-of-squares'],[other,reviewed]);
  assert.deepEqual([r.status,r.total,r.covered,r.exercise],['exact',1,1,reviewed]);
  // The same concept set is not enough: an exercise nobody reviewed is only a shared-concept match.
  r=match(['difference-of-squares'],[unreviewed]);assert.deepEqual([r.status,r.covered,r.total],['shared',1,1]);
  // Extra concepts in the exercise: it covers everything but is not exact.
  r=match(['difference-of-squares'],[superset]);assert.deepEqual([r.status,r.covered,r.total],['shared',1,1]);
  r=match(['difference-of-squares','area'],[reviewed]);assert.deepEqual([r.status,r.covered,r.total],['shared',1,2]);
  // Most of the question's concepts first, then the rarer concept; the answer never takes part.
  const wide=match(['a','b','c'],[{tags:['c'],answer:'1'},{tags:['a','b'],answer:'2'}]);assert.deepEqual(Array.from(wide.shared),['a','b']);
  const rare=match(['a','b'],[{tags:['a'],answer:'1'},{tags:['b'],answer:'2'}],new Map([['a',100],['b',2]]));assert.deepEqual(Array.from(rare.shared),['b']);
  // No shared concept, no concept data, no bank: a plain "not available", never a stand-in exercise.
  for(const [concepts,bank] of [[['zzz'],[reviewed]],[[],[reviewed]],[['difference-of-squares'],[]],[undefined,[reviewed]]]){
    r=match(concepts,bank);assert.equal(r.status,'unavailable');assert.equal(r.exercise,null);assert.equal(r.covered,0);
  }
});

test('all 1,140 recent AMC 10 / AMC 12 / AIME questions: tier counts, traceability and no AMC 8 mix-up',()=>{
  const {c,rows}=census(),tally={};
  assert.equal(rows.length,1140);
  const m=c.GFIELDContestPracticeMatch;assert.equal(m.bankFor({program:'amc8',year:2026,form:''},{items:[]}),null);
  for(const r of rows){
    const key=r.paper.program+':'+r.info.status;tally[key]=(tally[key]||0)+1;
    assert.ok(r.exercise,'every question currently has at least one shared concept');
    // Traceable: the stated shared concepts are exactly the overlap of the question's tags and the exercise's tags.
    const overlap=r.concepts.filter(t=>r.exercise.tags.includes(t));
    assert.ok(same(Array.from(r.info.shared),overlap),r.paper.program+r.paper.year+r.paper.form+' Q'+r.number);
    assert.equal(r.info.covered,overlap.length);assert.equal(r.info.total,r.concepts.length);assert.ok(r.info.covered>=1&&r.info.covered<=r.info.total);
    if(r.info.status==='exact'){assert.ok(same(r.exercise.tags,r.concepts));assert.ok(m.REVIEWED_EXACT.includes(r.exercise.tags.slice().sort().join('+')+'='+r.exercise.answer));}
    else assert.ok(!(same(r.exercise.tags,r.concepts)&&m.REVIEWED_EXACT.includes(r.exercise.tags.slice().sort().join('+')+'='+r.exercise.answer)),'a reviewed identical set is always reported as exact');
    for(const lang of languages){const v=r.exercise.version[lang];assert.ok(v.prompt&&v.hint&&v.working,lang);}
  }
  assert.deepEqual(tally,{'amc10:exact':10,'amc10:shared':440,'amc12:exact':9,'amc12:shared':441,'aime:exact':2,'aime:shared':238});
  // How much of each question's concept set the linked exercise covers (the rest is not practised).
  const coverage={};for(const r of rows)if(r.info.status==='shared'){const k=r.info.covered+'/'+r.info.total;coverage[k]=(coverage[k]||0)+1;}
  assert.deepEqual(coverage,{'1/1':25,'1/2':395,'1/3':510,'1/4':53,'2/2':28,'2/3':92,'2/4':16});
  // The matcher never invents: every linked exercise is a row of the existing bank.
  const bank=c.GFIELDPaperReviewConceptPractice;for(const r of rows)assert.ok(bank.includes(r.exercise));
  // Every reviewed signature is in the bank, and every bank exercise whose tags equal some question's tags is reviewed.
  const signatures=new Set(bank.map(e=>e.tags.slice().sort().join('+')+'='+e.answer));
  for(const s of m.REVIEWED_EXACT)assert.ok(signatures.has(s),s);
  assert.equal(m.REVIEWED_EXACT.length,16);
  const exactExercises=new Set(rows.filter(r=>r.info.status==='exact').map(r=>r.exercise));assert.equal(exactExercises.size,16);
  for(const e of bank)if(rows.some(r=>same(r.concepts,e.tags)))assert.ok(exactExercises.has(e),'unreviewed exercise has an identical concept set: '+e.tags.join('+'));
});

// Independent re-derivation of the 16 reviewed exercises (brute force or exact arithmetic), not read off the bank's answer.
test('the 16 reviewed exact exercises: answers re-derived independently and shown in the worked line in all three languages',()=>{
  const c=context(),bank=c.GFIELDPaperReviewConceptPractice,key=e=>e.tags.slice().sort().join('+');
  const gcd=(a,b)=>b?gcd(b,a%b):a;const frac=(n,d)=>{const g=gcd(Math.abs(n),Math.abs(d));return d/g===1?String(n/g):n/g+'/'+d/g;};
  const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
  const derived={
    'angle-chasing+angle-sum+isosceles-triangle':()=>String(128/2),
    'am-gm-inequality':()=>{let best=Infinity;for(let x=1;x<=64;x++)if(64%x===0)best=Math.min(best,x+64/x);for(let x=.5;x<=128;x+=.5)best=Math.min(best,x+64/x);return String(best);},
    'chicken-mcnugget-theorem':()=>{let last=0;for(let n=1;n<=200;n++){let ok=false;for(let a=0;a*4<=n&&!ok;a++)if((n-4*a)%5===0)ok=true;if(!ok)last=n;}return String(last);},
    'combinatorial-game':()=>{const win=[false];for(let s=1;s<=7;s++)win[s]=[1,2,3].some(t=>t<=s&&!win[s-t]);return String([1,2,3].find(t=>!win[7-t]));},
    'complex-number+exponent':()=>{let [re,im]=[1,0];for(let i=0;i<8;i++)[re,im]=[re-im,re+im];assert.equal(im,0);return String(re);},
    'difference-of-squares':()=>String(38**2-37**2),
    'expected-value+geometric-distribution':()=>{let e=0;for(let k=1;k<=400;k++)e+=k*.75**(k-1)*.25;return String(Math.round(e));},
    'extremal-argument+pigeonhole-principle':()=>{const subsets=(k,from=1,cur=[])=>cur.length===k?[cur]:from>12?[]:[...subsets(k,from+1,[...cur,from]),...subsets(k,from+1,cur)];for(let k=1;k<=12;k++)if(subsets(k).every(s=>s.some((x,i)=>i&&x-s[i-1]===1)))return String(k);},
    'bijection+multiset-permutations':()=>String(new Set(perms([...'AAABB']).map(p=>p.join(''))).size),
    'arithmetic-sequence+summation':()=>{let s=0;for(let k=2;k<=30;k+=2)s+=k;return String(s);},
    'data-and-graph-interpretation+mean':()=>String(6*14-5*12),
    'fraction+telescoping':()=>{let n=0,d=1;for(let k=1;k<=9;k++){n=n*k*(k+1)+d;d=d*k*(k+1);const g=gcd(n,d);n/=g;d/=g;}return frac(n,d);},
    'trigonometric-identity+trigonometry':()=>{const s=[5,13],cos=[1*s[1]**2-2*s[0]**2,s[1]**2];return frac(cos[0],cos[1]);},
    'cone+cylinder+volume':()=>String(3*4),
    'law-of-cosines+triangle-area+trigonometry':()=>String(Math.round(5*5+7*7-2*5*7*Math.cos(Math.PI/3))),
    'logical-deduction':()=>{const hits=new Set();for(const p of perms([0,1,2,3])){const [A,B,C,D]=p;if(A<B&&D>B&&C!==0&&C!==3)hits.add(D+1);}assert.equal(hits.size,1);return String([...hits][0]);}
  };
  const reviewedBank=bank.filter(e=>Object.hasOwn(derived,key(e)));assert.equal(reviewedBank.length,16);
  for(const e of reviewedBank){
    const got=derived[key(e)]();
    assert.equal(e.answer,got,key(e));
    for(const lang of languages)assert.ok(e.version[lang].working.includes(e.answer),key(e)+' '+lang+': worked line shows the answer');
    // The worked line is the same text in every language, so it is what must agree across languages.
    assert.equal(e.version.ko.working,e.version.en.working,key(e));assert.equal(e.version.ko.working,e.version['zh-Hans'].working,key(e));
  }
});

let server,browser,base;
before(async()=>{
  server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!f.startsWith(root+path.sep)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return res.writeHead(404).end();res.writeHead(200,{'Content-Type':({'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json'})[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);});
  await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.GFIELD_CHROME_EXECUTABLE});
});
after(async()=>{await browser?.close();server?.closeAllConnections();if(server)await new Promise(r=>server.close(r));});
function routeReview(page, { program, year, form, conceptOnly = false, commonBoard = false }) {
  const paper = [program, year, String(form || '').toLowerCase()].join('-');
  return page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== base) return route.abort();
    if (conceptOnly && url.pathname === '/competition/' + paper + '-item-practice.js') return route.abort();
    if (commonBoard && url.pathname.endsWith('/motion-' + paper + '.js')) return route.abort();
    return route.continue();
  });
}

async function open(t,{viewport,locale='en',program,year,form,number,reducedMotion='reduce',conceptOnly,commonBoard}){
  const p=await browser.newPage({viewport,reducedMotion});t.after(()=>p.close());
  p.setDefaultTimeout(6500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await routeReview(p, { program, year, form, conceptOnly, commonBoard });
  await p.goto(base+'/competition-paper-review.html?grade=9&program='+program+'&year='+year+'&form='+form+'&locale='+locale+'#'+program+'-'+year+form+'-q'+number,{waitUntil:'domcontentloaded'});
  const d=p.locator('#paper-tutor[open]');await d.locator('.tutor-steps').waitFor();
  return {p,d,errors};
}
const lang=async(d,locale)=>{await d.locator('[data-tutor-lang="'+locale+'"]').click();};
const labelsExact={ko:'같은 개념 연습',en:'Same-concept practice','zh-Hans':'同概念练习'};
const labelsShared={ko:'개념 연습',en:'Concept practice','zh-Hans':'概念练习'};

test('board view: an exact-concept question labels its practice as same-concept, not as a similar problem',async t=>{
  const {rows}=census();
  const hit=rows.find(r=>r.info.status==='exact'&&r.paper.program==='aime')||rows.find(r=>r.info.status==='exact');
  const {d,errors}=await open(t,{viewport:{width:1366,height:768},...hit.paper,number:hit.number,conceptOnly:true});
  await d.locator('[data-action=next]').click();
  for(const locale of languages){
    await lang(d,locale);
    const button=d.locator('.tutor-figure-practice,.tutor-practice-entry[data-action=practice]').first();
    assert.equal(await button.textContent(),labelsExact[locale]);assert.equal(await button.getAttribute('data-practice-basis'),'exact');
    assert.doesNotMatch(await button.textContent(),/유사|similar|同类/i,'no similar-problem claim on the button');
    await button.click();
    const basis=d.locator('.tutor-practice-basis');assert.equal(await basis.getAttribute('data-practice-basis'),'exact');
    const text=await basis.textContent(),n=hit.info.total;
    const expected={ko:'이 문항과 개념 '+n+'개가 모두 같은',en:'exactly the same '+n+' concept','zh-Hans':'与本题 '+n+' 个概念完全相同'}[locale];
    assert.ok(text.includes(expected),locale+': '+text);
    assert.match(text,{ko:/같은 유형의 문제라는 뜻은 아니에요/,en:/not the problem type/,'zh-Hans':/并不表示题型相同/}[locale]);
    assert.equal(await d.locator('.tutor-kicker').textContent(),labelsExact[locale]);
    assert.ok((await d.locator('.tutor-prompt').textContent()).length>10);
    await d.locator('[data-action=askMode]').click();
  }
  assert.deepEqual(errors,[]);
});

test('board view: a partial match says how many of the question\'s concepts it covers, in every language',async t=>{
  const {rows}=census();
  const hit=rows.find(r=>r.info.status==='shared'&&r.info.covered===1&&r.info.total===3&&r.paper.program==='amc10');
  const {d,errors}=await open(t,{viewport:{width:1366,height:768},...hit.paper,number:hit.number,conceptOnly:true});
  await d.locator('[data-action=next]').click();
  for(const locale of languages){
    await lang(d,locale);
    const button=d.locator('.tutor-figure-practice,.tutor-practice-entry[data-action=practice]').first();
    assert.equal(await button.textContent(),labelsShared[locale]);assert.equal(await button.getAttribute('data-practice-basis'),'shared');
    await button.click();
    const text=await d.locator('.tutor-practice-basis').textContent();
    assert.match(text,{ko:/개념 3개 중 1개만 다루는 연습이에요\. 같은 유형의 유사문제는 아니에요/,en:/Covers 1 of this question’s 3 concepts\. It is concept practice, not a similar problem of the same type/,'zh-Hans':/只覆盖本题 3 个概念中的 1 个/}[locale]);
    assert.doesNotMatch(await d.locator('.tutor-kicker').textContent(),/Same-concept|같은 개념 연습|同概念/);
    await d.locator('[data-action=askMode]').click();
  }
  assert.deepEqual(errors,[]);
});

test('board view: with no linked exercise the practice entry is a plain "not ready" note, at step 0 and on the board',async t=>{
  const {d,p,errors}=await open(t,{viewport:{width:1366,height:768},program:'amc10',year:2026,form:'A',number:1,conceptOnly:true});
  // Replace the matcher with one that links nothing for question 1; everything else stays real.
  await p.evaluate(async()=>{
    const real=window.GFIELDContestPracticeMatch,paper={program:'amc10',year:2026,form:'A'};
    window.GFIELDContestPracticeMatch={bankFor(paper,study){const r=real.bankFor(paper,study);delete r.bank[1];r.info[1]={status:'unavailable',total:2,covered:0,shared:[]};return r;}};
    const pack=await fetch('./competition/paper-solutions/amc10-2026-a.json').then(r=>r.json());
    GFIELDPaperTutor.sync(paper,pack,'en');
  });
  await d.locator('[data-action=pick][data-number="1"]').click();
  const pending={ko:'연습 준비 중',en:'Practice not ready yet','zh-Hans':'练习暂未提供'};
  for(const locale of languages){
    await lang(d,locale);
    // Step 0: the note sits in the step row; no practice button of any kind.
    assert.equal(await d.locator('[data-action=practice]').count(),0);
    assert.equal(await d.locator('.tutor-practice-pending').textContent(),pending[locale]);
  }
  await d.locator('[data-action=next]').click();
  for(const locale of languages){
    await lang(d,locale);
    assert.equal(await d.locator('[data-action=practice]').count(),0);
    const note=d.locator('.tutor-figure-action .tutor-practice-pending');assert.equal(await note.textContent(),pending[locale]);
    assert.equal(await note.getAttribute('data-practice-basis'),'unavailable');assert.equal(await d.locator('.tutor-prompt').count(),0,'no exercise is invented');
  }
  // Asking for a similar problem gets the honest answer, in the chosen language.
  await lang(d,'en');await d.locator('[data-fold=ask] summary').click();await d.locator('input[name=question]').fill('similar problem');await d.locator('.tutor-question button[type=submit]').click();
  assert.match(await d.locator('.tutor-reply').textContent(),/No practice problem is linked to this question yet/);
  await lang(d,'zh-Hans');await d.locator('input[name=question]').fill('同类题');await d.locator('.tutor-question button[type=submit]').click();
  assert.match(await d.locator('.tutor-reply').textContent(),/本题暂时没有可链接的练习题/);
  assert.equal(await d.locator('[data-action=practice]').count(),0);assert.deepEqual(errors,[]);
});

// AIME 2023 I question 15 has a multipart second step on the English fallback board.
async function longStep(d){await d.locator('[data-action=next]').click();await d.locator('[data-action=next]').click();await d.locator('[data-board-kind="authored-equations"] svg path').first().waitFor();}
const metrics=host=>host.evaluate(h=>{
  const svg=h.querySelector('svg'),vb=svg.viewBox.baseVal,r=svg.getBoundingClientRect(),scale=Math.min(r.width/vb.width,r.height/vb.height);
  return {viewBox:[vb.width,vb.height],px:25*scale,top:r.top,bottom:r.bottom,left:r.left,right:r.right};
});
for(const [width,height,minPx] of [[844,390,14],[568,320,10]])test('long step on a '+width+'x'+height+' landscape screen is written in legible parts, never shrunk ('+minPx+'px or more)',async t=>{
  const {p,d,errors}=await open(t,{viewport:{width,height},program:'aime',year:2023,form:'I',number:15,commonBoard:true});
  await longStep(d);
  const host=d.locator('[data-board-kind="authored-equations"]');
  const pages=await p.evaluate(()=>GFIELDAuthoredStepBoard.pagesFor(GFIELDPaperReviewStudy.solutionPackFor({program:'aime',year:2023,form:'I'}).items[14].versions.en.steps[1]));
  assert.ok(pages>1,'the worked step needs more than one part: '+pages);
  const pager=d.locator('.tutor-board-pager');assert.equal(await pager.locator('.tutor-board-pager-count').textContent(),'1/'+pages);
  assert.match(await host.locator('svg text').first().textContent(),new RegExp('^Worked solution · Step 2 / \\d+ · Part 1/'+pages+'$'));
  let m=await metrics(host);assert.deepEqual(m.viewBox,[500,275]);assert.ok(m.px>=minPx,'handwriting is '+m.px.toFixed(1)+'px');
  const prose=await d.locator('.tutor-current-text').textContent();
  assert.equal(await pager.locator('[data-action=boardPrev]').isDisabled(),true);
  const seen=[];
  for(let part=1;part<=pages;part++){
    if(part>1)await pager.locator('[data-action=boardNext]').click();
    assert.equal(await pager.locator('.tutor-board-pager-count').textContent(),part+'/'+pages);
    assert.equal(await host.getAttribute('data-stage'),'2','the step does not change when the part does');
    assert.equal(await d.locator('.tutor-current-text').textContent(),prose,'explanation stays on the same step');
    assert.match(await d.locator('.tutor-step-count').textContent(),/2 \/ \d+/);
    assert.equal(await d.locator('.tutor-key').count(),0,'no answer before it is asked for');
    m=await metrics(host);assert.ok(m.px>=minPx,'part '+part+' handwriting is '+m.px.toFixed(1)+'px');
    // Part controls and the drawing are fully in view, and the controls are touch-sized.
    const box=await pager.evaluate(e=>{const r=e.getBoundingClientRect(),b=[...e.querySelectorAll('button')].map(x=>{const q=x.getBoundingClientRect();return [q.width,q.height];});return {r:[r.left,r.top,r.right,r.bottom],b};});
    assert.ok(box.r[0]>=0&&box.r[2]<=width&&box.r[1]>=0&&box.r[3]<=height,'part controls inside the screen');
    assert.ok(box.b.every(([w,h])=>w>=44&&h>=44));assert.ok(m.top>=0&&m.bottom<=height);
    seen.push(await host.evaluate(h=>Array.from(h.querySelectorAll('title'),x=>x.textContent).join('')));
  }
  assert.equal(await pager.locator('[data-action=boardNext]').isDisabled(),true);
  // The parts, in order, are exactly the authored step.
  const step=await p.evaluate(()=>GFIELDPaperReviewStudy.solutionPackFor({program:'aime',year:2023,form:'I'}).items[14].versions.en.steps[1]);
  assert.equal(seen.join(''),step);
  // Going back a step or forward resets to part 1; so does leaving for another question.
  await pager.locator('[data-action=boardPrev]').click();assert.equal(await d.locator('.tutor-board-pager-count').textContent(),(pages-1)+'/'+pages);
  await d.locator('[data-action=prev]').click();await d.locator('[data-action=next]').click();
  assert.equal(await d.locator('.tutor-board-pager-count').textContent(),'1/'+pages);
  // Switching language keeps the step and never leaves a part that does not exist.
  for(let part=1;part<pages;part++)await pager.locator('[data-action=boardNext]').click();
  for(const locale of ['zh-Hans','ko','en']){
    await lang(d,locale);
    const label=await host.locator('svg text').first().textContent();
    const [,part,total]=/(\d+)\/(\d+)$/.exec(label)||[];
    if(total)assert.ok(Number(part)<=Number(total),locale+' '+label);
    const counter=await d.locator('.tutor-board-pager-count').count()?await d.locator('.tutor-board-pager-count').textContent():'';
    if(counter)assert.ok(Number(counter.split('/')[0])<=Number(counter.split('/')[1]),locale+' '+counter);
  }
  assert.deepEqual(errors,[]);
});

test('compact landscape: part controls and the practice button share one row without overlapping or overflowing',async t=>{
  const {d,errors}=await open(t,{viewport:{width:568,height:320},program:'aime',year:2023,form:'I',number:15,commonBoard:true});
  await longStep(d);
  const layout=await d.evaluate(dialog=>{
    const row=dialog.querySelector('.tutor-figure-action'),pager=row.querySelector('.tutor-board-pager'),practice=row.querySelector('.tutor-figure-practice');
    const a=pager.getBoundingClientRect(),b=practice.getBoundingClientRect(),r=row.getBoundingClientRect();
    return {pagerRight:a.right,practiceLeft:b.left,practiceRight:b.right,rowRight:r.right,rowBottom:r.bottom,practiceBottom:b.bottom,pagerBottom:a.bottom,overflowX:dialog.scrollWidth>dialog.clientWidth+2,label:practice.textContent};
  });
  assert.ok(layout.pagerRight<=layout.practiceLeft+1,'no overlap '+JSON.stringify(layout));
  assert.ok(layout.practiceRight<=layout.rowRight+1&&layout.practiceBottom<=layout.rowBottom+1&&layout.pagerBottom<=layout.rowBottom+1,'inside the row '+JSON.stringify(layout));
  assert.equal(layout.overflowX,false);assert.ok(layout.label.length>0);
  assert.deepEqual(errors,[]);
});

// Concept-only fallback and item-level practice have different learner-facing wording.
// A sentence that mentions a similar problem is allowed only when it denies it ("… is not a similar problem of the same type").
const SIMILAR=/유사|similar|同类|类似/i,DENIES=/아니에요|아닙니다|\bnot\b|并非|不是|并不/i;
const sentences=text=>text.split(/(?<=[.。!?！？])\s*/).map(s=>s.trim()).filter(Boolean);
const unqualifiedClaims=text=>sentences(text).filter(s=>SIMILAR.test(s)&&!DENIES.test(s));
test('claim detector: flags an unqualified promise, accepts a denial, in all three languages',()=>{
  for(const s of ['이 문항의 힌트, 풀이 단계, 유사문제에 답할 수 있어요.','I can help with a hint, a worked step or a similar problem for this question.','可以就本题查看提示、分步解答或同类题。','Similar problems solved: 1 of 2','同类题已答对 1 / 2 道','오답·미응답의 유사문제 2개 중 1개 정답'])assert.equal(unqualifiedClaims(s).length,1,s);
  for(const s of ['같은 유형의 유사문제는 아니에요.','It is concept practice, not a similar problem of the same type.','这是概念练习，不是同题型的同类题。','연결된 개념 연습이에요. 같은 유형의 문제는 아니에요.'])assert.deepEqual(unqualifiedClaims(s),[],s);
});

const directWording={
  intro:{ko:'이 문항의 힌트, 풀이 단계, 유사문제에 답할 수 있어요. 아래에서 하나를 골라 보세요.',en:'I can help with a hint, a worked step or a similar problem for this question. Choose one below.','zh-Hans':'可以就本题查看提示、分步解答或同类题。请从下方选择。'},
  concept:{ko:'힌트에서 필요한 개념을 먼저 짚고 유사문제에서 다시 써 보세요.',en:'Identify the idea in the hint, then use it in the similar problem.','zh-Hans':'先从提示中找出用到的概念，再用它解同类题。'},
  time:{ko:'시간을 재지 않고 유사문제를 먼저 풀어 보세요.',en:'Try the similar problem without a timer.','zh-Hans':'先不计时，独立完成同类题。'},
  button:{ko:'유사문제',en:'Similar problem','zh-Hans':'同类题'},
  progress:{ko:'오답·미응답의 유사문제 1개 중 0개 정답',en:'Similar problems solved: 0 of 1','zh-Hans':'同类题已答对 0 / 1 道'}
};
// Concept-level wording for AMC 10 / AMC 12 / AIME (linked exercise exists) and the pending wording (nothing linked).
const conceptWording={
  intro:{ko:'이 문항의 힌트, 풀이 단계, 연결된 개념 연습에 답할 수 있어요. 개념 연습은 겹치는 개념으로 고른 것이라 같은 유형의 문제는 아니에요. 아래에서 하나를 골라 보세요.',en:'I can help with a hint, a worked step or concept practice linked to this question. The practice is chosen by overlapping concepts, so it is not a same-type problem. Choose one below.','zh-Hans':'可以就本题查看提示、分步解答或关联的概念练习。概念练习是按重叠概念挑选的，并非同题型的题目。请从下方选择。'},
  concept:{ko:'힌트에서 필요한 개념을 먼저 짚은 뒤, 연결된 개념 연습에서 그 개념을 다시 써 보세요. 같은 유형의 문제는 아니에요.',en:'Identify the idea in the hint, then use it again in the linked concept practice. It is not a same-type problem.','zh-Hans':'先从提示中找出用到的概念，再在关联的概念练习中再用一次。这不是同题型的题目。'},
  time:{ko:'시간을 재지 않고 연결된 개념 연습을 먼저 풀어 보세요. 같은 유형의 문제는 아니에요.',en:'Try the linked concept practice without a timer. It is not a same-type problem.','zh-Hans':'先不计时，独立完成关联的概念练习。这不是同题型的题目。'},
  progress:{ko:'오답·미응답의 개념 연습 1개 중 0개 정답 · 겹치는 개념 기준, 같은 유형 아님',en:'Concept practice solved: 0 of 1 · by shared concept, not same type','zh-Hans':'概念练习已答对 0 / 1 道 · 按重叠概念，非同题型'}
};
const pendingWording={
  intro:{ko:'이 문항의 힌트와 풀이 단계에 답할 수 있어요. 연결된 연습문제는 아직 없어요. 아래에서 하나를 골라 보세요.',en:'I can help with a hint or a worked step for this question. No practice problem is linked to it yet. Choose one below.','zh-Hans':'可以就本题查看提示或分步解答。本题暂时没有关联的练习题。请从下方选择。'},
  concept:{ko:'힌트에서 필요한 개념을 먼저 짚고, 풀이 단계에서 그 개념이 어디에 쓰이는지 확인하세요.',en:'Identify the idea in the hint, then find where the worked steps use it.','zh-Hans':'先从提示中找出用到的概念，再看解题步骤在哪里用到它。'},
  time:{ko:'시간을 재지 않고 풀이 단계를 하나씩 따라가며 직접 써 보세요.',en:'Work through the steps one at a time without a timer, writing each line yourself.','zh-Hans':'先不计时，逐步照着解题步骤自己写出每一行。'}
};


// Opens the helper on one question (deep link, one page language), then returns every helper / coach string a learner can
// see for it: the intro reply, the suggestion buttons, the practice entry, the review guidance for each stated reason
// (the question is marked wrong in the report evidence) and the report progress label.
async function openCopy(t,{program,year,form,number,locale,conceptOnly=false,unlinked=false}){
  const p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'});t.after(()=>p.close());
  p.setDefaultTimeout(6500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  // Remember the arguments of the page's own tutor sync so the progress label can be refreshed after the evidence changes.
  await p.addInitScript(()=>{let real;Object.defineProperty(window,'GFIELDPaperTutor',{configurable:true,get(){return real;},set(v){real=Object.freeze({sync:(...a)=>{window.__lastSync=a;return v.sync(...a);}});}});});
  if(unlinked)await p.addInitScript(n=>{let real;Object.defineProperty(window,'GFIELDContestPracticeMatch',{configurable:true,get(){return real;},set(v){real={...v,bankFor(paper,study){const r=v.bankFor(paper,study);delete r.bank[n];r.info[n]={status:'unavailable',total:2,covered:0,shared:[]};return r;}};}});},number);
  await routeReview(p, { program, year, form, conceptOnly });
  const query='grade=9&program='+program+'&year='+year+(form?'&form='+form:'')+'&locale='+locale;
  await p.goto(base+'/competition-paper-review.html?'+query+'#'+program+'-'+year+(form||'')+'-q'+number,{waitUntil:'domcontentloaded'});
  const d=p.locator('#paper-tutor[open]');await d.locator('.tutor-steps,.tutor-practice-bar').first().waitFor();
  const out={};
  await d.locator('[data-fold=ask] summary').click();
  out.chips=await d.locator('.tutor-help button').allTextContents();
  await d.locator('input[name=question]').fill('zzqx');await d.locator('.tutor-question button[type=submit]').click();
  out.intro=await d.locator('.tutor-reply').textContent();
  const entry='.tutor-figure-practice,.tutor-practice-entry,.tutor-practice-pending';
  out.entries=await d.locator(entry).allTextContents();
  await d.locator('[data-action=next]').click();
  out.entries.push(...await d.locator(entry).allTextContents());
  out.guidance={};
  for(const reason of ['concept','time']){
    await p.evaluate(({reason,number})=>{
      document.querySelector('.review-report').hidden=false;
      const list=document.getElementById('report-review-items-list');list.textContent='';
      const li=document.createElement('li');Object.assign(li.dataset,{reviewQuestion:String(number),reviewStatus:'wrong',reviewAnswer:'B',reviewReason:reason});list.append(li);
      GFIELDPaperTutor.sync(...window.__lastSync);
    },{reason,number});
    await p.evaluate(()=>document.getElementById('tutor-report-open').click());
    out.guidance[reason]=await d.locator('.tutor-guidance').textContent();
  }
  out.progress=await p.locator('#tutor-report-progress').textContent();
  out.errors=errors;
  return out;
}
const everyString=o=>[...o.chips,o.intro,...o.entries,o.guidance.concept,o.guidance.time,o.progress];

for(const program of ['amc10','amc12','aime'])test(program+': concept-only fallback identifies the limits of the linked practice in all languages',async t=>{
  // One linked-by-concept question per program (shared tier, so the progress label states the concept scope).
  const hit=census().rows.find(r=>r.paper.program===program&&r.info.status==='shared');
  for(const locale of languages){
    const got=await openCopy(t,{...hit.paper,number:hit.number,locale,conceptOnly:true});
    for(const text of everyString(got))assert.deepEqual(unqualifiedClaims(text),[],program+' '+locale+': "'+text+'"');
    assert.equal(got.intro,conceptWording.intro[locale]);
    assert.equal(got.guidance.concept,conceptWording.concept[locale]);assert.equal(got.guidance.time,conceptWording.time[locale]);
    assert.equal(got.progress,conceptWording.progress[locale]);
    // The practice entry exists and says "concept practice"; never the direct-pair name.
    assert.ok(got.entries.length>0&&got.entries.every(e=>e===labelsShared[locale]||e===labelsExact[locale]),JSON.stringify(got.entries));
    assert.ok(!got.chips.includes(directWording.button[locale]),'no "similar problem" suggestion button');
    assert.deepEqual(got.errors,[]);
  }
});

for(const program of ['amc10','amc12','aime'])test(program+': with nothing linked the helper copy takes the honest pending state, not a practice promise',async t=>{
  const hit=census().rows.find(r=>r.paper.program===program);
  for(const locale of languages){
    const got=await openCopy(t,{...hit.paper,number:hit.number,locale,conceptOnly:true,unlinked:true});
    for(const text of everyString(got))assert.deepEqual(unqualifiedClaims(text),[],program+' '+locale+': "'+text+'"');
    assert.equal(got.intro,pendingWording.intro[locale]);
    assert.equal(got.guidance.concept,pendingWording.concept[locale]);assert.equal(got.guidance.time,pendingWording.time[locale]);
    assert.ok(got.entries.length>0&&got.entries.every(e=>e==={ko:'연습 준비 중',en:'Practice not ready yet','zh-Hans':'练习暂未提供'}[locale]),JSON.stringify(got.entries));
    assert.equal(got.progress, '', 'an unlinked item is excluded from the practice total');
    assert.deepEqual(got.errors,[]);
  }
});

for (const [program, form] of [['amc8', ''], ['amc10', 'A'], ['amc12', 'B'], ['aime', 'I']]) {
  test(program + ': item-level practice is available from the helper and report in all languages', async t => {
    for (const locale of languages) {
      const got = await openCopy(t, { program, year: 2026, form, number: 1, locale });
      assert.equal(got.intro, directWording.intro[locale]);
      assert.equal(got.guidance.concept, directWording.concept[locale]);
      assert.equal(got.guidance.time, directWording.time[locale]);
      assert.equal(got.progress, directWording.progress[locale]);
      assert.ok(got.entries.length > 0 && got.entries.every(entry => entry === directWording.button[locale]), locale + ' ' + JSON.stringify(got.entries));
      assert.deepEqual(got.errors, []);
    }
  });
}

async function checkLandscapePractice(drawing, prompt, answer, submit, layout){
  const [art, text, field, button] = await Promise.all(
    [drawing, prompt, answer, submit].map(locator => locator.boundingBox())
  );
  for(const box of [art,text,field,button]){
    assert.ok(box&&box.y>=0&&box.y+box.height<=390,JSON.stringify(box));
  }
  if(layout==='tutor'){
    assert.ok(text.y+text.height<=art.y,'the practice prompt sits above its drawing');
    assert.ok(Math.max(art.x+art.width,text.x+text.width)<=field.x,'answer controls are to the right of both');
  }else{
    assert.ok(art.x+art.width<=text.x&&text.y+text.height<=field.y);
  }
  assert.ok(field.height>=44&&button.height>=44);
}

test('the updated 2022 AIME II trapezoid practice keeps old work and shares new completion across both views', async t => {
  const paper = {program:'aime', year:2022, form:'II'};
  const {p,d,errors} = await open(t,{viewport:{width:844,height:390},locale:'ko',...paper,number:15});
  await p.evaluate(() => {
    localStorage.setItem('gfield-reviewed-practice-v1:aime:2022:II',JSON.stringify({14:true,15:true}));
    localStorage.setItem('gfield-study-notebook:v1:aime:2022:II',JSON.stringify({
      15:{note:'내 복습 기록',practice:true,addedAt:1}
    }));
  });
  await p.reload({waitUntil:'domcontentloaded'});
  await d.locator('.tutor-steps').waitFor();
  assert.equal(await d.locator('#tutor-list [data-number="14"]').getAttribute('data-done'),'true');
  assert.equal(await d.locator('#tutor-list [data-number="15"]').getAttribute('data-done'),null);
  for(const locale of languages){
    await lang(d,locale);
    await d.locator('.tutor-figure-practice,.tutor-practice-entry[data-action=practice]').first().click();
    const prompt=d.locator('.tutor-prompt');
    assert.match(await prompt.textContent(),/√313/);
    const drawing=d.locator('#tutor-stage .tutor-practice-figure svg[role=img]');
    assert.equal(await drawing.count(),1);
    await checkLandscapePractice(drawing,prompt,d.locator('.tutor-answer input'),d.locator('.tutor-answer button[type=submit]'),'tutor');
    await d.locator('[data-action=askMode]').click();
  }

  const desk=base+'/prototypes/study-desk.html?program=aime&year=2022&form=II&number=15&locale=ko&board=review&explain=1';
  await p.goto(desk+'&notebook=1');
  const board=p.locator('#study-board-window');
  const note=board.locator('[data-note-number="15"]');
  assert.equal(await note.locator('textarea').inputValue(),'내 복습 기록');
  assert.equal(await note.locator('.sb-solved').count(),0);
  await note.locator('[data-sb=twinNote]').click();
  const prompt=board.locator('.sb-twin-prompt');
  assert.match(await prompt.textContent(),/√313/);
  const drawing=board.locator('.sb-twin-figure svg[role=img]');
  assert.equal(await drawing.count(),1);
  assert.equal(await board.locator('[data-practice-construction=height]').count(),0);
  const form=board.locator('form[data-for=practice]');
  await checkLandscapePractice(drawing,prompt,form.locator('input'),form.locator('button[type=submit]'));
  await form.locator('input').fill('672');
  await form.locator('button[type=submit]').click();
  assert.equal(await form.getByRole('status').getAttribute('data-status'),'wrong');
  await form.locator('input').fill('156');
  await form.locator('button[type=submit]').click();
  assert.equal(await form.getByRole('status').getAttribute('data-status'),'right');
  await board.locator('[data-sb=practiceWork]').click();
  assert.match(await board.locator('.sb-twin-note').last().textContent(),/프톨레마이오스/);
  assert.equal(await board.locator('[data-practice-construction=height]').count(),1);
  assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('gfield-reviewed-practice-v1:aime:2022:II'))),
    {14:true,15:true,'15:cyclic-trapezoid-v2':true});
  await board.locator('.sb-nav-notes').click();
  assert.equal(await note.locator('.sb-solved').count(),1);
  assert.equal(await note.locator('textarea').inputValue(),'내 복습 기록');

  await p.goto(base+'/competition-paper-review.html?grade=9&program=aime&year=2022&form=II&locale=ko#aime-2022II-q15',{waitUntil:'domcontentloaded'});
  await d.locator('.tutor-steps').waitFor();
  assert.equal(await d.locator('#tutor-list [data-number="15"]').getAttribute('data-done'),'true');
  assert.deepEqual(errors,[]);
});
