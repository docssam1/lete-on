'use strict';
const {before,after,test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'), http=require('node:http'), path=require('node:path');
const {chromium,webkit}=require('playwright');
const engine=process.env.GFIELD_NAV_QA_ENGINE==='webkit'?webkit:chromium;
let browser,server,base=process.env.GFIELD_TUTOR_BASE_URL;
before(async()=>{
  if(!base){
    const root=path.resolve(__dirname,'..');
    server=http.createServer((req,res)=>{
      const f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
      if(!f.startsWith(root+path.sep)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return res.writeHead(404).end();
      res.writeHead(200,{'Content-Type':({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.json':'application/json','.svg':'image/svg+xml'})[path.extname(f)]||'application/octet-stream'});
      fs.createReadStream(f).pipe(res);
    });
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));base='http://127.0.0.1:'+server.address().port;
  }
  browser=await engine.launch(engine===chromium?{executablePath:process.env.GFIELD_CHROME_EXECUTABLE}:{});
});
after(async()=>{await browser?.close();if(server){server.closeAllConnections();await new Promise(r=>server.close(r));}});
function pageFor(t,options={}){
  return browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce',...options}).then(p=>{t.after(()=>p.close());p.setDefaultTimeout(6500);return p;});
}
async function resize(p,size){
  await p.setViewportSize(size);
  await p.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[size.width,size.height]);
  await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
}
async function leftOf(rail,content){
  const a=await rail.boundingBox(),b=await content.boundingBox();
  assert.ok(a&&b&&a.width>0&&b.width>=240,'both columns are usable '+JSON.stringify({a,b,viewport:rail.page().viewportSize()}));
  assert.ok(a.x+a.width<=b.x+2&&a.y<b.y+b.height&&a.y+a.height>b.y,'question numbers stay to the left of the reading pane');
}
async function fits(p,selector){
  assert.ok(await p.locator(selector).evaluate(el=>el.scrollWidth<=el.clientWidth+2),'no horizontal scrolling '+selector);
}
for(const locale of ['ko','en','zh-Hans']){
  test('review rail, switching and rotation preserve the current ink step in '+locale,async t=>{
    const p=await pageFor(t);
    await p.goto(base+'/competition-paper-review.html?grade=7&program=amc8&year=2024&locale='+locale+'#amc8-2024-q6',{waitUntil:'domcontentloaded'});
    const d=p.locator('#paper-tutor[open]'),panel=d.locator('#tutor-list-panel'),rail=d.locator('#tutor-list'),stage=d.locator('#tutor-stage'),toggle=d.locator('.tutor-list-toggle'),motion=d.locator('.tutor-motion');
    await motion.locator('svg').waitFor();
    assert.equal(await d.locator('#tutor-board > .tutor-note').count(),0,'rendered base diagram has no load-failure notice');
    assert.equal(await panel.isVisible(),false);await toggle.click();assert.equal(await panel.isVisible(),true);
    for(const [w,h] of [[568,320],[844,390],[768,1024],[1360,900]]){
      await resize(p,{width:w,height:h});
      // The portrait tablet stage uses display:contents. Measure the rendered drawing instead.
      const content=w===768?'#tutor-stage .tutor-motion svg':'#tutor-stage';
      await leftOf(rail,p.locator(content));
      assert.equal(await panel.isVisible(),true);await fits(p,'#paper-tutor');await fits(p,content);
      const q=panel.locator('[data-number="25"]');assert.equal(await q.count(),1);
      if(h<600){const r=await q.boundingBox();assert.ok(r.width>=44&&r.height>=44,'44px question target');}
    }
    await resize(p,{width:844,height:390});
    const art=await motion.locator('svg').boundingBox(),next=await d.locator('[data-action="next"]').boundingBox();
    assert.ok(art.y<390&&art.y+art.height>80&&next.y>=0&&next.y+next.height<=390,'diagram and Next within landscape viewport '+JSON.stringify({art,next}));
    await panel.locator('[data-number="25"]').click();
    assert.equal(await panel.locator('[aria-current="true"]').getAttribute('data-number'),'25');
    await d.locator('[data-action="next"]').click();
    await motion.locator('[data-ink-step="1"]').waitFor();
    const stepText=await d.locator('.tutor-current-text').innerText();
    for(const [w,h] of [[390,844],[844,390]]){
      await resize(p,{width:w,height:h});
      assert.equal(await motion.getAttribute('data-stage'),'1');
      assert.equal(await d.locator('.tutor-current-text').innerText(),stepText);
    }
    await leftOf(rail,stage);await panel.locator('[data-number="1"]').click();
    assert.equal(await motion.getAttribute('data-stage'),'0');assert.equal(await panel.locator('[aria-current="true"]').getAttribute('data-number'),'1');
  });
}
test('standalone desk has a usable left rail when rotating a phone',async t=>{
  const p=await pageFor(t);await p.goto(base+'/prototypes/study-desk.html?board=review&program=amc8&year=2024&number=6&explain=1&locale=ko',{waitUntil:'domcontentloaded'});
  const d=p.locator('#study-board-window[open]'),rail=d.locator('.sb-nav'),sheet=d.locator('.sb-sheet');
  await sheet.locator('.sb-motion svg').waitFor();
  await d.locator('[data-sb=mobileList]').click();assert.equal(await sheet.isVisible(),false);
  for(const width of [568,844]){await resize(p,{width,height:320});await leftOf(rail,sheet);await fits(p,'#study-board-window');}
  await rail.locator('[data-number="25"]').click();assert.equal(await rail.locator('[aria-current="true"]').getAttribute('data-number'),'25');assert.equal(await sheet.isVisible(),true);
});
function expectOnFigure(figure,selector,svg){
  return figure.evaluate((f,{selector,svg})=>{
    const button=f.querySelector(selector),drawing=f.querySelector(svg);
    if(!button||!drawing)return false;
    const b=button.getBoundingClientRect(),s=drawing.getBoundingClientRect();
    return b.width>=44&&b.height>=44&&b.bottom<=s.top+2&&b.left>=f.getBoundingClientRect().left-1;
  },{selector,svg});
}
for(const [locale,width,height] of [['ko',844,390],['en',390,844],['zh-Hans',1360,900]]){
  test('on-board practice opens the matching exercise and restores ink in '+locale,async t=>{
    const p=await pageFor(t);await resize(p,{width,height});
    await p.goto(base+'/competition-paper-review.html?grade=7&program=amc8&year=2025&locale='+locale+'#amc8-2025-q6',{waitUntil:'domcontentloaded'});
    const d=p.locator('#paper-tutor[open]'),f=d.locator('#tutor-stage .tutor-figure'),open=f.locator('[data-action=practice]'),back=d.locator('[data-action=askMode]');
    await open.waitFor();assert.equal(await d.locator('[data-action=practice]:visible').count(),1);
    await d.locator('[data-action=next]').click();await f.locator('[data-ink-step="1"]').waitFor();
    assert.ok(await expectOnFigure(f,'[data-action=practice]','.tutor-motion svg'),'tap target on board, clear of ink');
    const description=await d.locator('.tutor-current-text').innerText();
    const exercise=await p.evaluate(l=>{const q=window.GFIELDAMC8ReviewPractice.forPaper('amc8',2025,'')[6];const span=document.createElement('span');window.GFIELDMathText.append(span,q.version[l].prompt,{preserveLanguage:true});return {prompt:span.textContent,answer:String(q.answer)};},locale);
    await open.click();
    assert.equal(await d.locator('.tutor-prompt').textContent(),exercise.prompt);
    await back.waitFor();assert.ok(await back.evaluate(b=>document.activeElement===b));
    const input=d.locator('.tutor-answer input');await input.fill(exercise.answer);await d.locator('.tutor-answer button[type=submit]').click();assert.equal(await input.isDisabled(),true);
    await back.click();
    assert.equal(await f.locator('.tutor-motion').getAttribute('data-stage'),'1');
    assert.equal(await d.locator('.tutor-current-text').innerText(),description);
    assert.equal(await d.locator('.tutor-numbers [aria-current=true]').getAttribute('data-number'),'6');
    assert.ok(await open.evaluate(b=>document.activeElement===b));
    await open.click();assert.equal(await input.inputValue(),exercise.answer);
  });
}
test('an open paper and notebook reflect practice solved from another study tab',async t=>{
  const context=await browser.newContext({viewport:{width:844,height:390},reducedMotion:'reduce'});
  t.after(()=>context.close());
  const paper=await context.newPage();
  paper.setDefaultTimeout(6500);
  const query='program=amc8&year=2023&locale=en';
  await paper.goto(base+'/competition-paper-review.html?grade=7&'+query,{waitUntil:'networkidle'});
  const official=await paper.evaluate(()=>GFIELDAMCOriginalAnswerKeyReference.answerFor('amc8',2023,'',1).correctAnswer);
  await paper.locator('[data-question="1"][data-field="answer"]').selectOption(official,{force:true});
  await paper.locator('#apply-answer-key').click();
  await paper.locator('.review-form-actions button[type="submit"]').click();
  const report=paper.locator('#tutor-report-progress');
  assert.match(await report.innerText(),/0 of 24/);
  await paper.locator('#tutor-report-open').click();
  const tutor=paper.locator('#paper-tutor[open]');
  const question=tutor.locator('[data-number="7"]');
  await question.click();
  await tutor.locator('[data-action="next"]').click();
  const ink=tutor.locator('.tutor-motion[data-stage="1"] svg');
  await ink.waitFor();
  const more=tutor.locator('details[data-fold="more"]');
  await more.locator('summary').click();
  await more.getByRole('button',{name:'Add to notebook'}).click();
  const [notebook]=await Promise.all([
    paper.waitForEvent('popup'),more.getByRole('link',{name:/Open my notebook/}).click()
  ]);
  const practice=await context.newPage();
  practice.setDefaultTimeout(6500);
  const note=notebook.locator('[data-note-number="7"]');
  const noteText=note.locator('textarea');
  await noteText.fill('Sketch the rectangle first.');
  const ask=tutor.locator('details[data-fold="ask"]');
  await ask.locator('summary').click();
  const questionDraft=ask.locator('input[name="question"]');
  await questionDraft.fill('Why does x equal 15?');
  await questionDraft.focus();
  await practice.goto(base+'/prototypes/study-desk.html?board=review&'+query+'&number=7&explain=1',
    {waitUntil:'networkidle'});
  const practiceBoard=practice.locator('#study-board-window[open]');
  await practiceBoard.locator('[data-sb="twin"]:visible').click();
  const practiceForm=practiceBoard.locator('.sb-answer');
  await practiceForm.locator('input[name="response"]').fill('3');
  await practiceForm.locator('button[type="submit"]').click();
  await practiceBoard.locator('.sb-verdict[data-status="right"]').waitFor();
  await tutor.locator('[data-number="7"][data-done="true"]').waitFor({timeout:3500});
  assert.match(await report.textContent(),/1 of 24/);
  assert.equal(await ink.count(),1);
  assert.equal(await questionDraft.inputValue(),'Why does x equal 15?');
  assert.ok(await questionDraft.evaluate(node=>document.activeElement===node));
  assert.equal(await tutor.locator('[data-number="8"][data-done="true"]').count(),0);
  await note.locator('.sb-solved').waitFor({timeout:3500});
  assert.equal(await noteText.inputValue(),'Sketch the rectangle first.');
});
test('the tutor saves the current question in the shared notebook and records its solved practice',async t=>{
  const p=await pageFor(t);
  await resize(p,{width:844,height:390});
  await p.goto(base+'/competition-paper-review.html?grade=7&program=amc8&year=2023&locale=ko#amc8-2023-q7',{waitUntil:'domcontentloaded'});
  const tutor=p.locator('#paper-tutor[open]');
  const more=tutor.locator('details[data-fold="more"]');
  const stage=tutor.locator('.tutor-motion');
  await stage.locator('svg').waitFor();
  await tutor.locator('[data-action="next"]').click();
  await tutor.locator('.tutor-motion[data-stage="1"] svg').waitFor();
  await more.locator('summary').click();
  await more.getByRole('button',{name:'오답노트에 담기'}).click();
  const link=more.getByRole('link',{name:/내 오답노트 열기/});
  await link.waitFor();
  assert.equal(await stage.getAttribute('data-stage'),'1');
  assert.ok(await link.evaluate(node=>document.activeElement===node));

  await tutor.locator('[data-action="practice"]:visible').click();
  await tutor.locator('.tutor-answer input').fill('3');
  await tutor.locator('.tutor-answer button[type="submit"]').click();
  await tutor.locator('.tutor-complete').waitFor();
  await tutor.locator('[data-action="askMode"]').click();
  assert.equal(await stage.getAttribute('data-stage'),'1');
  const [notebook]=await Promise.all([p.waitForEvent('popup'),link.click()]);
  try{
    const saved=notebook.locator('#study-board-window[open] [data-note-number="7"]');
    await saved.locator('.sb-solved').waitFor();
    const params=new URL(notebook.url()).searchParams;
    assert.deepEqual(['program','year','form','number','locale','notebook'].map(key=>params.get(key)),
      ['amc8','2023','','7','ko','1']);
    assert.equal(await notebook.locator('[data-note-number]').count(),1);
    await saved.locator('textarea').fill('직사각형의 꼭짓점은 한 번만 센다.');
    await saved.getByRole('status').getByText('이 기기에 저장됐어요.').waitFor();
    await notebook.reload();
    assert.equal(await saved.locator('textarea').inputValue(),'직사각형의 꼭짓점은 한 번만 센다.');
  }finally{await notebook.close();}

  await tutor.locator('[data-tutor-lang="en"]').click();
  await more.getByRole('link',{name:/Open my notebook/}).waitFor();
  await tutor.locator('[data-tutor-lang="zh-Hans"]').click();
  await more.getByRole('link',{name:/打开我的错题本/}).waitFor();
  await tutor.locator('.tutor-numbers [data-number="8"]').click();
  await more.locator('summary').click();
  await more.getByRole('button',{name:'加入错题本'}).waitFor();
});
for(const [year,number] of [[2023,7],[2024,6]]){
  test('standalone ink has one practice action on the drawing and restores the worked step '+year,async t=>{
    const p=await pageFor(t);await resize(p,{width:844,height:390});
    await p.goto(base+'/prototypes/study-desk.html?board=review&program=amc8&year='+year+'&number='+number+'&explain=1&locale=ko',{waitUntil:'domcontentloaded'});
    const d=p.locator('#study-board-window[open]'),f=d.locator('.sb-problem .sb-figure'),open=f.locator('[data-sb=twin]');
    await open.waitFor();
    const next=d.locator('[data-sb=workedNext]:visible,[data-sb=nextStep]:visible');await next.click();
    const text=await d.locator('.sb-diagram-steps [aria-current=step]').innerText();
    assert.equal(await d.locator('[data-sb=twin]:visible').count(),1);
    assert.ok(await expectOnFigure(f,'[data-sb=twin]','svg[viewBox]:not(button svg)'));
    await open.click();await d.locator('.sb-practice .sb-answer').waitFor();
    assert.equal(new URL(p.url()).searchParams.get('number'),String(number));
    assert.equal(new URL(p.url()).searchParams.get('practice'),'1');
    await d.locator('[data-sb=original]').click();
    assert.equal(await d.locator('.sb-diagram-steps [aria-current=step]').innerText(),text);
    assert.equal(await d.locator('[data-sb=twin]:visible').count(),1);
  });
}

// A visible element may still be clipped by the independently scrolling drawing or explanation.
async function coreInView(locator,{minHeight=1}={}){
  const m=await locator.evaluate(e=>{
    const r=e.getBoundingClientRect();let left=0,top=0,right=innerWidth,bottom=innerHeight;
    for(let a=e.parentElement;a;a=a.parentElement){
      const s=getComputedStyle(a),q=a.getBoundingClientRect();
      if(s.display==='contents')continue; // Portrait workspace has no box to clip its children.
      if(/auto|scroll|hidden|clip/.test(s.overflowY)){top=Math.max(top,q.top+a.clientTop);bottom=Math.min(bottom,q.top+a.clientTop+a.clientHeight);}
      if(/auto|scroll|hidden|clip/.test(s.overflowX)){left=Math.max(left,q.left+a.clientLeft);right=Math.min(right,q.left+a.clientLeft+a.clientWidth);}
    }
    return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,height:r.height,width:r.width,left,top,clipRight:right,clipBottom:bottom};
  });
  const message=locator.toString()+' '+JSON.stringify(m);
  assert.ok(m.width>0&&m.height>=minHeight&&m.x>=m.left-2&&m.right<=m.clipRight+2&&m.y>=m.top-2,message);
  assert.ok(m.bottom<=m.clipBottom+2,message);
}
for(const [locale,w,h] of [['ko',768,392],['en',768,392],['zh-Hans',768,392],['ko',568,320],['en',568,320],['zh-Hans',568,320],['ko',844,390],['ko',1280,656]]){
  test('entire Q7 diagram, step text and controls share one landscape viewport '+[locale,w,h],async t=>{
    const p=await pageFor(t);await resize(p,{width:w,height:h});
    await p.goto(base+'/competition-paper-review.html?grade=7&program=amc8&year=2023&locale='+locale+'#amc8-2023-q7',{waitUntil:'domcontentloaded'});
    const d=p.locator('#paper-tutor[open]'),svg=d.locator('#tutor-stage .tutor-motion svg').first(),next=d.locator('#tutor-board [data-action=next]'),practice=d.locator('#tutor-stage .tutor-figure [data-action=practice]');
    await svg.waitFor();
    for(let step=0;step<=3;step++){
      await coreInView(svg,{minHeight:95});await coreInView(practice);
      for(const ctrl of [next,d.locator('#tutor-board [data-action=prev]'),d.locator('.tutor-step-count')])await coreInView(ctrl);
      if(step)await coreInView(d.locator('.tutor-current-text'));
      if(step<3){await next.click();await d.locator('.tutor-motion[data-stage="'+(step+1)+'"]').waitFor();}
    }
    assert.equal(await next.isDisabled(),true);
  });
}
test('question emphasis and rotation preserve the full Q7 prompt, drawing and written step',async t=>{
  const p=await pageFor(t);await resize(p,{width:768,height:392});
  await p.goto(base+'/competition-paper-review.html?grade=7&program=amc8&year=2023&locale=en#amc8-2023-q7',{waitUntil:'domcontentloaded'});
  const d=p.locator('#paper-tutor[open]'),show=d.locator('.tutor-prompt-toggle[data-action=prompt]'),stem=d.locator('#tutor-stage-prompt');
  await show.waitFor();await coreInView(stem);
  assert.equal(await show.getAttribute('aria-pressed'),'false');
  await show.focus();await p.keyboard.press('Enter');assert.equal(await show.getAttribute('aria-pressed'),'true');await coreInView(stem);
  await p.keyboard.press('Escape');assert.equal(await show.getAttribute('aria-pressed'),'false');await coreInView(stem);assert.equal(await d.isVisible(),true);
  await show.click();
  await d.locator('[data-action=next]').click();await d.locator('.tutor-motion[data-stage="1"] svg').waitFor();
  await coreInView(stem);
  await resize(p,{width:390,height:844});await coreInView(stem);
  await resize(p,{width:768,height:392});await show.waitFor();await coreInView(stem);
  await coreInView(d.locator('.tutor-motion[data-stage="1"] svg').first(),{minHeight:95});
  await d.locator('[data-fold="ask"] summary').click();
  await d.locator('input[name="question"]').scrollIntoViewIfNeeded();
  await d.locator('[data-action=next]').click();
  await coreInView(d.locator('.tutor-motion[data-stage="2"] svg').first(),{minHeight:95});
  await coreInView(d.locator('.tutor-current-text'));
});


// Take one snapshot without scrolling. A visible paragraph can have clipped lines,
// and an otherwise visible SVG can be covered by the old question overlay.
async function readingSnapshot(dialog,phase){
  const result=await dialog.evaluate(async d=>{
    await document.fonts.ready;
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    const vv=visualViewport,errors=[],boxes=[];
    function inspect(name,selector,minHeight,text=false,minWidth=1){
      const el=d.querySelector(selector);
      if(!el||!el.getClientRects().length||el.closest('[hidden]')){errors.push(name+' hidden');return;}
      const box=el.getBoundingClientRect();
      if(box.height<minHeight||box.width<minWidth)errors.push(name+' too small: '+box.width+' × '+box.height);
      for(const [other,b] of boxes){
        if(Math.min(box.right,b.right)-Math.max(box.left,b.left)>2&&Math.min(box.bottom,b.bottom)-Math.max(box.top,b.top)>2)
          errors.push(name+' overlaps '+other);
      }
      boxes.push([name,box]);
      let left=vv.offsetLeft,top=vv.offsetTop,right=left+vv.width,bottom=top+vv.height;
      for(let a=el;a;a=a.parentElement){
        const s=getComputedStyle(a);
        if(s.visibility==='hidden'||+s.opacity===0){errors.push(name+' invisible');break;}
        if(s.display==='contents')continue;
        if(a!==el||text){
          const r=a.getBoundingClientRect();
          if(s.overflowX!=='visible'){left=Math.max(left,r.left+a.clientLeft);right=Math.min(right,r.left+a.clientLeft+a.clientWidth);}
          if(s.overflowY!=='visible'){top=Math.max(top,r.top+a.clientTop);bottom=Math.min(bottom,r.top+a.clientTop+a.clientHeight);}
        }
        // The portrait controls can be anchored to the dialog outside the scrolling pane.
        if(s.position==='fixed'||(s.position==='absolute'&&a.offsetParent===d))break;
      }
      let rects=[box];
      if(text){
        const range=new Range();range.selectNodeContents(el);
        rects=[...range.getClientRects()].filter(r=>r.width>1&&r.height>1);
        if(!rects.length||!el.textContent.trim())errors.push(name+' empty');
      }
      for(const r of rects){
        if(r.left<left-2||r.top<top-2||r.right>right+2||r.bottom>bottom+2){
          errors.push(name+' clipped: '+JSON.stringify({x:r.left,y:r.top,endX:r.right,endY:r.bottom,left,top,right,bottom}));return;
        }
        for(const x of [.1,.5,.9])for(const y of text?[.5]:[.1,.5,.9]){
          const hit=document.elementFromPoint(r.left+r.width*x,r.top+r.height*y);
          if(!hit||(!el.contains(hit)&&!hit.contains(el))){errors.push(name+' covered by '+hit?.tagName+'#'+hit?.id);return;}
        }
      }
    }
    inspect('question','#tutor-stage-prompt',1,true);
    inspect('ink','.tutor-motion svg',95);
    inspect('explanation','.tutor-current-text',1,true);
    inspect('previous','.tutor-steps [data-action=prev]',44);
    inspect('next','.tutor-steps [data-action=next]',44);
    if(vv.width>vv.height){
      const selected='#tutor-list .tutor-numbers button[aria-current=true]';
      inspect('selected question',selected,44,false,44);
      if(d.querySelector(selected)?.getBoundingClientRect().right>d.querySelector('.tutor-motion svg')?.getBoundingClientRect().left+2)
        errors.push('selected question must stay left of the drawing');
    }
    return {errors,number:d.querySelector('.tutor-numbers [aria-current=true]')?.dataset.number,
      step:d.querySelector('.tutor-motion')?.dataset.stage,language:d.querySelector('[data-tutor-lang][aria-pressed=true]')?.dataset.tutorLang,
      question:d.querySelector('#tutor-stage-prompt')?.textContent,explanation:d.querySelector('.tutor-current-text')?.textContent};
  });
  const {errors,...reading}=result;
  assert.deepEqual(errors,[],phase+' '+JSON.stringify(dialog.page().viewportSize()));
  return reading;
}

// 2 questions × 3 languages × 4 size pairs × 4 views × 2 engines = 192 snapshots.
for(const locale of ['ko','en','zh-Hans'])for(const [number,step] of [[7,3],[25,1]]){
  test('full Q'+number+' reading stays in view on rotation in '+locale,async t=>{
    const p=await pageFor(t,{isMobile:true,hasTouch:true,deviceScaleFactor:2});
    await p.goto(base+'/competition-paper-review.html?grade=7&program=amc8&year=2023&locale='+locale+'#amc8-2023-q'+number,{waitUntil:'domcontentloaded'});
    const d=p.locator('#paper-tutor[open]'),toggle=d.locator('.tutor-prompt-toggle[data-action=prompt]');
    for(let i=1;i<=step;i++){
      await d.locator('.tutor-steps [data-action=next]').tap();
      await d.locator('.tutor-motion[data-stage="'+i+'"] svg').waitFor();
    }
    const expected={number:String(number),step:String(step),language:locale,
      question:await d.locator('#tutor-stage-prompt').textContent(),explanation:await d.locator('.tutor-current-text').textContent()};
    for(const [w,h,lw,lh] of [[390,844,844,390],[390,680,844,270],[320,640,568,320],[690,720,914,468]]){
      await resize(p,{width:w,height:h});
      assert.deepEqual(await readingSnapshot(d,'portrait'),expected);
      await resize(p,{width:lw,height:lh});
      assert.deepEqual(await readingSnapshot(d,'landscape'),expected);
      await toggle.tap();
      assert.equal(await toggle.getAttribute('aria-pressed'),'true');
      assert.deepEqual(await readingSnapshot(d,'emphasis'),expected);
      await toggle.tap();
      assert.equal(await toggle.getAttribute('aria-pressed'),'false');
      await resize(p,{width:w,height:h});
      assert.deepEqual(await readingSnapshot(d,'back to portrait'),expected);
    }
  });
}

test('667×300 rotation keeps Q7 visible without horizontal page overflow',async t=>{
  const p=await pageFor(t,{isMobile:true,hasTouch:true,deviceScaleFactor:2,viewport:{width:375,height:667}});
  await p.goto(base+'/competition-paper-review.html?grade=7&program=amc8&year=2023&locale=ko#amc8-2023-q7',{waitUntil:'domcontentloaded'});
  const d=p.locator('#paper-tutor[open]');
  await d.locator('.tutor-steps [data-action=next]').tap();
  await d.locator('.tutor-motion[data-stage="1"] svg').waitFor();
  const reading=await readingSnapshot(d,'initial portrait');
  assert.equal(reading.number,'7');
  for(const [width,height] of [[667,300],[375,667]]){
    await resize(p,{width,height});
    assert.deepEqual(await readingSnapshot(d,'rotation '+width),reading);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page width at '+width);
  }
});

test('all eight AMC 8 years open their own multilingual practice and return to the same written step',async t=>{
  const p=await pageFor(t);
  for(const year of [2018,2019,2020,2022,2023,2024,2025,2026])for(const locale of ['ko','en','zh-Hans']){
    await p.goto(base+'/competition-paper-review.html?grade=7&program=amc8&year='+year+'&locale='+locale+'#amc8-'+year+'-q1',{waitUntil:'domcontentloaded'});
    const d=p.locator('#paper-tutor[open]'),f=d.locator('#tutor-stage .tutor-figure'),practice=f.locator('[data-action=practice]');
    await practice.waitFor();
    const expected=await p.evaluate(([y,l])=>{const item=window.GFIELDAMC8ReviewPractice.forPaper('amc8',y,'')[1];return {prompt:item.version[l].prompt,answer:String(item.answer)}},[year,locale]);
    assert.equal(await d.locator('.tutor-practice-entry').count(),0,'practice button belongs on its drawing in '+year+' '+locale);
    await d.locator('[data-action=next]').click();await f.locator('.tutor-motion[data-stage="1"] svg').waitFor();
    const step=await d.locator('.tutor-current-text[aria-current=step]').innerText();
    await practice.click();assert.equal(await d.locator('.tutor-prompt').textContent(),expected.prompt);
    const input=d.locator('.tutor-answer input');await input.fill(expected.answer);await d.locator('.tutor-answer button[type=submit]').click();assert.equal(await input.isDisabled(),true);
    await d.locator('[data-action=askMode]').click();assert.equal(await f.locator('.tutor-motion').getAttribute('data-stage'),'1');
    assert.equal(await d.locator('.tutor-current-text[aria-current=step]').innerText(),step,year+' '+locale+' returns to the same step');
  }
});

for(const locale of ['ko','en','zh-Hans']){
  test('Q25 resumes its visible step and Q7 keeps its practice on the stage in '+locale,async t=>{
    const p=await pageFor(t);
    const errors=[];
    p.on('pageerror',error=>errors.push(error.message));
    const route=base+'/competition-paper-review.html?grade=7&program=amc8&locale='+locale+'&year=';
    await p.goto(route+'2023',{waitUntil:'domcontentloaded'});
    const tutor=p.locator('#paper-tutor[open]');
    const next=tutor.locator('[data-action=next]');
    const current=tutor.locator('.tutor-current-text');
    await resize(p,{width:844,height:390});
    await p.locator('#paper-tutor-open').click();
    await tutor.locator('[data-number="25"]').click();
    await next.click();
    await tutor.locator('.tutor-motion[data-stage="1"] svg').waitFor();
    const explanation=await current.innerText();
    await resize(p,{width:390,height:844});
    await coreInView(current);
    await coreInView(tutor.locator('.tutor-motion svg').first());
    const close=tutor.locator('#tutor-close');
    for(const width of [390,320]){
      await resize(p,{width,height:width===390?844:640});
      await close.click();
      await p.locator('#paper-tutor-open').click();
      assert.equal(await tutor.locator('.tutor-numbers [aria-current=true]').getAttribute('data-number'),'25');
      assert.equal(await current.innerText(),explanation);
      // Fixed controls must be fully visible and hit-testable without scrolling to them.
      for(const control of [next,tutor.locator('[data-action=prev]')]){
        assert.ok(await control.evaluate(el=>{
          const b=el.getBoundingClientRect();
          return b.top>=0&&b.bottom<=innerHeight&&b.height>=44&&document.elementFromPoint(b.x+b.width/2,b.y+22)===el;
        }));
      }
    }
    await close.click();
    await p.goto(route+'2025',{waitUntil:'domcontentloaded'});
    await p.locator('#paper-tutor-open').click();
    assert.equal(await tutor.locator('.tutor-numbers [aria-current=true]').getAttribute('data-number'),'1');
    assert.equal(await current.count(),0);
    await p.goto(route+'2023',{waitUntil:'domcontentloaded'});
    await p.locator('#paper-tutor-open').click();
    assert.equal(await current.innerText(),explanation);
    await resize(p,{width:844,height:390});
    await tutor.locator('[data-number="7"]').click();
    await next.click();
    const q7=await current.innerText();
    await tutor.locator('[data-action=practice]').click();
    const prompt=tutor.locator('#tutor-stage .tutor-prompt');
    const chart=tutor.locator('#tutor-stage .tutor-practice-figure svg');
    const answer=tutor.locator('#tutor-board .tutor-answer input');
    await coreInView(prompt);
    await coreInView(chart);
    await coreInView(answer);
    assert.equal(await tutor.locator('#tutor-board .tutor-prompt').count(),0);
    assert.equal(await chart.locator('circle').count(),4,'only the four supplied points');
    assert.ok((await prompt.boundingBox()).x<(await answer.boundingBox()).x);
    await tutor.locator('[data-action=hint]').click();
    assert.equal(await chart.locator('circle').count(),4);
    await answer.fill('3');
    await tutor.locator('[data-action=grade]').click();
    assert.equal(await chart.locator('circle').count(),7,'the three boundary contacts appear only with the working');
    await tutor.locator('[data-action=askMode]').click();
    assert.equal(await current.innerText(),q7);
    assert.equal(await tutor.locator('.tutor-motion').getAttribute('data-stage'),'1');
    await tutor.locator('[data-number="1"]').click();
    await tutor.locator('[data-action=practice]').click();
    await coreInView(prompt);
    assert.equal(await chart.count(),0,'a text-only exercise does not reuse another diagram');
    await close.click();
    await p.locator('[data-field="answer"][data-question="24"]').selectOption('A',{force:true});
    await p.locator('#apply-answer-key').click();
    await p.locator('.review-form-actions button[type="submit"]').click();
    await p.locator('[data-open-tutor="23"]').click();
    assert.equal(await tutor.locator('[aria-current=true]').getAttribute('data-number'),'23','a report link takes priority over a saved position');
    assert.equal(await current.count(),0);
    assert.deepEqual(errors,[]);
  });
}
