const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path'),{chromium}=require('playwright'),pdfFixture=require('./paper-edition-pdf-fixture.cjs'),keys=require('../competition/amc-original-answer-key-reference.js');
let server,browser,base;test.before(async()=>{const root=path.resolve(__dirname,'..');server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.wasm':'application/wasm'})[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);});await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;browser=await chromium.launch({headless:true,executablePath:process.env.GFIELD_CHROME_EXECUTABLE});});test.after(async()=>{await browser.close();await new Promise(r=>server.close(r));});
async function open(extra='',count=25,programme='amc8',published=false,year=2025){const page=await browser.newPage({viewport:{width:1440,height:1000}});if(!published)await page.route('**/competition/paper-edition-catalog.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.GFIELDPublicPaperEditions={entryFor:()=>null,solutionEntryFor:()=>null};'}));await page.route('**/images/past-contests/pdf/**',r=>r.fulfill({contentType:'application/pdf',headers:{'access-control-allow-origin':'*'},body:pdfFixture(count)}));await page.goto(base+'/competition-paper-review.html?program='+programme+'&grade=7&year='+year+extra,{waitUntil:'networkidle'});return page;}
// Quiet disclosures in the helper: open one only when it is closed, then return it.
async function fold(modal,name){const d=modal.locator('details[data-fold="'+name+'"]');await d.waitFor({state:'visible'});if(!await d.evaluate(n=>n.open))await d.locator('summary').first().click();assert.equal(await d.evaluate(n=>n.open),true);return d;}
async function ready(page,count){await page.waitForFunction(n=>document.querySelectorAll('.edited-sheet').length===n&&document.querySelector('#edited-print').disabled===false,count);}
function manuscript(){return {schemaVersion:'gfield-paper-edition-v1',paper:{program:'amc8',year:2025,form:''},items:Array.from({length:25},(_,i)=>({number:i+1,answer:keys.answerFor('amc8',2025,'',i+1).correctAnswer,versions:{en:{stem:'Synthetic QA content: evaluate 1/2 + 1/2.',choices:['1','2','3','4','5'],steps:['Add the fractions with equal denominators.','The numerator sum equals the denominator.']},ko:{stem:'검수용 자체 문항: 1/2 + 1/2의 값을 구하시오.',choices:['1','2','3','4','5'],steps:['분모가 같은 분수의 분자를 더한다.','분자와 분모가 같으므로 1이다.']},'zh-Hans':{stem:'独立编写的测试题：求1/2 + 1/2的值。',choices:['1','2','3','4','5'],steps:['同分母分数相加，分子相加。','分子与分母相等，所以结果为1。']}}}))};}
async function openCatalogue(page, {publicationRights, data, query=''}) {
 const catalogue=fs.readFileSync(path.join(__dirname,'../competition/paper-edition-catalog.js'),'utf8');
 const url='./competition/paper-editions/amc8-2025.json';
 const review={sourceConditions:true,numbersAndChoices:true,diagrams:true,answerParity:true,curriculumTerminology:true,publicationRights};
 const entries=[{program:'amc8',year:2025,form:'',url,status:'approved',review}];
 let requests=0;
 await page.route('**/competition/paper-edition-catalog.js*',r=>r.fulfill({
  contentType:'text/javascript',
  body:catalogue.replace('const entries=Object.freeze([]);','const entries=Object.freeze('+JSON.stringify(entries)+');')
 }));
 await page.route('**/competition/paper-editions/amc8-2025.json',r=>{
  requests++;
  return r.fulfill({json:data});
 });
 await page.route('**/images/past-contests/pdf/**',r=>r.abort());
 await page.goto(base+'/competition-paper-review.html?program=amc8&grade=7&year=2025'+query,{waitUntil:'networkidle'});
 return requests;
}
test('the approved worksheet can be read, printed and resumed with all languages when the source PDF fails',async()=>{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 try{
  const requests=await openCatalogue(page,{publicationRights:true,data:manuscript(),query:'&locale=ko'});
  assert.equal(requests,1);
  assert.equal(await page.evaluate(()=>GFIELDPaperEditions.mode()),'original');
  await page.locator('#book-open').click();
  await page.waitForFunction(()=>document.querySelector('#paper-book').dataset.renderState==='error');
  await page.locator('#edition-edited').click();
  await ready(page,13);
  assert.equal(await page.locator('.edited-sheet').first().getAttribute('lang'),'ko');
  assert.doesNotMatch(await page.locator('#edited-paper-status').textContent(),/불러온 원고/);
  assert.equal(await page.locator('#book-retry').isVisible(),false);
  for(const lang of ['ko','en','zh-Hans']){
   await page.locator('[data-paper-language="'+lang+'"]').click();
   await ready(page,13);
   assert.equal(await page.locator('.edited-sheet').first().getAttribute('lang'),lang);
   assert.equal(await page.locator('.edited-question').count(),25);
   assert.equal(await page.locator('.edited-workspace').count(),25);
   assert.equal(await page.locator('.edited-solution-answer').count(),0);
   await page.locator('#edited-print').click();
   const frame=page.locator('.edited-paper-print-frame[data-pages="13"]');
   await frame.waitFor({state:'attached'});
   assert.equal(await frame.evaluate(node=>node.contentDocument.documentElement.lang),lang);
  }
  await page.locator('#original-exam-start').click();
  await page.locator('#book-tab-answers').click();
  await page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="A"]').click();
  const deadline=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('gfield-original-exam-clock-v1:amc8:2025:')).deadline);
  await page.reload();
  await ready(page,13);
  assert.equal(await page.locator('.edited-sheet').first().getAttribute('lang'),'zh-Hans');
  assert.equal(await page.evaluate(()=>GFIELDOriginalPaperExam.isRunning()),true);
  assert.equal(await page.evaluate(()=>JSON.parse(sessionStorage.getItem('gfield-original-exam-clock-v1:amc8:2025:')).deadline),deadline);
  assert.equal(await page.locator('[data-question="1"][data-field="answer"]').inputValue(),'A');
  assert.equal(await page.locator('[data-paper-language="en"]').isDisabled(),true);
  const answersTab=page.locator('#book-tab-answers');
  if(await answersTab.isVisible())await answersTab.click();
  await page.locator('.review-form-actions button[type=submit]').click();
  await page.locator('#exam-confirm-action').click();
  if(await page.locator('#book-tab-paper').isVisible())await page.locator('#book-tab-paper').click();
  await page.locator('#edition-original').click();
  assert.equal(await page.evaluate(()=>GFIELDPaperEditions.currentLanguage()),'en');
  assert.equal(await page.locator('#original-exam-start').isDisabled(),true);
 }finally{await page.close();}
});
test('the public catalogue requires rights and the exact reviewed paper before enabling translation',async()=>{
 const cases=[{publicationRights:false,year:2025,requests:0},{publicationRights:true,year:2024,requests:1}];
 for(const row of cases){
  const page=await browser.newPage();
  try{
   const data=manuscript();data.paper.year=row.year;
   const requests=await openCatalogue(page,{publicationRights:row.publicationRights,data,query:'&paperLanguage=zh-Hans'});
   assert.equal(requests,row.requests);
   assert.equal(await page.locator('[data-paper-language="ko"]').isDisabled(),true);
   assert.equal(await page.locator('[data-paper-language="zh-Hans"]').isDisabled(),true);
   assert.equal(await page.evaluate(()=>GFIELDPaperEditions.mode()),'original');
  }finally{await page.close();}
 }
});
test('an illustrated multiple-choice item preserves A–E in the paper and print frame',async()=>{
 const page=await open('&authoring=1');
 try{
  const data=manuscript(), version=data.items[0].versions.en;
  const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aY5cAAAAASUVORK5CYII=';
  version.choices=['A','B','C','D','E'];
  version.choiceImages=Array(5).fill(png);
  await page.evaluate(d=>{GFIELDPaperEditions.register(d);GFIELDPaperEditions.selectLanguage('en');},data);
  await page.locator('#edition-edited').click();
  const labels=['(A)','(B)','(C)','(D)','(E)'];
  const choices=page.locator('.edited-picture-choices');
  await choices.waitFor();
  assert.deepEqual(await choices.locator('li').allTextContents(),labels);
  assert.equal(await choices.locator('img').count(),5);
  assert.equal(await choices.locator('img').first().getAttribute('alt'),'Option A diagram');
  await page.locator('#edited-print').click();
  const print=page.frameLocator('.edited-paper-print-frame').locator('.edited-picture-choices');
  await print.waitFor({state:'attached'});
  assert.deepEqual(await print.locator('li').allTextContents(),labels);
  assert.equal(await print.locator('img').count(),5);
 }finally{await page.close();}
});
test('localized diagram and choice labels stay with the original drawing in the print frame', async () => {
 const page = await open('&authoring=1');
 try {
  const data = manuscript();
  const image = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aY5cAAAAASUVORK5CYII=';
  const versions = data.items[0].versions;
  for (const [language, text] of [['en', ''], ['ko', '학교'], ['zh-Hans', '学校']]) {
   const version = versions[language];
   version.diagram = image;
   version.choices = ['A','B','C','D','E'];
   version.choiceImages = Array(5).fill(image);
   if (text) {
    version.diagramLabels = {width:100,height:100,labels:[{x:30,y:40,width:38,height:15,text}]};
    version.choiceImageLabels = [null,{width:100,height:100,labels:[{x:25,y:30,width:38,height:15,background:'#c7d7ff',text:language==='ko'?'거리':'距离'}]},null,null,null];
   }
  }
  await page.evaluate(d => GFIELDPaperEditions.register(d), data);
  for (const [language, text] of [['ko', '학교'], ['zh-Hans', '学校']]) {
   await page.locator('[data-paper-language="' + language + '"]').click();
   await ready(page,13);
   const figure = page.locator('.edited-question[data-question="1"] > .edited-labeled-diagram');
   assert.equal(await figure.locator('img').getAttribute('src'), image);
   assert.match(await figure.locator('img').getAttribute('alt'), new RegExp(text));
   assert.equal(await figure.locator('svg text').textContent(), text);
   await page.locator('#edited-print').click();
   await page.locator('.edited-paper-print-frame[data-pages]').waitFor({state:'attached'});
   const printedFrame = page.frameLocator('.edited-paper-print-frame');
   const printed = printedFrame.locator('.edited-question[data-question="1"] > .edited-labeled-diagram');
   assert.equal(await printed.locator('svg text').textContent(), text);
   assert.equal(await printed.locator('img').getAttribute('src'), image);
   const printedChoices = printedFrame.locator('.edited-question[data-question="1"] .edited-picture-choices');
   assert.deepEqual(await printedChoices.locator('.edited-choice-letter').allTextContents(),['(A)','(B)','(C)','(D)','(E)']);
   const translatedChoice = printedChoices.locator('li').nth(1);
   const distance = language==='ko'?'거리':'距离';
   assert.equal(await translatedChoice.locator('svg text').textContent(),distance);
   assert.equal(await translatedChoice.locator('svg rect').getAttribute('fill'),'#c7d7ff');
   assert.equal(await translatedChoice.locator('img').getAttribute('src'),image);
   assert.match(await translatedChoice.locator('img').getAttribute('alt'),new RegExp(distance));
   assert.equal(await printedChoices.locator('svg text').count(),1);

  }
  await page.locator('[data-paper-language="en"]').click();
  await ready(page,13);
  assert.equal(await page.locator('.edited-question .edited-labeled-diagram').count(), 0);
 } finally {
  await page.close();
 }
});
test('an AIME paper preserves structured fractions, summation limits and subscripted terms in print',async()=>{
 const page=await open('&form=I&authoring=1',15,'aime',false,2026);
 try{
  const paper={program:'aime',year:2026,form:'I'};
  const fraction=['mfrac',{},['mn',{},'1'],['msqrt',{},['mn',{},'2']]];
  const sum=['mrow',{},['munderover',{},['mo',{},'∑'],['mrow',{},['mi',{},'i'],['mo',{},'='],['mn',{},'1']],['mn',{},'5']],['msub',{},['mi',{},'a'],['mi',{},'i']]];
  const items=Array.from({length:15},(_,i)=>({
   number:i+1,answer:keys.answerFor('aime',2026,'I',i+1).correctAnswer,
   versions:{en:{stem:String.raw`Original QA content \(\frac{1}{\sqrt 2}\). \[\sum_{i=1}^{5}a_i\]`,stemMath:[fraction,sum]}}
  }));
  await page.evaluate(pack=>GFIELDPaperEditions.register(pack),{schemaVersion:'gfield-paper-edition-v1',paper,items});
  await page.locator('#edition-edited').click();
  const item=page.locator('.edited-question[data-question="1"]');
  await item.locator('math mfrac msqrt').waitFor();
  assert.equal(await item.locator('math').first().evaluate(node=>node.namespaceURI),'http://www.w3.org/1998/Math/MathML');
  assert.equal(await item.locator('math[display="block"] munderover').count(),1);
  assert.equal(await item.locator('math msub').count(),1);
  assert.equal(await page.locator('.edited-workspace').count(),15);
  await page.locator('#edited-print').click();
  const printed=page.frameLocator('.edited-paper-print-frame').locator('.edited-question[data-question="1"]');
  await printed.locator('math mfrac msqrt').waitFor({state:'attached'});
  assert.equal(await printed.locator('math[display="block"] munderover').count(),1);
  assert.equal(await printed.locator('math msub').count(),1);
 }finally{await page.close();}
});
test('an AMC choice keeps nested MathML and its letter during printing',async()=>{
 const page=await open('&authoring=1');
 try{
  const data=manuscript(),v=data.items[0].versions.en;
  v.choices[0]=String.raw`\(\frac{\sqrt 3}{2}\)`;
  v.choiceMath=[[['mfrac',{},['msqrt',{},['mn',{},'3']],['mn',{},'2']]],[],[],[],[]];
  await page.evaluate(pack=>{GFIELDPaperEditions.register(pack);GFIELDPaperEditions.selectLanguage('en');},data);
  await page.locator('#edition-edited').click();
  const choice='.edited-question[data-question="1"] .edited-choices li:first-child';
  const selected=page.locator(choice);
  await selected.locator('math mfrac msqrt').waitFor();
  assert.match(await selected.textContent(),/^\(A\)/);
  assert.equal(await page.locator('.edited-question[data-question="1"] .edited-choices li').count(),5);
  await page.locator('#edited-print').click();
  const printed=page.frameLocator('.edited-paper-print-frame').locator(choice);
  await printed.locator('math mfrac msqrt').waitFor({state:'attached'});
  assert.match(await printed.textContent(),/^\(A\)/);
 }finally{await page.close();}
});
test('original and 2/3-question worksheet editions share answers and source identity, with no answer hints during a timed attempt',async()=>{
 const page=await open(),errors=[];page.on('pageerror',e=>errors.push(e.message));assert.equal(await page.locator('#edited-import-options').isVisible(),false);await page.locator('#edition-edited').click();await ready(page,13);assert.equal(await page.locator('.edited-question').count(),25);assert.equal(await page.locator('.edited-source-image').count()>=25,true);assert.equal(await page.locator('.edited-workspace').count(),25);assert.equal(await page.locator('#book-viewport').isVisible(),false);
 await page.locator('[data-edited-density="3"]').click();await ready(page,9);assert.equal(await page.locator('.edited-sheet-items').first().locator('.edited-question').count(),3);
 await page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="A"]').click();await page.locator('#edition-original').click();assert.equal(await page.locator('#book-viewport').isVisible(),true);assert.equal(await page.locator('[data-question="1"][data-field="answer"]').inputValue(),'A');await page.locator('#edition-edited').click();await ready(page,9);assert.equal(await page.locator('[data-question="1"][data-field="answer"]').inputValue(),'A');
 await page.locator('#original-exam-start').click();assert.equal(await page.evaluate(()=>GFIELDOriginalPaperExam.isRunning()),true);assert.equal(await page.evaluate(()=>GFIELDPaperEditions.mode()),'edited');const deadline=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('gfield-original-exam-clock-v1:amc8:2025:')).deadline);await page.locator('#edition-original').click();await page.locator('#edition-edited').click();await ready(page,9);assert.equal(await page.evaluate(()=>JSON.parse(sessionStorage.getItem('gfield-original-exam-clock-v1:amc8:2025:')).deadline),deadline);assert.equal(await page.locator('#edited-solutions').isDisabled(),true);assert.deepEqual(errors,[]);await page.close();
});
test('worksheet printing is complete A4 with exactly 2/3 questions, readable source images, footer numbers and working space',async()=>{
 const page=await open();await page.locator('#edition-edited').click();await ready(page,13);await page.evaluate(()=>window.frames.length);await page.locator('#edited-print').click();await page.waitForFunction(()=>document.querySelector('.edited-paper-print-frame')?.dataset.pages==='13');const frame=page.frames().find(f=>f!==page.mainFrame()&&f.url()==='about:blank');assert.ok(frame);assert.equal(await frame.locator('.edited-question').count(),25);assert.equal(await frame.locator('.edited-workspace').count(),25);assert.match(await frame.locator('.edited-sheet-footer').last().textContent(),/13 \/ 13/);assert.equal(await frame.locator('.edited-sheet-header').evaluateAll(nodes=>nodes.every(n=>n.scrollHeight<=n.clientHeight+2)),true);assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(nodes=>nodes.every(n=>n.scrollHeight<=n.clientHeight+2)),true);await page.locator('[data-edited-density="3"]').click();await ready(page,9);await page.locator('#edited-print').click();await page.waitForFunction(()=>document.querySelector('.edited-paper-print-frame')?.dataset.pages==='9');await page.close();
});
test('matching teacher manuscripts enable complete Korean/English/Chinese questions and worked solutions while keeping original PDFs in English',async()=>{
 const page=await open('&authoring=1'),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.locator('#edition-edited').click();await ready(page,13);await page.locator('#edited-import-options summary').click();await page.locator('#edited-import-file').setInputFiles({name:'own-manuscript.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(manuscript()))});await page.waitForFunction(()=>GFIELDPaperEditions.currentLanguage()==='ko'&&!document.querySelector('#edited-print').disabled);assert.equal(await page.locator('[data-paper-language="ko"]').isEnabled(),true);assert.doesNotMatch(await page.locator('[data-paper-language="ko"]').textContent(),/준비 중/);assert.match(await page.locator('.edited-text').first().textContent(),/검수용 자체 문항.*값을 구하시오/);assert.ok(await page.locator('.math-fraction').count()>0);await page.locator('[data-boarding-content-locale]').selectOption('en');assert.match(await page.locator('.edited-text').first().textContent(),/검수용 자체 문항/);await page.locator('#edited-solutions').click();await page.waitForFunction(()=>document.querySelectorAll('.edited-solution-steps').length===25);
 await page.locator('[data-paper-language="zh-Hans"]').click();await page.waitForFunction(()=>GFIELDPaperEditions.currentLanguage()==='zh-Hans'&&!document.querySelector('#edited-print').disabled);assert.match(await page.locator('.edited-text').first().textContent(),/求/);assert.doesNotMatch(await page.locator('#edited-paper-pages').innerText(),/[가-힣]/);await page.locator('[data-paper-language="en"]').click();await page.waitForFunction(()=>GFIELDPaperEditions.currentLanguage()==='en'&&!document.querySelector('#edited-print').disabled);assert.match(await page.locator('.edited-text').first().textContent(),/Synthetic QA/);await page.locator('#edition-original').click();assert.equal(await page.evaluate(()=>GFIELDPaperBookReader.currentLanguage()),'en');assert.equal(await page.locator('[data-paper-language="en"]').getAttribute('aria-pressed'),'true');assert.deepEqual(errors,[]);await page.close();
});
test('an incomplete source map cannot produce a worksheet, and a manuscript from another year cannot replace the selected exam',async()=>{
 const page=await open('&authoring=1',4);await page.locator('#edition-edited').click();await page.waitForFunction(()=>document.querySelector('#edited-paper-status').textContent.includes('正')||document.querySelector('#edited-paper-status').textContent.includes('정확히'));assert.equal(await page.locator('.edited-sheet').count(),0);assert.equal(await page.locator('#edited-print').isDisabled(),true);await page.locator('#edited-import-options summary').click();const p=manuscript();p.paper.year=2024;await page.locator('#edited-import-file').setInputFiles({name:'wrong-year.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(p))});await page.waitForFunction(()=>document.querySelector('#edited-import-status').textContent.includes('확인해'));assert.equal(await page.locator('[data-paper-language="ko"]').isDisabled(),true);await page.locator('#edition-original').click();assert.equal(await page.locator('#book-viewport').isVisible(),true);await page.close();
});
test('worksheet controls reflow on phones in all interface languages and zoom stays inside the reading panel',async()=>{
 const page=await open();await page.locator('#edition-edited').click();await ready(page,13);for(const locale of ['ko','en','zh-Hans']){await page.locator('[data-boarding-content-locale]').selectOption(locale);for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:900});await page.waitForTimeout(160);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}}
 await page.setViewportSize({width:390,height:844});await page.locator('#edited-zoom').click();assert.equal(await page.locator('#edited-zoom').getAttribute('aria-pressed'),'true');assert.equal(await page.locator('#edited-paper-pages').evaluate(n=>n.scrollWidth>n.clientWidth),true);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.close();
});
test('a complete translated manuscript can open directly and start the same original-paper timer',async()=>{const page=await open();await page.evaluate(data=>{GFIELDPaperEditions.register(data);GFIELDPaperEditions.selectLanguage('ko');},manuscript());await page.waitForFunction(()=>document.querySelectorAll('.edited-sheet').length>0&&!document.querySelector('#edited-print').disabled);assert.equal(await page.locator('#original-exam-start').isEnabled(),true);await page.locator('#original-exam-start').click();assert.equal(await page.evaluate(()=>GFIELDOriginalPaperExam.isRunning()),true);assert.equal(await page.evaluate(()=>GFIELDPaperEditions.currentLanguage()),'ko');assert.equal(await page.locator('#edited-solutions').isDisabled(),true);await page.close();});
test('reimporting a local worksheet resumes the saved timer and question language', async () => {
 const page = await open();
 try {
  await page.setViewportSize({width: 390, height: 844});
  await page.evaluate(data => {
   GFIELDPaperEditions.register(data);
   GFIELDPaperEditions.selectLanguage('zh-Hans');
  }, manuscript());
  await page.locator('#original-exam-start').click();
  await page.locator('#book-tab-answers').click();
  const response = page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="A"]');
  await response.click();
  await page.reload();
  assert.equal(await page.evaluate(() => GFIELDOriginalPaperExam.worksheetLanguage()), 'zh-Hans');
  await page.evaluate(data => GFIELDPaperEditions.register(data), manuscript());
  await page.waitForFunction(() => document.querySelector('#paper-book').dataset.worksheetReady === 'true' &&
    GFIELDPaperEditions.currentLanguage() === 'zh-Hans');
  assert.equal(await page.evaluate(() => GFIELDOriginalPaperExam.isRunning()), true);
  assert.equal(await page.locator('#edited-solutions').isDisabled(), true);
  assert.equal(await page.locator('[data-paper-language="ko"]').isDisabled(), true);
  assert.equal(await page.evaluate(() =>
    GFIELDPaperEditions.questionArticleFor({program:'amc8',year:2025,form:''},1,'ko') === null), true);
  await page.locator('#book-tab-answers').click();
  assert.equal(await response.getAttribute('aria-pressed'), 'true');
 } finally {
  await page.close();
 }
});
test('the question drawer uses the validated local language and keeps the answer out of the question', async () => {
 const page = await open();
 try {
  const result = await page.evaluate(async data => {
   GFIELDPaperEditions.register(data);
   const container = document.createElement('div');
   await GFIELDStudyOriginalQuestion.mount(container, data.paper, 1, 'zh-Hans');
   return {
    language: container.firstElementChild.lang,
    choices: container.querySelectorAll('.edited-choices li').length,
    fractions: container.querySelectorAll('.math-fraction[aria-label="2分之1"]').length,
    steps: container.querySelectorAll('.edited-solution-steps').length,
    otherPaper: GFIELDPaperEditions.questionArticleFor({ ...data.paper, year: 2024 },1,'zh-Hans') === null
   };
  }, manuscript());
  assert.deepEqual(result, {language:'zh-Hans',choices:5,fractions:2,steps:0,otherPaper:true});
 } finally {
  await page.close();
 }
});
test('ordinary AMC 10/12 questions never receive a null scoring-adjustment notice; only the official corrected question is annotated',async()=>{const page=await open('&form=A',25,'amc10');await page.locator('#edition-edited').click();await ready(page,13);assert.equal(await page.locator('.edited-score-note').count(),0);assert.deepEqual(await page.locator('.edited-scoring').first().locator('td').allTextContents(),['6','0','1.5']);await page.locator('#review-program').selectOption('amc12',{force:true});await page.locator('#archive-year').selectOption('2025',{force:true});await page.locator('#archive-form').selectOption('A',{force:true});await page.locator('#edition-edited').click();await ready(page,13);assert.equal(await page.locator('.edited-score-note').count(),1);assert.match(await page.locator('.edited-score-note').textContent(),/6 points/);assert.equal(await page.locator('.edited-question:has(.edited-score-note)').getAttribute('data-question'),'25');await page.close();});

test('the published full AMC8 solution set has three independent explanation languages without claiming translated questions',async()=>{
 const page=await open('&view=solutions&locale=ko',25,'amc8',true),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.waitForFunction(()=>document.querySelectorAll('.edited-own-solution').length===25&&!document.querySelector('#edited-print').disabled);assert.match(await page.locator('.edited-solution-title').first().textContent(),/단위 넓이/);assert.equal(await page.locator('[data-paper-language="ko"]').isDisabled(),true);assert.equal(await page.locator('[data-paper-language="zh-Hans"]').isDisabled(),true);assert.equal(await page.locator('.edited-source-image').count(),0);assert.equal(await page.locator('.edited-workspace').count(),0);assert.equal(await page.locator('.edited-solution-check').count(),25);assert.equal(await page.locator('.edited-solution-grid td').count(),12);assert.ok(await page.locator('.math-fraction').count()>20);assert.match(await page.locator('#edited-paper-status').textContent(),/시험지 번역본은 아닙니다/);
 for(const [language,title,forbidden]of [['en','Count unit areas',/[가-힣]/],['zh-Hans','按单位面积计数',/[가-힣]/],['ko','단위 넓이로 나누기',/[\u4e00-\u9fff]/]]){await page.locator('[data-solution-language="'+language+'"]').click();await page.waitForFunction(t=>document.querySelector('.edited-solution-title')?.textContent===t&&!document.querySelector('#edited-print').disabled,title);assert.doesNotMatch(await page.locator('#edited-paper-pages').innerText(),forbidden);assert.equal(await page.evaluate(()=>GFIELDPaperEditions.currentLanguage()),'en');assert.equal(await page.locator('.edited-sheet').first().getAttribute('lang'),language);await page.locator('#edited-print').click();await page.waitForFunction(()=>document.querySelector('.edited-paper-print-frame')?.dataset.kind==='solutions');assert.equal(await page.locator('.edited-paper-print-frame').evaluate(frame=>Array.from(frame.contentDocument.querySelectorAll('.edited-sheet-items')).every(n=>n.scrollHeight<=n.clientHeight+2)),true);}
 await page.locator('#edited-questions').click();await page.waitForFunction(()=>document.querySelectorAll('.edited-source-image').length>=25&&!document.querySelector('#edited-print').disabled);assert.equal(await page.locator('#edited-solution-languages').isVisible(),false);assert.equal(await page.locator('.edited-paper-print-frame').count(),0);await page.locator('#edited-solutions').click();await page.waitForFunction(()=>document.querySelectorAll('.edited-own-solution').length===25&&!document.querySelector('#edited-print').disabled);await page.locator('#original-exam-start').click();await page.waitForFunction(()=>document.querySelectorAll('.edited-own-solution').length===0&&!document.querySelector('#edited-print').disabled);assert.equal(await page.locator('#edition-solutions').isVisible(),false);assert.equal(await page.locator('#edited-solutions').isVisible(),false);assert.equal(await page.locator('#edited-solution-languages').isVisible(),false);assert.equal(await page.locator('.edited-solution-answer').count(),0);await page.locator('.review-form-actions button[type=submit]').click();await page.locator('#exam-confirm-action').click();assert.equal(await page.locator('#edited-solutions').isEnabled(),true);assert.equal(await page.locator('[data-solution-question]').count(),25);await page.locator('[data-solution-question="21"]').click();await page.waitForFunction(()=>document.activeElement?.matches('.edited-own-solution[data-question="21"]'));assert.equal(await page.locator('.edited-own-solution[data-question="21"]').isVisible(),true);
 for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}assert.deepEqual(errors,[]);await page.close();
});
test('the solution book keeps the exact paper identity when switching between complete AMC 8 years',async()=>{
 const page=await open('&view=solutions',25,'amc8',true);
 try{
  await page.waitForFunction(()=>document.querySelectorAll('.edited-own-solution').length===25&&!document.querySelector('#edited-print').disabled);
  const first=page.locator('.edited-own-solution[data-question="1"] h3');
  const initial=await first.innerText();
  await page.locator('#archive-year').selectOption('2018',{force:true});
  await page.locator('#edition-edited').click();
  await page.locator('#edited-solutions').click();
  await first.getByText('축척으로 모형의 높이 구하기',{exact:true}).waitFor();
  assert.notEqual(await first.innerText(),initial);
  assert.equal(await page.locator('.edited-own-solution').count(),25);
  assert.match(await page.locator('.edited-own-solution[data-question="1"] .edited-animation-link').getAttribute('href'),/year=2018/);
 }finally{await page.close();}
});
test('2026 AMC 8 opens its own explanations from the paper, independently of the source PDF', async () => {
 const page = await open('&locale=ko',25,'amc8',true,2026);
 try {
  await page.route('**/images/past-contests/pdf/**', route => route.abort());
  await page.reload();
  const shortcut=page.locator('#edition-solutions'), manuscript=require('../competition/paper-solutions/amc8-2026.json');
  await shortcut.click();
  for (const lang of ['ko','en','zh-Hans']) {
   await page.locator('[data-solution-language="'+lang+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang && !document.querySelector('#edited-print').disabled,lang);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),manuscript.items.map(q=>q.versions[lang].title));
   assert.equal(await page.locator('.edited-sheet-items').evaluateAll(nodes=>nodes.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  }
  await page.locator('#archive-year').selectOption('2024',{force:true});
  assert.equal(await shortcut.isVisible(),false);
  assert.equal(await page.locator('.edited-own-solution').count(),0);
  await page.locator('#archive-year').selectOption('2026',{force:true});
  await shortcut.click();
  await page.waitForFunction(()=>document.querySelectorAll('.edited-own-solution').length===25);
  assert.equal(await page.locator('.edited-sheet').first().getAttribute('lang'),'ko');
 } finally {await page.close();}
});

test('a marked original opens its own no-API tutor, checks a similar problem offline, and leaves the paper grade alone',async()=>{
 const page=await open('&locale=ko',25,'amc8',true,2026);
 try {
  await page.locator('.paper-mark-row:has([data-question="1"]) [data-omr-choice="B"]').click();
  await page.locator('.paper-mark-row:has([data-question="2"]) [data-omr-choice="C"]').click();
  await page.locator('#apply-answer-key').click();
  await page.locator('.review-form-actions button[type=submit]').click();
  const grade=await page.locator('#report-metrics').innerText();
  assert.equal(await page.locator('[data-open-tutor="1"]').isVisible(),true);
  await page.locator('#tutor-report-open').click();
  const modal=page.locator('#paper-tutor'),act=k=>modal.locator('[data-action="'+k+'"]');
  assert.equal(await modal.isVisible(),true);assert.match(await modal.locator('.tutor-observation').innerText(),/오답.*내 답 B/);
  assert.equal(await act('pick').count(),24);assert.equal(await modal.locator('[data-number="2"]').count(),0);
  await page.context().setOffline(true);const requests=[];page.on('request',r=>requests.push(r.url()));
  await fold(modal,'ask');
  await modal.locator('input[name=question]').fill('힌트 주세요');await act('send').click();await fold(modal,'ask');assert.match(await modal.locator('.tutor-reply').innerText(),/부호/);
  await act('next').click();assert.equal(await modal.locator('.tutor-current-text[aria-current="step"]').count(),1);assert.equal(await modal.locator('.tutor-reply li').count(),0);assert.equal(await modal.locator('.tutor-current-text').isVisible(),true);
  await fold(modal,'ask');
  await modal.locator('input[name=question]').fill('오늘 날씨');await act('send').click();await fold(modal,'ask');assert.match(await modal.locator('.tutor-reply').innerText(),/이 문항의/);
  await modal.locator('input[name=question]').fill('유사문제');await act('send').click();
  await modal.locator('input[name=answer]').fill('9');await act('grade').click();assert.match(await modal.locator('[role=status]').innerText(),/다시/);
  await modal.locator('input[name=answer]').fill('12');await act('grade').click();assert.match(await modal.locator('.tutor-complete').innerText(),/완료/);assert.match(await modal.locator('.tutor-reply').innerText(),/12/);
  assert.deepEqual(requests,[]);await page.context().setOffline(false);
  await modal.locator('#tutor-close').click();assert.equal(await page.locator('#report-metrics').innerText(),grade);assert.match(await page.locator('#tutor-report-progress').innerText(),/24개 중 1개/);
  await page.reload();await page.locator('#paper-tutor-open').click();assert.equal(await modal.locator('[data-number="1"]').getAttribute('data-done'),'true');await page.keyboard.press('Escape');
  await page.locator('#archive-year').selectOption('2025',{force:true});await page.locator('#paper-tutor-open').click();assert.equal(await modal.locator('[data-number="1"]').getAttribute('data-done'),null);await page.keyboard.press('Escape');
  await page.locator('#archive-year').selectOption('2024',{force:true});await page.waitForFunction(()=>document.querySelector('#paper-tutor-open')?.hidden===false);assert.equal(await page.locator('#paper-tutor-open').isVisible(),true);
 }finally{await page.close();}
});
test('local helper is multilingual, usable on a phone, and locked during a timed paper',async()=>{
 for(const [locale,expected] of [['en','Question helper'],['zh-Hans','解题小帮手']]){
  const page=await open('&locale='+locale,25,'amc8',true,2025);
  try{await page.setViewportSize({width:360,height:800});await page.locator('#paper-tutor-open').click();
   const modal=page.locator('#paper-tutor');assert.equal(await modal.locator('h2').innerText(),expected);
   await modal.locator('[data-action="list"]').click();
   await modal.locator('[data-number="11"]').click();await modal.locator('[data-action="next"]').click();assert.equal(await modal.locator('td').count(),12);
   await modal.locator('[data-action="practice"]').click();assert.doesNotMatch(await modal.locator('.tutor-prompt').innerText(),/[가-힣]/);
   assert.ok(await modal.evaluate(e=>e.scrollWidth<=e.clientWidth));await page.keyboard.press('Escape');
   await page.locator('#book-open').click();await page.locator('#original-exam-start').click();assert.equal(await page.locator('#paper-tutor-open').isVisible(),false);assert.equal(await modal.isVisible(),false);
  }finally{await page.close();}
 }
});
test('paper-specific link opens Q22 and a typed content question retrieves that question’s reasoning',async()=>{
 const page=await open('&locale=ko#amc8-2026-q22',25,'amc8',true,2026);
 try{const modal=page.locator('#paper-tutor');await modal.waitFor({state:'visible'});assert.match(await modal.locator('#tutor-topic').innerText(),/가운데 값/);
  await fold(modal,'ask');
  await modal.locator('input[name=question]').fill('다섯 중앙값 중 적어도 세 개는 왜 M 이하인가요?');await modal.locator('[data-action="send"]').click();
  // A matched typed question moves the single current step to the matching line instead of filling the reply area.
  assert.equal(await modal.locator('.tutor-current-text[aria-current="step"]').count(),1);assert.match(await modal.locator('.tutor-current-text').innerText(),/적어도/);
  await modal.locator('[data-action="practice"]').click();assert.match(await modal.locator('.tutor-prompt').innerText(),/1부터 9까지/);
 }finally{await page.close();}
});

test('the 2023 AMC 8 helper keeps the equations, diagrams, language and active question in sync',async()=>{
 const page=await open('&locale=ko#amc8-2023-q7',25,'amc8',true,2023);
 await page.setViewportSize({width:1360,height:900});
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const modal=page.locator('#paper-tutor'), figure=modal.locator('.tutor-motion'), active=modal.locator('.tutor-current-text[aria-current="step"]');
  const go=key=>modal.locator('[data-action="'+key+'"]').click();
  await modal.waitFor();
  await figure.locator('[data-ink="problem-geometry"]').waitFor();
  assert.equal(await figure.getAttribute('data-stage'),'0');
  assert.equal(await figure.locator('[data-ink="line-ab"]').count(),0);
  assert.equal(await modal.locator('.tutor-key').count(),0);
  const [rail,stage,explanationPane]=await Promise.all(['#tutor-list','#tutor-stage','#tutor-board'].map(id=>modal.locator(id).boundingBox()));
  assert.ok(rail.x<stage.x&&stage.x<explanationPane.x);
  const original=modal.locator('#tutor-source-body');
  assert.equal(await original.isVisible(),false);
  await go('source');
  await original.locator('canvas[role=img]').first().waitFor();
  const canvas=await original.locator('canvas').first().elementHandle();
  const mark=modal.locator('input[name="originalAnswer"]');
  assert.equal(await modal.locator('details[data-fold="answer"]').evaluate(n=>n.open),false);
  await fold(modal,'answer');
  await mark.fill('A');
  await go('originalAnswer');
  await fold(modal,'answer');
  assert.match(await modal.locator('.tutor-original-answer [role=status]').innerText(),/다시/);
  await mark.fill('B');
  await go('originalAnswer');
  await fold(modal,'answer');
  assert.match(await modal.locator('.tutor-original-answer [role=status]').innerText(),/맞았어요/);
  await go('next');
  assert.equal(await active.count(),1);
  assert.equal(await modal.locator('.tutor-reply li').count(),0);
  await figure.locator('svg').waitFor();
  assert.equal(await original.locator('canvas').first().evaluate((node,before)=>node===before,canvas),true);
  await go('source');
  const first=await figure.locator('svg').innerHTML();
  assert.equal(await figure.getAttribute('data-stage'),'1');
  assert.match(await active.innerText(),/직선 AB/);
  await go('next');
  assert.equal(await figure.getAttribute('data-stage'),'2');
  assert.notEqual(await figure.locator('svg').innerHTML(),first);
  assert.equal(await figure.locator('[data-ink="line-ab"]').count(),1);
  assert.match(await active.innerText(),/직선 CD/);
  await modal.locator('[data-tutor-lang="en"]').click();
  assert.equal(await figure.getAttribute('data-stage'),'2');
  assert.match(await active.innerText(),/line CD/);
  await modal.locator('[data-tutor-lang="zh-Hans"]').click();
  assert.equal(await modal.getAttribute('lang'),'zh-Hans');
  assert.match(await active.innerText(),/直线 CD/);
  assert.equal(await modal.locator('[data-tutor-lang="zh-Hans"]').getAttribute('aria-pressed'),'true');
  await go('prev');
  assert.equal(await figure.getAttribute('data-stage'),'1');
  assert.equal(await modal.locator('.tutor-key').count(),0);
  await modal.locator('[data-number="12"]').click();
  assert.equal(await figure.getAttribute('data-stage'),'0');
  assert.equal(await figure.locator('[data-ink="outer-radius"]').count(),0);
  await page.setViewportSize({width:390,height:844});
  await go('next');
  assert.equal(await figure.getAttribute('data-stage'),'1');
  assert.ok(await figure.locator('circle').count()>0);
  assert.equal(await modal.evaluate(e=>e.scrollWidth<=e.clientWidth+1),true);
  const [drawing, explanation]=await Promise.all([figure.boundingBox(),active.boundingBox()]);
  assert.ok(drawing&&explanation&&drawing.y<explanation.y);
  await page.clock.install();
  await fold(modal,'more');
  await go('continue');
  assert.equal(await figure.getAttribute('data-stage'),'2');
  await fold(modal,'more');
  await go('pausePlay');
  await page.clock.runFor(15000);
  assert.equal(await figure.getAttribute('data-stage'),'2');
  assert.equal(await modal.locator('.tutor-key').count(),0);
  await go('next');
  assert.equal(await figure.getAttribute('data-stage'),'3');
  assert.equal(await modal.locator('.tutor-key').count(),0);
  await fold(modal,'answer');
  await go('showAnswer');
  await fold(modal,'answer');
  assert.match(await modal.locator('.tutor-key').innerText(),/11\s*36/);
  await page.keyboard.press('Escape');
  assert.equal(await modal.isVisible(),false);
 }finally{await page.close();}
});

test('2023 AMC 8 question 20 keeps its given list, then adds range, test-list and new-list ink at the right steps in every language',async()=>{
 const page=await open('&locale=ko#amc8-2023-q20',25,'amc8',true,2023),requests=[];
 page.on('request',r=>requests.push(r.url()));
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const modal=page.locator('#paper-tutor'),figure=modal.locator('.tutor-motion'),active=modal.locator('.tutor-current-text[aria-current="step"]');
  const ink=name=>figure.locator('[data-ink="'+name+'"]'),groups=['range-bound','median-mode-tests','new-list-check'];
  const expectInk=async stage=>{
   await figure.locator('svg').waitFor();
   assert.equal(await figure.getAttribute('data-stage'),String(stage));
   assert.equal(await ink('given-list').count(),1,'given list is kept at stage '+stage);
   for(let i=0;i<groups.length;i++)assert.equal(await ink(groups[i]).count(),i<stage?1:0,groups[i]+' at stage '+stage);
  };
  await modal.waitFor({state:'visible'});
  await ink('given-list').waitFor();
  await expectInk(0);
  assert.equal(await active.count(),0);
  assert.equal(await modal.locator('.tutor-key').count(),0);
  // Check only readable text (text nodes, <title>/<desc> and the accessible name), never raw markup with coordinates.
  const readable=await figure.locator('svg').first().evaluate(n=>[n.textContent,n.getAttribute('aria-label')||''].join(' '));
  assert.doesNotMatch(readable,/(?<![\d.])60(?![\d.])/,'the final result is not shown before step 3');
  assert.doesNotMatch(readable,/53\s*[−-]\s*3|7\s*\+\s*53/,'the solution arithmetic is not shown before it is drawn');
  // Question disclosure is closed by default, keyboard-operable and named; the default surface only has prev/next.
  const ask=modal.locator('details[data-fold="ask"]'),summary=ask.locator('summary').first();
  assert.equal(await ask.evaluate(n=>n.open),false);
  assert.ok((await summary.innerText()).trim().length>0);
  assert.equal(await modal.locator('input[name=question]').isVisible(),false);
  for(const hidden of ['send','start','idea','continue','pausePlay','reset','showAnswer','originalAnswer'])assert.equal(await modal.locator('[data-action="'+hidden+'"]').isVisible(),false,hidden+' stays hidden by default');
  assert.equal(await modal.locator('[data-action="prev"]').isVisible(),true);assert.equal(await modal.locator('[data-action="next"]').isVisible(),true);
  assert.equal(await modal.locator('[data-action="prev"]').isDisabled(),true);
  await summary.focus();await page.keyboard.press('Enter');
  assert.equal(await ask.evaluate(n=>n.open),true);
  assert.equal(await modal.locator('input[name=question]').isVisible(),true);
  assert.ok((await modal.locator('input[name=question]').getAttribute('aria-label')).length>0);
  await summary.focus();await page.keyboard.press('Space');
  assert.equal(await ask.evaluate(n=>n.open),false);
  const go=key=>modal.locator('[data-action="'+key+'"]').click();
  await go('next');await expectInk(1);
  assert.equal(await active.count(),1);assert.match(await active.innerText(),/25/);assert.match(await active.innerText(),/53/);
  assert.equal(await modal.locator('.tutor-reply li').count(),0);
  await go('next');await expectInk(2);
  assert.equal(await active.count(),1);assert.match(await active.innerText(),/9/);assert.match(await active.innerText(),/7/);
  await modal.locator('[data-tutor-lang="en"]').click();await expectInk(2);assert.match(await active.innerText(),/smaller number/);
  await modal.locator('[data-tutor-lang="zh-Hans"]').click();await expectInk(2);assert.match(await active.innerText(),/较小的数/);
  await go('next');await expectInk(3);
  assert.match(await active.innerText(),/7/);assert.match(await active.innerText(),/53/);assert.match(await active.innerText(),/60/);
  assert.equal(await modal.locator('[data-action="next"]').isDisabled(),true);
  await modal.locator('[data-tutor-lang="en"]').click();await expectInk(3);assert.match(await active.innerText(),/7 \+ 53 = 60/);
  await go('prev');await expectInk(2);
  await go('next');await expectInk(3);
  // The full authored step stays available behind its own disclosure while the short explanation leads.
  const full=modal.locator('details[data-fold="full"]');
  if(await full.count()){assert.equal(await full.evaluate(n=>n.open),false);await fold(modal,'full');assert.match(await full.innerText(),/60/);}
  // A typed local question never contacts a model or the network.
  await page.context().setOffline(true);
  await fold(modal,'ask');
  await modal.locator('input[name=question]').fill('Why is the new range 50?');
  await modal.locator('[data-action="send"]').click();
  assert.equal(await active.count(),1);
  assert.match(await active.innerText(),/50/);
  assert.equal(await modal.locator('.tutor-reply li').count(),0);
  await fold(modal,'ask');
  await modal.locator('input[name=question]').fill('weather today');
  await modal.locator('[data-action="send"]').click();
  await fold(modal,'ask');
  assert.ok((await modal.locator('.tutor-reply').innerText()).trim().length>0);
  await page.context().setOffline(false);
  const origin=new URL(page.url()).origin;
  assert.deepEqual(requests.filter(u=>!u.startsWith(origin)&&!u.startsWith('data:')&&!u.startsWith('blob:')),[]);
  assert.deepEqual(requests.filter(u=>/openai|anthropic|api\.|\/chat|completion/i.test(u)),[]);
  assert.equal(await modal.evaluate(e=>e.scrollWidth<=e.clientWidth+1),true);
 }finally{await page.close();}
});

test('the 2024 AMC 10 A helper reuses the authored cube board for question 24',async()=>{
 const page=await open('&locale=en&form=A#amc10-2024A-q24',25,'amc10',true,2024);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const modal=page.locator('#paper-tutor');
  await modal.waitFor();
  assert.match(await modal.locator('#tutor-paper').innerText(),/2024 AMC 10 A/);
  await modal.locator('[data-action="next"]').click();
  await modal.locator('.tutor-motion svg').waitFor();
  await modal.locator('[data-action="next"]').click();
  await modal.locator('.tutor-motion [data-mark="one-face-path"]').waitFor();
  assert.equal(await modal.locator('.tutor-motion').getAttribute('data-stage'),'2');
  assert.equal(await modal.locator('.tutor-current-text[aria-current="step"]').count(),1);
  assert.equal(await modal.locator('.tutor-reply li').count(),0);
 }finally{await page.close();}
});

test('AMC 10 and AMC 12 keep the source link and matched similar problem when a solution is unavailable', async()=>{
 for(const [program, year, form] of [['amc10',2026,'B'],['amc12',2021,'C']]){
  const page=await open('&locale=ko&form='+form,25,program,false,year);
  try{
   await page.locator('#paper-tutor-open').click();
   const modal=page.locator('#paper-tutor');
   assert.match(await modal.locator('#tutor-paper').innerText(),new RegExp(String(year)));
   assert.match(await modal.getByRole('link',{name:/기출문제·해설 보기/}).getAttribute('href'),new RegExp(program+'/'+year+form+'/problem/1'));
   assert.equal(await modal.locator('[data-action="next"]').count(),0);
   assert.equal(await modal.locator('[data-action="prev"]').count(),0);
   await modal.locator('[data-tutor-lang="zh-Hans"]').click();
   await modal.getByRole('button',{name:'同类题',exact:true}).click();
   assert.match(await modal.locator('.tutor-prompt').innerText(),/[\u3400-\u9fff]/);
   assert.equal(await modal.locator('[data-action="pick"]').count(),25);
  }finally{await page.close();}
 }
});
test('2026 AIME II question 2 shows the three routes before the count in both review screens',async()=>{
 const page=await open('&locale=en&form=II#aime-2026II-q2',15,'aime',true,2026);
 try{
  const modal=page.locator('#paper-tutor'),stage=modal.locator('.tutor-motion svg');
  await modal.locator('[data-action="next"]').click();
  await stage.locator('[data-mark="three-routes"]').waitFor();
  assert.match(await stage.textContent(),/Bottom edge.*Top edge.*Diagonal/s);
  await stage.locator('[data-mark="endpoint-connectors"] line[x1="460"][y2="34"]').last().waitFor({state:'attached'});
  const outer=await stage.locator('[data-mark="endpoint-connectors"] line').evaluateAll(lines=>lines.map(line=>
   ['x1','y1','x2','y2'].map(key=>Number(line.getAttribute(key)))));
  assert.deepEqual(outer,[[40,76,40,34],[460,76,460,34]]);
  assert.equal(await stage.locator('[data-mark="grid-count"]').count(),0);
  await modal.locator('[data-action="next"]').click();
  await stage.locator('[data-mark="square-root"]').waitFor();
  assert.match(await modal.locator('.tutor-current-text').textContent(),/243/);
  for(const [lang,word] of [['ko','대각선'],['zh-Hans','对角线']]){
   await modal.locator('[data-tutor-lang="'+lang+'"]').click();
   assert.equal(await stage.locator('[data-mark="square-root"]').count(),1);
   assert.match(await stage.textContent(),new RegExp(word));
  }
  const url=new URL('/prototypes/study-desk.html',base);
  url.search=new URLSearchParams({program:'aime',year:'2026',form:'II',number:'2',locale:'zh-Hans',board:'review',explain:'1'});
  await page.goto(url.href);
  const study=page.locator('#study-board-window');
  await study.locator('[data-mark="three-routes"]').waitFor();
  assert.equal(await study.locator('[data-mark="grid-count"]').count(),0);
  await study.locator('[data-sb="workedNext"]').click();
  await study.locator('[data-mark="square-root"]').waitFor();
  assert.equal(await study.locator('[data-sb="twin"]').count(),1);
 }finally{await page.close();}
});

async function checkAimeBoards(year,form,cases){
 for(const [number,marks,answer,firstLabels] of cases){
  const page=await open('&locale=zh-Hans&form='+form+'#aime-'+year+form+'-q'+number,15,'aime',true,year);
  try{
   const modal=page.locator('#paper-tutor'),stage=modal.locator('.tutor-motion svg');
   const next=modal.locator('[data-action=next]');
   const locales=['zh-Hans','en','ko'];
   for(const [i,locale] of locales.entries()){
    await modal.locator('[data-tutor-lang="'+locale+'"]').click();
    if(i===0)await next.click();
    const start=stage.locator('[data-mark="'+marks[0]+'"]');
    await start.waitFor({state:'attached'});
    assert.ok((await stage.textContent()).includes(firstLabels[i]),'q'+number+' '+locale);
   }
   await page.setViewportSize({width:844,height:390});
   for(const [i,mark] of marks.entries()){
    if(i)await next.click();
    await stage.locator('[data-mark="'+mark+'"]').waitFor({state:'attached'});
    assert.equal(await modal.locator('.tutor-motion').getAttribute('data-stage'),String(i+1));
    assert.equal(await modal.locator('.tutor-current-text[aria-current=step]').count(),1);
    if(i+1<marks.length)assert.equal(await stage.locator('[data-mark="'+marks.at(-1)+'"]').count(),0);
   }
   assert.match(await modal.locator('.tutor-current-text').textContent(),answer);
   assert.equal(await next.isDisabled(),true);
   await modal.locator('[data-action=prev]').click();
   assert.equal(await stage.locator('[data-mark="'+marks.at(-1)+'"]').count(),0);
   const url=new URL('/prototypes/study-desk.html',base);
   url.search=new URLSearchParams({program:'aime',year:String(year),form,number:String(number),locale:'en',board:'review',explain:'1'});
   await page.goto(url.href);
   const study=page.locator('#study-board-window');
   await study.locator('[data-mark="'+marks[0]+'"]').waitFor({state:'attached'});
   for(const mark of marks.slice(1)){
    await study.locator('[data-sb=workedNext]').click();
    await study.locator('[data-mark="'+mark+'"]').waitFor({state:'attached'});
   }
   const board=study.locator('.sb-visual svg'),visibleStep=study.locator('li[aria-current=step]');
   assert.match(await visibleStep.textContent(),answer);
   const figure=await board.boundingBox(),footer=await study.locator('.sb-foot').boundingBox();
   assert.ok(figure.y+figure.height<=footer.y,'q'+number+' board fits in landscape');
   await study.locator('.sb-figure [data-sb=twin]').click();
   await study.locator('.sb-twin-prompt').waitFor();
   await study.locator('[data-sb=original]').click();
   await study.locator('[data-mark="'+marks.at(-1)+'"]').waitFor({state:'attached'});
   if(year===2026&&form==='II'&&number===1){
    url.searchParams.set('board','aime1');
    await page.goto(url.href);
    await study.locator('[data-mark="sequence-distances"]').waitFor({state:'attached'});
   }
  }finally{await page.close();}
 }
}

test('2026 AIME II questions 1 and 3–15 synchronize their own figures and localized steps in both reviews',async()=>{
 const cases=[
  [1,['sequence-distances','sequence-divisors','sequence-tenth-terms','sequence-final-sum'],/178/,['与首项的距离','Distances from the first term','첫째항에서의 거리']],
  [3,['coordinate-candidates','candidate-elimination','coordinate-area','allowed-heights'],/503/,['C 的两个可能位置','Possible locations of C','가능한 C']],
  [4,['single-digits','base-and-place-value','two-digit-cases','three-digit-complement','digit-count-total'],/279/,['一位数','One digit','한 자리']],
  [5,['equal-draw-patterns','combination-ratios','first-five-totals','sum-of-totals'],/190/,['红珠 r','Red r','빨간 공 r']],
  [6,['parabola-point','circle-distance','radius-nine','vertex-contact'],/50/,['圆心','Centre of the circles','원의 중심']],
  [7,['coin-boundaries','next-coin-outcomes','coin-state-table','required-probability'],/754/,['爱丽丝','Alice','앨리스']],
  [8,['incenter-contact','incenter-perimeter','incenter-divisibility','incenter-parameter','incenter-minimum'],/245/,['内切圆和切点','Incircle and point of contact','내접원과 접점']],
  [9,['divisor-exponents','tail-less-than-one','last-three-coefficients','last-three-digits'],/669/,['8 的因数','Divisors of 8','8의 약수']],
  [10,['tangent-bisector','tangent-secant-power','tangent-integer-bound','tangent-maximum'],/340/,['角平分线','Angle bisector','각의 이등분선']],
  [11,['roots-opposite-pairs','roots-representative-product','roots-vieta-candidates','roots-square-roots','roots-complex-plane'],/132/,['互为相反数的和','Opposite signed sums','부호가 반대인 두 합']],
  [12,['sphere-opposite-edges','sphere-symmetric-coordinates','sphere-vertex-distances','sphere-face-distances','sphere-centre-distance'],/223/,['两条对棱','Opposite edges','마주 보는 두 모서리']],
  [13,['cousin-triple-block','cousin-chain-options','cousin-factors','cousin-minimum'],/107/,['三个连续整数','Three consecutive integers','연속한 세 수']],
  [14,['composition-subtraction','composition-parity-gaps','composition-fill-counts','composition-six-cases','composition-total'],/157/,['被减去的偶数项','Even term subtracted','빼는 짝수 항']],
  [15,['fano-product-triples','fano-sparse-cases','fano-aligned-zeros','fano-two-lines','fano-intersection-path','fano-no-zero-case','fano-total'],/393/,['每个乘积中的三个位置','Positions in each product','곱에 들어가는 세 위치']]
 ];

 await checkAimeBoards(2026,'II',cases);
});

test('2026 AIME I synchronizes all fifteen diagrams and localized steps in both reviews',async()=>{
 const cases=[
  [1,['travel-rates-times','travel-linear-system','travel-common-finish'],/277/,['速度','Speed','속력']],
  [2,['palindrome-mirrored-pairs','palindrome-split-units','palindrome-composition-total'],/62/,['中间数字','Middle digit','가운데 자리']],
  [3,['hemisphere-section','hemisphere-radius-bound','hemisphere-area-ratio'],/79/,['竖直截面','Vertical cross section','반구의 단면']],
  [4,['factors-add-one','factors-distinct-pairs','factors-sieve-count'],/70/,['加一后因式分解','Add one and factor','1을 더해 인수분해']],
  [5,['rotate-about-b','rotate-about-a-prime','rotate-distance-squared','rotate-cosine'],/65/,['绕 B 逆时针旋转','Counterclockwise about B','B를 중심으로 반시계 방향']],
  [6,['power-log-quadratic','power-root-sum','power-divisor-exponents'],/441/,['以 2026 为底的对数','Logarithm to base 2026','밑을 2026으로 하는 로그']],
  [7,['permutation-bijection','permutation-cycle-lengths','permutation-excluded-types','permutation-valid-total'],/396/,['一一对应','A bijection','한 번씩 대응시키기']],
  [8,['residue-factorization','residue-parity-table','residue-exponent-choices','residue-last-digits'],/244/,['质因数与余数','Prime factors and residues','소인수와 나머지']],
  [9,['stickers-visible-even','stickers-conditioning','stickers-repeat-pairs','stickers-conditional-probability'],/29/,['必须留在最上面的贴纸','Stickers that must stay visible','가려지면 안 되는 스티커']],
  [10,['orbit-original-triangle','orbit-vertical-rotation','orbit-opposite-sides','orbit-hexagon-order','orbit-hexagon-area'],/156/,['三角形和外心','Triangle and circumcentre','삼각형과 외심']],
  [11,['grid-edge-signs','grid-degrees-bound','grid-extreme-allocation','grid-checkerboard-optimum'],/896/,['相邻格的差','Differences across edges','이웃한 칸의 차']],
  [12,['planes-two-tangencies','planes-radius-affine','planes-centroid-reflection','planes-fourth-radius'],/161/,['同时与两平面相切的球','A sphere tangent to two planes','두 평면에 접하는 구']],
  [13,['binomial-wrap-exponents','binomial-reduce-power','binomial-coefficients-threshold','binomial-zero-count'],/39/,['指数除以 502 的余数','Exponents modulo 502','지수를 502로 나눈 나머지']],
  [14,['pentagon-side-vectors','pentagon-diagonal-squares','pentagon-vector-closure','pentagon-perimeter-squared'],/681/,['相邻边与对角线','Adjacent sides and diagonal','이웃한 변과 대각선']],
  [15,['loops-outer-boundary','loops-parallel-strips','loops-first-strip-decomposition','loops-catalan-counts','loops-square-count'],/83/,['最外面的一圈','One outer loop','한 개의 바깥 테두리']]
 ];
 await checkAimeBoards(2026,'I',cases);
});

test('2025 AIME II shares each localized diagram and its steps between the paper and study desk',async()=>{
 const cases=[
  [1,['height-number-line','height-distance-equations','height-two-positions','height-triangle-area'],/468/,['数轴上的坐标','Coordinates on the line','수직선 위의 좌표']],
  [2,['divisor-constant-remainder','divisor-pairs','divisor-n-sum'],/49/,['把除数记作 d','Set the divisor to d','나누는 수를 d로 두기']],
  [3,['colour-shared-cross','colour-adjacent-and-opposite','colour-total'],/82/,['四条共用的边','The four shared edges','공유하는 네 변']],
  [4,['logs-change-of-base','logs-consecutive-cancellation','logs-final-product'],/106/,['对数换底','Change of logarithm base','로그의 밑 변환']],
  [5,['ninepoint-altitude-feet','ninepoint-two-72-arcs','ninepoint-auxiliary-circle','ninepoint-weighted-arcs'],/336/,['边的中点与垂足','Midpoints and altitude feet','변의 중점과 수선의 발']],
  [6,['circle-rectangle-coordinates','circle-rectangle-equal-triangles','circle-rectangle-side-ratio','circle-rectangle-area'],/293/,['两圆的圆心与切点','Centres and point of tangency','두 원의 중심과 접점']],
  [7,['lcm-divisor-grid','lcm-extreme-exponents','lcm-inclusion-exclusion','lcm-probability'],/237/,['2025 的因数','Divisors of 2025','2025의 약수']],
  [8,['coins-two-methods','coins-remainder-change','coins-failing-remainders','coins-success-total'],/610/,['两种用硬币的方法','Two coin collections','두 가지 동전 구성']],
  [9,['sine-five-periods','sine-zeros-count','sine-touch-or-cross','sine-zeros-plus-tangencies'],/149/,['五个周期经过的高度','Levels crossed in five periods','다섯 주기에서 만나는 높이']],
  [10,['chairs-occupied-blocks','chairs-nine-gaps','chairs-case-table','chairs-final-remainder'],/907/,['单人块或双人块','Singles or pairs','한 자리 또는 두 자리']],
  [11,['matching-common-chord-step','matching-alternate-square','matching-odd-or-diameter','matching-sum-of-steps'],/113/,['步长相同的弦','Chords with the same step','같은 간격의 현']],
  [12,['fan-nine-equal-areas','fan-alternating-radii','fan-perimeter-equation','fan-exact-root'],/19/,['九个等面积三角形','Nine triangles of equal area','넓이가 같은 아홉 삼각형']],
  [13,['recurrence-rational-substitution','recurrence-denominator-squares','recurrence-reduced-inverse','recurrence-exponent-remainder','recurrence-final-remainder'],/248/,['作代换得到新数列','Change to a new sequence','새 수열로 바꾸기']],
  [14,['right-inner-equilateral','right-angle-sum-difference','right-area-partition','right-area-remainder'],/104/,['边长为 14 的等边三角形','Equilateral triangle of side 14','세 변이 14인 정삼각형']],
  [15,['minimum-two-contact-points','minimum-square-of-quadratic','minimum-coefficient-comparison','minimum-positive-parameter-values','minimum-three-case-sum'],/240/,['在两点取得同一个最小值','Two points with the same minimum','최솟값이 되는 두 점']]
 ];
 await checkAimeBoards(2025,'II',cases);
});

test('2025 AIME I shares all fifteen diagram sequences and localized steps between both views',async()=>{
 const cases=[
  [1,['base-digit-place-values','base-difference-divisibility','base-admissible-divisors','base-two-values'],/70/,['两位数的数位值','Place values in base b','두 자리의 자릿값']],
  [2,['reflections-side-division','reflections-area-ratio','reflections-midpoints','reflections-signed-area-pairs','reflections-heptagon-area'],/588/,['按相同比例分两边','Divide both sides in the same ratios','같은 비율로 나눈 두 변']],
  [3,['flavours-strict-counts','flavours-count-distinct-players','flavours-total-remainder'],/16/,['各口味的人数','Counts for each flavour','맛별 인원수']],
  [4,['integer-lines-factorisation','integer-lines-lattice-steps','integer-lines-deduplicate-origin'],/117/,['两个一次式的乘积','Product of two linear factors','두 일차식의 곱']],
  [5,['eleven-alternating-positions','eleven-complementary-groups','eleven-even-units-digit','eleven-count-and-difference'],/279/,['奇数位和偶数位','Odd and even positions','홀수 자리와 짝수 자리']],
  [6,['trapezoid-circle-diameter','trapezoid-tangent-sums','trapezoid-altitude-triangle','trapezoid-quadratic-sum'],/504/,['两条平行边之间的高','Height between parallel bases','평행한 두 변 사이의 높이']],
  [7,['letters-compare-first','letters-g-first','letters-g-second','letters-total-probability'],/821/,['比较每对字母中的首字母','Compare the first letter in each pair','각 쌍을 첫 글자로 비교']],
  [8,['complex-equidistant-locus','complex-two-tangencies','complex-tangent-distance','complex-sum-of-parameters'],/77/,['到两点距离相等的点','Points at equal distances','같은 거리에 있는 점']],
  [9,['parabola-mirror-and-rotate','parabola-equal-height','parabola-positive-root','parabola-fourth-quadrant-result'],/62/,['旋转与关于 y 轴的对称','Rotation and reflection in the y-axis','회전과 y축 대칭']],
  [10,['grid-first-row-groups','grid-second-row-flows','grid-last-row-unused-digits','grid-prime-exponent-sum'],/81/,['第一行的三组数字','Three groups in the first row','첫째 행의 세 묶음']],
  [11,['wave-two-original-graphs','wave-rising-pairs','wave-last-falling-root','wave-all-intersections-sum'],/259/,['锯齿图像与抛物线','Sawtooth and parabola','톱니 모양 그래프와 포물선']],
  [12,['chamber-factored-signs','chamber-four-sign-cases','chamber-shifted-simplex','chamber-one-sixth-area'],/510/,['分解两个不等式','Factor the two inequalities','부등식을 인수분해']],
  [13,['disk-add-chord-and-regions','disk-four-quadrant-pairs','disk-alternating-endpoints','disk-crossing-probability-table','disk-expected-total'],/204/,['逐条添加弦','Add one chord at a time','현을 하나 더 그으면']],
  [14,['fermat-inscribed-triangles','fermat-bound-along-be','fermat-rotate-to-straight-path','fermat-two-circumcircles','fermat-minimum-sum'],/60/,['五边形内的两个三角形','Two triangles inside the pentagon','오각형 안의 두 삼각형']],
  [15,['cubes-ninth-residues','cubes-unique-unit-class','cubes-exactly-two-units','cubes-divide-all-by-three','cubes-count-smaller-range','cubes-total-count','cubes-final-remainder'],/735/,['立方后的余数','Remainders of cubes','세제곱의 나머지']]
 ];
 await checkAimeBoards(2025,'I',cases);
});

test('2024 AIME II shares all fifteen diagrams and localized steps between both views',async()=>{
 const cases=[
  [1,['ownership-count-items','ownership-extra-count-table','ownership-all-four'],/73/,['按物品统计人数','Count the owners of each item','물건별로 센 인원']],
  [2,['median-even-number-of-entries','median-three-nines-rejected','median-four-distinct-others','median-two-distinct-others','median-sum-of-squares'],/236/,['看中间两个数','Look at the two middle entries','가운데 두 수를 살펴보기']],
  [3,['digits-no-carry','digits-top-row-sum','digits-eight-counters','digits-stars-bars-count'],/45/,['每列两数之和都是 9','Each vertical pair adds to 9','세 세로줄 모두 합이 9']],
  [4,['logs-linear-system','logs-add-all-three','logs-solve-values','logs-weighted-sum'],/33/,['把对数式化成三个一次式','Three linear equations','로그 식을 세 일차식으로']],
  [5,['hexagon-extended-sides','hexagon-corner-similarity','hexagon-three-pieces','hexagon-side-length'],/80/,['围在六边形外的三角形','The triangle around the hexagon','육각형을 둘러싼 삼각형']],
  [6,['max-subsets-fixed-maximum','max-subsets-binary-bits','max-subsets-from-exponents','max-subsets-element-sum'],/55/,['先固定最大元素','Choose the maximum first','최댓값을 먼저 정하기']],
  [7,['digits-four-replacements','digits-add-four-replacements','digits-choose-largest-residues','digits-verify-all-replacements'],/699/,['逐位改成 1','Replace one digit at a time','한 자리씩 1로 바꾸기']],
  [8,['torus-axial-cross-section','torus-internal-contact','torus-external-contact','torus-difference'],/127/,['通过旋转轴的截面','Cross-section through the axis','회전축을 지나는 단면']],
  [9,['chips-empty-row-can-be-filled','chips-fill-equal-colours','chips-two-colour-configurations','chips-count-maximal-placement'],/902/,['若有空行就能再放一枚','An empty row allows another chip','빈 행이나 열이 있으면 더 놓을 수 있어요']],
  [10,['incenter-perpendicular-centres','incenter-half-angle','incenter-opposite-side','incenter-product-area'],/468/,['内心 I 与外心 O','Incentre I and circumcentre O','내심 I와 외심 O']],
  [11,['triples-symmetric-products','triples-factor-one-hundred','triples-three-slices','triples-shared-point'],/601/,['改写对称式','Rewrite the symmetric expression','대칭식의 공통 구조']],
  [12,['envelope-axis-intercepts','envelope-amgm','envelope-unique-contact','envelope-distance-squared'],/23/,['两轴之间的单位线段','Unit segments between the axes','길이가 1인 축 사이의 선분']],
  [13,['unity-all-thirteen-roots','unity-conjugate-factorization','unity-thirteenth-power','unity-final-conjugate-product'],/321/,['单位圆上的十三个根','Thirteen roots on the unit circle','단위원 위의 열세 근']],
  [14,['base-square-place-values','base-square-prime-power-choice','base-square-exclude-one','base-square-least-base'],/211/,['用式子表示两位数','Write a two-digit number algebraically','두 자리 수를 식으로 나타내기']],
  [15,['dodecagon-two-direction-families','dodecagon-corner-fit','dodecagon-even-family-count','dodecagon-odd-family-count','dodecagon-total-count'],/315/,['正十二边形内的长方形','Rectangles in a dodecagon','정십이각형 안의 직사각형']]
 ];
 await checkAimeBoards(2024,'II',cases);
});

test('2024 AIME I shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,['walk-same-stop-equations','walk-subtract-shared-stop','walk-speed-and-stop','walk-new-time'],/204/,['步行用时与停留用时','Walking and stopping time','걷는 시간과 쉬는 시간']],
  [2,['reciprocal-logs-powers','reciprocal-logs-inverse','reciprocal-logs-product'],/25/,['把对数中的指数移到前面','Bring down the powers','로그의 지수를 앞으로']],
  [3,['counter-game-small-positions','counter-game-modulo-pattern','counter-game-count-winning-starts'],/809/,['寻找当前玩家必输的状态','Find losing positions','차례인 사람이 지는 상태 찾기']],
  [4,['lottery-pick-two-groups','lottery-prize-draws','lottery-conditional-probability'],/116/,['选中的四个号码与其余六个号码','Four chosen numbers and six others','내 번호 네 개와 나머지 여섯 개']],
  [5,['rectangles-original-axis','rectangles-two-bisectors','rectangles-equal-radii','rectangles-shared-line-answer'],/104/,['把两个长方形放在坐标平面上','Put the rectangles on an axis','두 직사각형을 좌표평면에 놓기']],
  [6,['path-five-straight-runs','path-count-run-compositions','path-two-starting-directions'],/294/,['转弯四次便有五段直行','Four turns make five straight runs','네 번 꺾이면 곧은 구간은 다섯 개']],
  [7,['real-part-modulus-four','real-part-two-terms','real-part-combine-coefficients','real-part-vector-maximum'],/540/,['z 的模是 4','z has modulus 4','절댓값이 4인 z와 그 역수']],
  [8,['chain-centres-at-equal-height','chain-two-end-bisectors','chain-equal-base-lengths','chain-incircle-as-one-circle'],/197/,['相邻圆心之间的距离','Distance between neighbouring centres','이웃한 원의 중심 사이 거리']],
  [9,['hyperbola-perpendicular-diagonals','hyperbola-both-lines-intersect','hyperbola-squared-diagonal-formula','hyperbola-strict-lower-bound'],/480/,['两条过原点且垂直的对角线','Two perpendicular diagonals through O','원점을 지나 서로 수직인 두 대각선']],
  [10,['tangents-circle-setup','tangents-similar-triangle-ratio','tangents-cosine-rule','tangents-ptolemy-answer'],/113/,['外接圆与两条切线','Circumcircle and tangent lines','외접원과 두 접선']],
  [11,['octagon-blue-to-red','octagon-count-overlaps','octagon-odd-and-two-rotations','octagon-opposite-pairs','octagon-probability-total'],/371/,['把蓝色顶点转到红色位置','Rotate blue vertices to red positions','파란 꼭짓점을 빨간 자리로']],
  [12,['waves-absolute-value-fold','waves-paired-strips','waves-sine-difference-bound','waves-compare-two-crossings','waves-exclude-other-pairs','waves-corner-equations','waves-ratio-growth','waves-corner-two-crossings','waves-total-crossings'],/385/,['绝对值函数的四个区间','Four intervals of the absolute value','절댓값 함수의 네 구간']],
  [13,['fourth-power-order-eight','fourth-power-four-roots','fourth-power-binomial-lift','fourth-power-least-residue'],/110/,['素数必须满足的条件','Conditions on the prime','가능한 소수의 조건']],
  [14,['solid-box-face-diagonals','solid-centre-symmetry','solid-perpendicular-to-face','solid-inradius-value'],/104/,['长方体的面对角线与四面体','Face diagonals of a rectangular box','직육면체의 대각선과 사면체']],
  [15,['box-sphere-space-diagonal','box-sphere-side-bounds','box-sphere-maximise-sum','box-sphere-two-equal-sides','box-sphere-compare-candidates','box-sphere-radius'],/721/,['体对角线是球的直径','A space diagonal is the diameter','공간대각선이 구의 지름']]
 ];
 await checkAimeBoards(2024,'I',cases);
});

test('2023 AIME II shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["apples-six-counts","apples-pair-first-last","apples-maximum-count"],/220/,["苹果数的公差","Common difference in the counts","사과 수의 공차"]],
  [2,["palindrome-octal-place-values","palindrome-reject-descending","palindrome-largest-match"],/585/,["四位的八进制回文数","Four-digit octal palindromes","8진법에서 네 자리 회문수"]],
  [3,["angles-three-equal","angles-two-sine-relations","angles-area-from-side"],/250/,["三个相等的角","Three equal angles","같은 크기의 각 세 개"]],
  [4,["system-product-zero","system-branch-y-four","system-branch-x-equals-z","system-distinct-roots"],/273/,["两式相减后因式分解","Subtract to factor","두 식을 빼서 인수분해"]],
  [5,["rational-reduce-by-gcd","rational-positive-cases","rational-sum-final"],/719/,["把分数约成最简分数","Reduce to lowest terms","기약분수로 약분하기"]],
  [6,["midpoint-missing-corner","midpoint-opposite-arms","midpoint-two-halves","midpoint-complement"],/35/,["落在缺角正方形内的中点","A midpoint in the missing square","빠진 정사각형에 놓이는 중점"]],
  [7,["colours-rectangle-diameters","colours-solid-and-mixed","colours-count-pair-types","colours-count-total"],/928/,["长方形的两条对角线","The two diagonals of a rectangle","직사각형의 두 대각선"]],
  [8,["seventh-roots-circle","seventh-roots-reverse-product","seventh-roots-reduce-powers","seventh-roots-evaluate-polynomial"],/24/,["单位圆上的七个单位根","The seven roots on the unit circle","일곱 단위근을 한 원에 표시"]],
  [9,["trapezoid-chord-midpoints","trapezoid-same-side-impossible","trapezoid-power-height","trapezoid-area-result"],/33/,["切点与弦的中点","The tangencies and chord midpoints","접점에서 현의 가운데로"]],
  [10,["residues-grid-example","residues-orient-next-column","residues-order-column-types","residues-count-divisors"],/144/,["相邻方格的余数不同","Adjacent cells have distinct residues","나머지가 다른 이웃 칸"]],
  [11,["family-complementary-pairs","family-singleton-choice","family-edges-triangle-or-star","family-count-stars","family-total-count"],/81/,["互为补集的集合对","Pairs of complementary sets","서로 여집합인 집합들"]],
  [12,["median-triangle-coordinates","median-secant-power","median-equal-angle-tangents","median-final-length"],/247/,["放置三角形与中点","Place the triangle and the midpoint","좌표에 삼각형과 중점 놓기"]],
  [13,["trig-powers-two-identities","trig-powers-integrality","trig-powers-new-recurrence","trig-powers-digit-cycle","trig-powers-allowed-count"],/167/,["三角比的两个等式","Two identities for the trig ratios","삼각비 관계식 두 개"]],
  [14,["water-cube-edge-by-projections","water-dry-tetrahedron","water-trim-outer-tip","water-volume-final"],/751/,["由顶点高度求棱长","Use the heights to find the edge","꼭짓점의 높이로 모서리 구하기"]],
  [15,["inverse-binary-lift","inverse-eleven-digit-block","inverse-bit-complements","inverse-count-valid-indices"],/363/,["把 23 的逆元写成二进制","Write the inverse of 23 in binary","23의 역원을 이진수로 보기"]]
 ];
 await checkAimeBoards(2023,'II',cases);
});

test('2023 AIME I shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["seats-seven-opposite-pairs","seats-five-distinct-pairs","seats-probability-final"],/191/,["七对相对的座位","Seven pairs of opposite seats","마주 보는 자리 일곱 쌍"]],
  [2,["log-base-substitution","log-base-check-roots","log-base-recover-number"],/881/,["用一个变量代换对数","Substitute one variable for the log","로그를 하나의 문자로 치환"]],
  [3,["intersections-choose-line-pair","intersections-multiply-by-multiplicity","intersections-two-line-points"],/607/,["选出一对直线","Choose a pair of lines","직선 두 개를 한 쌍으로"]],
  [4,["factorial-prime-exponents","factorial-square-parities","factorial-independent-geometric-sums","factorial-final-exponent-sum"],/12/,["把 13! 分解质因数","Prime factorisation of 13!","13!의 소인수분해"]],
  [5,["square-coordinate-radius","square-opposite-distance-products","square-sum-squared-products","square-final-area"],/106/,["外接圆的圆心与半径","The centre and radius of the circle","외접원의 중심과 반지름"]],
  [6,["cards-guess-majority-colour","cards-state-recurrence","cards-fill-expectation-table","cards-final-expected-score"],/51/,["猜剩余张数较多的颜色","Guess the colour with more cards","남은 카드에서 더 많은 색"]],
  [7,["remainders-parity-and-period","remainders-even-odd-cases","remainders-three-modular-classes","remainders-count-below-limit"],/49/,["三个余数的奇偶性相同","Three remainders share a parity","같은 홀짝인 나머지 세 개"]],
  [8,["rhombus-height-from-two-distances","rhombus-pinpoint-incircle-point","rhombus-angle-from-tangent-distance","rhombus-perimeter-final"],/125/,["两条对边之间的高","Height between opposite sides","마주 보는 두 변 사이의 높이"]],
  [9,["cubic-factor-out-known-root","cubic-quadratic-has-root-two","cubic-quadratic-repeated-root","cubic-count-coefficients"],/738/,["减去 p(2) 并提出 x−2","Subtract p(2) and factor x−2","p(2)를 빼고 x−2로 묶기"]],
  [10,["floors-sum-before-rounding","floors-isolate-integer-a","floors-five-remainder-values","floors-final-value"],/944/,["向下取整前的分子和","Sum the numerators before flooring","내림 전 분자의 합"]],
  [11,["consecutive-mark-pair","consecutive-remove-neighbours","consecutive-fibonacci-choices","consecutive-add-all-positions"],/235/,["选唯一的一对连续整数","Choose the only consecutive pair","연속한 한 쌍의 자리 고르기"]],
  [12,["equilateral-given-points","equilateral-project-equal-angles","equilateral-cancel-three-projections","equilateral-tangent-square"],/75/,["等边三角形及三个点的坐标","Coordinates of the triangle and points","정삼각형과 세 점의 좌표"]],
  [13,["volumes-face-diagonals","volumes-dot-product-signs","volumes-gram-determinant","volumes-ratio-final"],/125/,["由菱形对角线求棱长","Find edge lengths from the diagonals","마름모 대각선에서 모서리 길이"]],
  [14,["clock-grid-state-moves","clock-row-exits-shift","clock-twelve-step-row-jump","clock-count-coprime-exit-sets"],/608/,["用坐标表示两个指针的位置","Represent the two hands by coordinates","두 바늘의 위치를 좌표로 표시"]],
  [15,["prime-triangle-complex-norm","prime-triangle-use-sum-and-difference","prime-triangle-finite-bound","prime-triangle-candidate-table","prime-triangle-verify-attainment"],/349/,["整数坐标与素数 p","Integer coordinates and prime p","정수 좌표와 소수 p"]]
 ];
 await checkAimeBoards(2023,'I',cases);
});

test('2022 AIME II shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["crowd-original-and-new-totals","crowd-use-integral-adult-count","crowd-minimum-attainable"],/154/,["巴士到来前与到来后","Before and after the bus arrives","버스가 오기 전과 온 뒤"]],
  [2,["match-three-equally-likely-pairings","match-azar-first-branch","match-azar-may-be-in-final","match-total-title-probability"],/125/,["把半决赛配对分成两类","Split the semifinal pairings","준결승 대진을 두 경우로"]],
  [3,["pyramid-height-from-volume","pyramid-sphere-centre-equidistant","pyramid-circumsphere-radius"],/21/,["用体积求棱锥的高","Find the height from the volume","부피로 각뿔의 높이 구하기"]],
  [4,["ratio-common-log-value","ratio-subtract-equal-ratios","ratio-invert-both-logarithms"],/112/,["把两个对数换到同一个底","Change both logarithms to one base","같은 로그를 자연로그의 비로"]],
  [5,["gaps-sum-of-two-shorter-gaps","gaps-prime-pairs-differ-by-two","gaps-count-two-orders"],/72/,["三个质数间隔之间的关系","Relate the three prime gaps","세 거리의 관계"]],
  [6,["sorted-balance-absolute-sums","sorted-bound-two-positions","sorted-attain-max-gap"],/841/,["正数部分与负数部分的和","Totals of the positive and negative terms","양수 부분과 음수 부분의 합"]],
  [7,["tangent-triangle-centre-distances","tangent-triangle-altitude","tangent-triangle-area"],/192/,["两条公切线的交点","Where the common tangents meet","두 원의 공통 접선이 만나는 점"]],
  [8,["blocks-floor-change-boundaries","blocks-isolated-single-integer","blocks-count-unique-values"],/80/,["找出向下取整值改变的边界","Find where a floor value changes","내림값이 바뀌는 경계"]],
  [9,["regions-count-pair-crossings","regions-count-vertices-and-edges","regions-euler-bounded-count"],/244/,["端点顺序与线段相交","Endpoint order and crossing segments","끝점 순서와 선분의 교차"]],
  [10,["choices-nested-combination","choices-hockey-stick","choices-final-remainder"],/4/,["把一项组合数写成乘积","Write one term as a product","조합을 곱의 꼴로 정리"]],
  [11,["reflection-across-bisectors","reflection-midpoint-equidistant","reflection-half-angle-height","reflection-area-squared"],/180/,["关于角平分线作对称","Reflect across the angle bisectors","각의 이등분선에 대해 반사"]],
  [12,["ellipses-focus-distance-sums","ellipses-triangle-inequality-sums","ellipses-crossing-attains-bound"],/23/,["两个椭圆的焦点与距离和","The foci and the distance sums","두 타원의 초점과 거리의 합"]],
  [13,["series-drop-high-numerator-powers","series-reduce-four-residues","series-stars-and-bars-count"],/220/,["忽略高于 2022 次的项","Ignore powers above 2022","2022보다 큰 지수의 항 제외"]],
  [14,["stamps-extend-covered-interval","stamps-count-upper-bound","stamps-exclude-middle-denominations","stamps-three-least-denominations"],/188/,["连续覆盖所有金额","Cover every amount without gaps","빠지는 금액 없이 잇기"]],
  [15,["hexagon-reflect-across-bisector","hexagon-ptolemy-in-trapezoid","hexagon-height-and-trapezoid-area","hexagon-side-triangle-area","hexagon-add-three-areas"],/140/,["对上方四边形作轴对称","Reflect the upper quadrilateral","위쪽 사각형을 대칭이동하기"]]
 ];
 await checkAimeBoards(2022,'II',cases);
});

test('2022 AIME I shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["linear-sum-quadratic-terms-cancel","linear-sum-measure-change","linear-sum-read-intercept"],/116/,["相加二次项系数","Add the quadratic coefficients","이차항의 계수를 더하기"]],
  [2,["base-digits-place-values","base-digits-modulo-nine","base-digits-recover-227"],/227/,["按位值展开两个数","Expand both numbers by place value","자리마다 다른 자릿값"]],
  [3,["trapezoid-isosceles-bisector","trapezoid-bisectors-are-medians","trapezoid-assign-horizontal-coordinates","trapezoid-subtract-midpoint-coordinates"],/242/,["找出两个相等的角","Find the two equal angles","각의 크기가 같은 삼각형"]],
  [4,["complex-unit-circle-arguments","complex-turn-congruence","complex-residue-count-table"],/834/,["在单位圆中标出辐角","Locate the three arguments","단위원에서 세 편각 찾기"]],
  [5,["river-midpoint-of-starts","river-bank-and-water-velocities","river-subtract-squared-speeds","river-land-distance"],/550/,["到岸点在两起点的中间","Place the landing point midway","두 출발점에서 같은 거리"]],
  [6,["sequence-choose-interior-pair","sequence-complete-fixed-triples","sequence-new-four-term-progressions","sequence-count-valid-pairs"],/228/,["在范围内选两个数","Choose two numbers in range","두 수의 범위에서 뽑기"]],
  [7,["digit-products-gap-one","digit-products-bound-denominator","digit-products-check-six-cases"],/289/,["先构造分子为 1 的分数","Build a fraction with numerator 1","분자가 1인 예 만들기"]],
  [8,["three-circles-tangent-radius","three-circles-center-coordinates","three-circles-y-axis-intersections","three-circles-inscribed-triangle-side"],/378/,["沿角平分线求半径","Find the radius along the bisector","이등분선에서 반지름 찾기"]],
  [9,["matching-blocks-opposite-parity","matching-blocks-two-six-permutations","matching-blocks-probability"],/247/,["数出同色积木之间的格子","Count positions between a matching pair","같은 색의 두 자리 사이"]],
  [10,["spheres-common-cross-section","spheres-first-vertical-difference","spheres-find-the-first-two-heights","spheres-last-horizontal-distance"],/756/,["联系截面半径与球心高度","Relate the cross-section to the center","단면 반지름과 구 중심의 높이"]],
  [11,["parallelogram-tangent-secant-lengths","parallelogram-equal-b-tangents","parallelogram-height-equals-diameter","parallelogram-cosine-rule-sides","parallelogram-compute-area"],/150/,["利用切线与割线的关系","Use the tangent–secant relation","접선과 할선의 길이 관계"]],
  [12,["sets-mark-the-common-element","sets-vandermonde-count","sets-ratio-cancel-factorials","sets-add-last-three-digits"],/245/,["先选择公共元素","Choose the common element first","교집합의 원소를 먼저 고르기"]],
  [13,["repeating-decimal-divisor-of-9999","repeating-decimal-largest-coprime-divisor","repeating-decimal-prime-factor-cases","repeating-decimal-final-three-numerators"],/392/,["把循环小数写成分数","Write the decimal as a fraction","순환소수를 분수로 쓰기"]],
  [14,["cleaver-half-distance-along-perimeter","cleaver-parallel-to-angle-bisectors","cleaver-angle-and-side-product","cleaver-square-of-side-difference","cleaver-check-square-candidates"],/459/,["沿边走半个周长","Walk half the perimeter","둘레의 절반만큼 이동"]],
  [15,["radical-trig-variable-substitution","radical-trig-sine-addition","radical-trig-two-angle-triples","radical-trig-square-the-product"],/33/,["用角表示三个未知数","Substitute angles for the variables","양의 미지수를 각으로 바꾸기"]]
 ];
 await checkAimeBoards(2022,'I',cases);
});

test('2021 AIME II shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["palindrome-match-outside-digits","palindrome-average-each-digit","palindrome-add-place-value-means"],/550/,["首位与末位相同","Match the first and last digits","첫 자리와 마지막 자리가 같아요"]],
  [2,["equilateral-parallel-upper-triangle","equilateral-shade-bed","equilateral-shade-afg","equilateral-use-area-ratio"],/336/,["平行线上的两个等边三角形","Two equilateral triangles on parallels","평행선으로 놓인 두 정삼각형"]],
  [3,["cyclic-triples-discard-multiple-of-three","cyclic-triples-factor-two-products","cyclic-triples-count-ordered-residue-choices"],/80/,["去掉含 3 的乘积","Remove products containing 3","3이 포함된 곱을 지우기"]],
  [4,["cubics-share-both-conjugates","cubics-first-root-sum-zero","cubics-second-pairwise-products-zero"],/330/,["实系数与共轭复根","Real coefficients and conjugate roots","실수 계수와 켤레근"]],
  [5,["obtuse-area-supplementary-angles","obtuse-area-test-opposite-longer-given-side","obtuse-area-cosine-rule-threshold","obtuse-area-keep-only-one-triangle"],/736/,["相同面积对应两个夹角","Two included angles for one area","같은 넓이를 만드는 두 각"]],
  [6,["set-pairs-three-regions","set-pairs-product-forces-containment","set-pairs-element-memberships","set-pairs-subtract-equal-pairs"],/454/,["数三个区域的元素","Count the three regions","세 영역의 원소 개수"]],
  [7,["symmetric-sums-substitute-for-ab","symmetric-sums-eliminate-d","symmetric-sums-check-discriminants","symmetric-sums-add-squared-values"],/145/,["代入前两个数的和","Substitute the sum of the first two numbers","두 수의 합을 식에 넣기"]],
  [8,["cube-walk-first-and-later-moves","cube-walk-four-edge-states","cube-walk-eighth-move-table","cube-walk-top-probability"],/49/,["第一步与后面七步","One first move and seven later moves","처음 한 번과 나머지 일곱 번"]],
  [9,["orders-given-common-prime","orders-compare-two-adic-powers","orders-construct-common-divisor","orders-count-higher-level-pairs"],/295/,["用 2 在公因数下的阶","Use the order of 2 at a common prime","공약수에서 2의 거듭제곱 보기"]],
  [10,["wedge-spheres-cannot-straddle-plane","wedge-center-and-contact-projections","wedge-centers-form-right-triangle","wedge-small-contact-distance"],/335/,["说明三个球位于同一侧","Place all spheres in the same wedge","세 구가 같은 쪽에 있는 이유"]],
  [11,["student-runs-group-allowed-starts","student-runs-check-exclusive-ends","student-runs-keep-overlapping-middle","student-runs-sum-four-largest-values"],/258/,["列出有两个不同倍数的区间","List runs with two different multiples","서로 다른 두 배수가 든 구간"]],
  [12,["diagonal-dot-product-from-side-squares","diagonal-absolute-dot-product","diagonal-sine-and-tangent"],/47/,["由边长平方找到点积","Relate side squares to the dot product","변 길이의 제곱에서 내적 찾기"]],
  [13,["crt-start-mod-eight-and-125","crt-combine-four-and-five","crt-lift-to-25-and-100","crt-combine-to-1000"],/797/,["分别取模 8 和模 125","Work modulo 8 and 125","8과 125로 나눠 보기"]],
  [14,["centroid-coordinate-setup","centroid-perpendicular-line-equation","centroid-same-rotation-and-scale","centroid-central-angles-along-arc","centroid-solve-angle-ratio"],/592/,["以重心为坐标原点","Use the centroid as the origin","무게중심을 좌표의 원점으로"]],
  [15,["square-recursion-find-stopping-squares","square-recursion-difference-for-next-square","square-recursion-eliminate-smaller-k","square-recursion-confirm-258"],/258/,["找出两个递推的停止点","Find where each recursion stops","어느 제곱수에서 멈추는지 확인"]]
 ];
 await checkAimeBoards(2021,'II',cases);
});

test('2021 AIME I shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["race-repeat-or-switch","race-one-switch-at-last-race","race-two-switches-around-middle-loss","race-add-one-and-four-cases"],/97/,["余下五场中输一场","One loss in the remaining five races","남은 다섯 경주에 한 번의 패배"]],
  [2,["rectangle-overlap-set-coordinates","rectangle-overlap-diagonal-bisection","rectangle-overlap-parallel-width","rectangle-overlap-find-area"],/109/,["给两个矩形建立坐标","Put both rectangles on a coordinate grid","두 직사각형에 좌표 놓기"]],
  [3,["powers-two-factor-the-smaller-power","powers-two-uniqueness-of-odd-part","powers-two-count-nine-odd-factors"],/50/,["提出较小的 2 的幂","Factor out the smaller power","작은 거듭제곱을 인수로 빼기"]],
  [4,["coins-choose-two-gaps","coins-remove-equal-piles","coins-divide-by-six-orders"],/331/,["在两个空隙处分堆","Choose two gaps between coins","동전 사이 두 칸에서 나누기"]],
  [5,["special-terms-sum-of-squares","special-divisors-of-twelve","special-find-square-candidates"],/31/,["把三项的平方相加","Sum the squares of the three terms","세 항의 제곱을 더해 정리"]],
  [6,["cube-distance-coordinate-axes","cube-distance-cancel-edge-terms","cube-distance-scale-by-twelve"],/192/,["把三条棱作为坐标轴","Use the three edges as coordinate axes","모서리 세 개를 좌표축으로"]],
  [7,["sines-both-values-reach-one","sines-eliminate-the-common-x","sines-coprime-residue-pairs","sines-count-by-gcd"],/63/,["两个正弦值都必须等于 1","Both sine values must be 1","두 사인의 값이 모두 1"]],
  [8,["absolute-parabola-two-target-levels","absolute-parabola-three-positive-branches","absolute-parabola-three-intersections-per-side","absolute-parabola-intersect-two-height-bounds"],/57/,["改看两条水平线的交点","Use two horizontal target heights","두 가로선과의 교점으로 바꾸기"]],
  [9,["trapezoid-distance-coordinate-baseline","trapezoid-distance-two-perpendicular-feet","trapezoid-distance-square-and-subtract","trapezoid-distance-find-the-area"],/567/,["把等腰梯形放在坐标系中","Place the trapezoid on a coordinate grid","등변사다리꼴을 좌표로 나타내기"]],
  [10,["shifted-fraction-track-gap","shifted-fraction-invariant-and-common-divisor","shifted-fraction-gaps-return-to-one","shifted-fraction-add-the-five-term-numbers"],/59/,["记录分母与分子的差","Track the denominator–numerator gap","분자·분모 차를 기록"]],
  [11,["cyclic-feet-reflect-and-scale","cyclic-feet-ptolemy-diagonal-product","cyclic-feet-area-finds-cosine","cyclic-feet-compute-perimeter"],/301/,["用反射和缩放得到垂足","Reflect and scale to reach the perpendicular feet","대칭과 닮음으로 수선의 발 찾기"]],
  [12,["frog-gaps-track-even-cyclic-gaps","frog-gaps-count-eight-transitions","frog-gaps-expectation-equations","frog-gaps-solve-for-initial-time"],/19/,["记录三个圆周间隔","Track the cyclic gaps","개구리 사이 간격을 세기"]],
  [13,["radical-axis-tangent-center-distances","radical-axis-power-difference-at-center","radical-axis-distance-to-common-chord","radical-axis-chord-finds-center-separation"],/672/,["利用外切得到圆心距离","Use the center distances from tangency","외접하는 원들의 중심 거리"]],
  [14,["divisor-sum-check-prime-powers","divisor-sum-primes-congruent-to-one","divisor-sum-prime-orders","divisor-sum-check-three-residue-cases","divisor-sum-least-exponent-factorization"],/125/,["分别检查各个质数幂","Check each prime-power factor","소인수의 거듭제곱마다 확인"]],
  [15,["parabolas-add-to-get-a-circle","parabolas-radius-bound-and-quartic","parabolas-four-real-roots-by-sign-changes","parabolas-factor-at-threshold","parabolas-exclude-small-k-and-add-endpoints"],/285/,["把两式相加得到圆方程","Combine the equations to find a circle","두 식을 더해 원의 식 구하기"]]
 ];
 await checkAimeBoards(2021,'I',cases);
});

test('2020 AIME II shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["factor-pairs-factor-the-power","factor-pairs-nonnegative-exponents","factor-pairs-multiply-choice-counts"],/231/,["写成质因数的幂","Write the prime factorization","소인수의 거듭제곱으로 쓰기"]],
  [2,["slope-area-boundary-through-fixed-point","slope-area-right-hand-trapezoid","slope-area-add-two-trapezoids"],/171/,["画出斜率为二分之一的界线","Draw the line of slope one-half","기울기 1/2인 경계선"]],
  [3,["two-logs-change-base","two-logs-clear-denominators","two-logs-valid-solution"],/103/,["使用换底公式","Apply change of base","밑 변환 공식 적용"]],
  [4,["rotation-compare-directed-sides","rotation-transform-center-relative-vector","rotation-solve-for-center-coordinates"],/108/,["比较对应边的方向","Compare the two side directions","대응하는 변의 방향 비교"]],
  [5,["digit-sums-hexadecimal-first-letter","digit-sums-octal-minimum-for-ten","digit-sums-minimal-base-four-digits","digit-sums-reduce-modulo-1000"],/151/,["找第一个十六进制字母","Find the first hexadecimal letter","16진법에서 처음 나오는 문자"]],
  [6,["period-five-normalize-the-recurrence","period-five-next-three-terms","period-five-original-pair-reappears","period-five-evaluate-target-position"],/626/,["乘以 5 化简递推式","Multiply by 5 to simplify the recurrence","5를 곱해 점화식 정리"]],
  [7,["cone-cross-section-perpendicular-axes","cone-distance-from-supporting-planes","cone-center-origin-attains-bound","cone-square-maximum-radius"],/298/,["画出经过两条轴的截面","Draw the cross-section through both axes","두 원뿔의 축이 만나는 단면"]],
  [8,["zeros-absolute-reflection-pairs","zeros-progression-of-step-two","zeros-count-times-mean","zeros-first-sum-over-threshold"],/101/,["把非负零点在两侧对称放置","Reflect each nonnegative zero","절댓값에서 양쪽 영점 찾기"]],
  [9,["seats-original-adjacent-pairs","seats-connected-blocks-and-orders","seats-count-required-adjacencies","seats-inclusion-exclusion-total"],/90/,["标出原来相邻的五对","Mark the five original adjacent pairs","처음에 이웃했던 다섯 짝"]],
  [10,["cube-sum-triangular-square","cube-sum-divisor-of-332","cube-sum-check-unscaled-remainders","cube-sum-two-valid-n-values"],/239/,["用三角数的平方表示立方和","Use the square of the triangular number","세제곱의 합과 나머지"]],
  [11,["shared-roots-map-each-polynomial-sum","shared-roots-compare-sum-and-product","shared-roots-eliminate-the-unknown-constant","shared-roots-compute-r-zero"],/71/,["标记三个公共根","Label the three shared roots","두 합씩 공유하는 세 근"]],
  [12,["numbered-grid-centers-in-top-and-bottom-rows","numbered-grid-row-and-column-from-division","numbered-grid-overlap-the-open-column-interval","numbered-grid-valid-counts-by-rows"],/248/,["定位三个方格","Locate the three squares","세 칸의 위치를 잡기"]],
  [13,["pentagon-tangent-lengths-by-side-sums","pentagon-half-exterior-tangent-identity","pentagon-two-pairs-of-complementary-angles","pentagon-area-from-inradius"],/60/,["把每条边分成两段切线","Split each side into tangent lengths","변 길이를 두 접선의 합으로"]],
  [14,["iterated-fractional-part-one-branch-range","iterated-fractional-part-inverse-chain","iterated-fractional-part-endpoint-2020","iterated-fractional-part-count-repeated-choices"],/10/,["观察函数在一个区间上的图像","Read the function on a single interval","한 구간에서 함수가 그리는 부분"]],
  [15,["tangent-projection-midpoint","tangent-projection-circle-and-perpendiculars","tangent-projection-parallelogram-diagonals","tangent-projection-compute-xy-square"],/717/,["由 BC 的中点求 TM²","Use the midpoint of BC to find TM²","BC의 중점을 잡고 TM² 구하기"]]
 ];
 await checkAimeBoards(2020,'II',cases);
});

test('2020 AIME I shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["angle-chain-first-isosceles","angle-chain-angles-at-d","angle-chain-equal-final-base-angles","angle-chain-triangle-sum"],/547/,["找出底角与外角","Trace the base and exterior angles","이등변삼각형의 밑각과 외각"]],
  [2,["log-progression-change-bases","log-progression-middle-term-squared","log-progression-discard-zero","log-progression-check-ratio"],/17/,["把对数统一为以 2 为底","Express all logs in base two","로그의 밑을 2로 통일"]],
  [3,["two-bases-align-place-values","two-bases-leading-digit-minimum","two-bases-test-second-digit","two-bases-decimal-verification"],/621/,["比较两种进制的位值","Compare place values in both bases","두 진법의 각 자릿값 비교"]],
  [4,["suffix-divisors-factor-out-prefix","suffix-divisors-list-digit-sums","suffix-divisors-add-twelve-suffixes"],/93/,["分开末四位与前面的数字","Separate the four-digit suffix","끝 네 자리와 앞부분 분리"]],
  [5,["card-rows-insert-chosen-card","card-rows-two-deletions-one-inversion","card-rows-remove-duplicate-constructions","card-rows-double-by-reversal"],/52/,["选择一张牌和一个插入位置","Choose a card and an insertion point","카드 하나를 골라 돌아갈 자리 정하기"]],
  [6,["sphere-hole-section-height","sphere-centers-pythagorean-distance","sphere-eliminate-radical","sphere-verify-positive-root"],/173/,["在截面中标出圆孔半径","Show the hole radii in cross-section","단면에서 구멍의 반지름 표시"]],
  [7,["committee-fix-two-group-sizes","committee-choose-unselected-complement","committee-factor-binomial"],/81/,["确定两组入选人数","Pair the two member counts","위원회에서 두 인원수 맞추기"]],
  [8,["bug-turn-and-halve","bug-geometric-displacements","bug-modulus-squared"],/103/,["每一步逆时针旋转 60°","Rotate each step 60° counterclockwise","한 걸음마다 반시계 방향으로 60°"]],
  [9,["divisor-chain-factor-sample-space","divisor-chain-monotone-exponents","divisor-chain-combine-independent-probabilities"],/77/,["用两个质因数的指数表示因数","Represent each divisor by two exponents","약수를 두 소인수의 지수로 표현"]],
  [10,["power-divisibility-prime-at-least-eleven","power-divisibility-compare-valuation-products","power-divisibility-bound-n","power-divisibility-test-candidates"],/407/,["限制两数共有的质因数","Bound every common prime factor","두 수를 나누는 소인수의 범위"]],
  [11,["composition-write-inner-values","composition-count-one-root","composition-use-two-roots","composition-add-two-cases"],/510/,["找出两个内层函数值相同的条件","Find when the inner values agree","두 함수값이 같은 조건"]],
  [12,["valuation-difference-factor-147","valuation-order-four-mod-five","valuation-lift-after-fourth-power","valuation-count-divisors"],/270/,["求 3 和 7 的指数","Find the exponents at 3 and 7","3과 7의 거듭제곱 지수"]],
  [13,["angle-bisectors-split-opposite-side","angle-bisectors-construct-e","angle-bisectors-add-f","angle-bisectors-use-half-angle-tangents","angle-bisectors-compute-area"],/36/,["用角平分线分出 BC 两段","Split BC by the angle bisector","각의 이등분선으로 BC 나누기"]],
  [14,["quadratic-pairs-fixed-root-sum","quadratic-pairs-three-four-together","quadratic-pairs-three-four-separate","quadratic-pairs-use-root-product","quadratic-pairs-add-possible-squares"],/85/,["把四个根分成两对","Group the four roots into pairs","합이 같은 두 근의 쌍"]],
  [15,["orthocenter-chord-direction","orthocenter-chord-midpoint","orthocenter-circumradius-from-chord","orthocenter-base-and-altitude","orthocenter-finish-area"],/58/,["确定切线的方向","Find the tangent direction","접선은 반지름에 수직"]]
 ];
 await checkAimeBoards(2020,'I',cases);
});

test('2019 AIME II shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["overlap-subtract-squared-distances","overlap-reflect-the-coordinate","overlap-find-shared-apex","overlap-evaluate-common-area"],/59/,["用两条边的长度确定 C","Locate C from the two side lengths","두 변의 길이로 점 C의 좌표 구하기"]],
  [2,["lily-pad-two-incoming-jumps","lily-pad-seed-two-probabilities","lily-pad-compute-seventh-probability"],/107/,["相加最后两种跳法的概率","Add the probabilities of the two last jumps","두 가지 마지막 점프의 확률 더하기"]],
  [3,["factor-tuple-place-middle-prime","factor-tuple-count-divisors","factor-tuple-multiply-independent-choices"],/96/,["确定质数 71 的位置","Locate the prime 71","소수 71이 들어가는 자리"]],
  [4,["dice-square-even-number-of-fives","dice-square-face-parity-patterns","dice-square-counts-for-0-2-4-fives","dice-square-reduce-probability"],/187/,["确定 5 出现的可能次数","Count the possible occurrences of 5","5가 나오는 횟수"]],
  [5,["advisor-circle-empty-even-chairs","advisor-circle-no-right-left-transition","advisor-circle-three-vacancy-separations","advisor-circle-arrange-four-pairs"],/520/,["从偶数号座位选两个空位","Choose two vacant even seats","여섯 짝수 자리에서 빈 두 자리 고르기"]],
  [6,["martian-log-change-base","martian-log-reduce-to-linear","martian-log-evaluate-base"],/216/,["换底并引入新变量","Change bases with a new variable","새 변수와 밑 변환 공식"]],
  [7,["three-parallel-cuts-draw-short-segments","three-parallel-cuts-signed-relative-heights","three-parallel-cuts-extend-to-intersections","three-parallel-cuts-scale-perimeter"],/715/,["标出三条截线及其相似比","Show the three cuts and their scale factors","세 절단선과 닮음비"]],
  [8,["sixth-root-six-rotations","sixth-root-equal-imaginary-coordinates","sixth-root-use-coefficient-upper-bounds","sixth-root-polynomial-at-one"],/53/,["在单位圆上标出每次 60° 的旋转","Mark the 60° rotations on the unit circle","단위원에서 60°씩 회전"]],
  [9,["twenty-pretty-factor-and-divisor-count","twenty-pretty-eliminate-exponents","twenty-pretty-solve-two-remaining-forms","twenty-pretty-add-and-divide"],/472/,["用到关于 20 的两个条件","Use the two conditions involving 20","약수 20개와 20의 배수 조건"]],
  [10,["tangent-cycle-three-doublings","tangent-cycle-uniqueness-modulo-180","tangent-cycle-compare-orbit-signs","tangent-cycle-compute-angle"],/547/,["正切符号每三步重复","The tangent sign repeats every three steps","탄젠트의 부호가 세 단계마다 반복"]],
  [11,["two-circles-match-tangent-chord-angles","two-circles-similarity-and-double-angle","two-circles-cosine-laws","two-circles-common-chord-length"],/11/,["找出相等的弦切角","Match the tangent-chord angles","두 접선과 현에서 같은 각 찾기"]],
  [12,["progressive-sequence-rescale-tail","progressive-sequence-count-by-divisor","progressive-sequence-fill-from-smaller-sums","progressive-sequence-total-plus-single"],/47/,["去掉首项后除以公因数","Remove the first term and rescale","첫째 항을 빼고 공통인수로 나누기"]],
  [13,["octagon-eight-equal-central-sectors","octagon-shift-vertex-signed-area","octagon-project-on-perpendicular-normals","octagon-sixth-region-from-two-projections"],/504/,["从圆心画出八个扇形","Eight sectors from the circle center","원의 중심에서 나눈 여덟 부채꼴"]],
  [14,["stamp-amount-range-and-five-step","stamp-last-gap-and-first-amount","stamp-first-amounts-by-residue-table","stamp-two-valid-values-sum"],/71/,["在同一余数类中每次增加五分","Move by five within one residue class","5센트씩 같은 나머지의 금액 만들기"]],
  [15,["altitude-feet-similar-triangles","altitude-feet-ordered-chord-products","altitude-feet-reexpress-the-products","altitude-feet-link-cosine-equation","altitude-feet-compute-sides-product"],/574/,["用两个垂足找出相似三角形","Use the perpendicular feet to find similar triangles","두 수선의 발에서 닮은삼각형 찾기"]]
 ];
 await checkAimeBoards(2019,'II',cases);
});

test('2019 AIME I shares all fifteen localized diagram sequences across both reviews',async()=>{
 const cases=[
  [1,["runs-of-nines-convert-the-summands","runs-of-nines-find-the-last-four-digits","runs-of-nines-subtract-and-sum-digits"],/342/,["把一串 9 写成 10 的幂减 1","Write each run of nines as a power minus one","9가 이어진 수를 거듭제곱으로 쓰기"]],
  [2,["gap-choices-count-all-ordered-pairs","gap-choices-count-each-j","gap-choices-reduce-the-probability"],/29/,["数出两人的有序选择","Count the ordered pairs of choices","두 사람의 선택을 순서쌍으로 세기"]],
  [3,["hexagon-corners-total-right-triangle-area","hexagon-corners-use-included-angles","hexagon-corners-area-of-each-cut","hexagon-corners-subtract-three-areas"],/120/,["求直角三角形的总面积","Find the area of the right triangle","직각삼각형 전체의 넓이"]],
  [4,["soccer-substitutions-count-eligible-players","soccer-substitutions-multiply-in-order","soccer-substitutions-add-and-reduce"],/122/,["区分场上队员和替补","Track players on the field and the bench","경기에 있는 선수와 대기 선수 구분"]],
  [5,["origin-path-first-hit-final-diagonal","origin-path-count-by-diagonal-steps","origin-path-sum-weighted-lengths","origin-path-include-final-one-third"],/252/,["找出碰到坐标轴前的点","Find the point before the first axis hit","좌표축을 만나기 전 지나는 점"]],
  [6,["quadrilateral-altitude-locate-the-foot","quadrilateral-altitude-right-triangle-product","quadrilateral-altitude-compare-other-triangles","quadrilateral-altitude-solve-the-remaining-distance"],/90/,["标出两条对角线与垂足","Mark the diagonals and perpendicular foot","두 대각선과 수선의 발 표시"]],
  [7,["gcd-log-remove-logarithms","gcd-log-use-min-and-max-exponents","gcd-log-eliminate-reversed-exponent-order","gcd-log-count-both-primes"],/880/,["由对数方程确定质因数","Find the primes from the logarithm equations","로그 식에서 두 소인수 찾기"]],
  [8,["power-sum-two-squared-values","power-sum-build-recurrence","power-sum-select-the-smaller-root","power-sum-compute-sixth-value"],/67/,["把正弦与余弦的平方设为变量","Use the two squared trigonometric values","사인과 코사인의 제곱을 변수로 정하기"]],
  [9,["adjacent-divisors-split-possible-counts","adjacent-divisors-check-fourth-power-neighbors","adjacent-divisors-check-square-minus-one","adjacent-divisors-check-square-plus-one","adjacent-divisors-add-least-six"],/540/,["把因数个数和 7 分成两类","Split the divisor-count sum of seven","약수 개수의 합 7을 두 경우로 나누기"]],
  [10,["triple-roots-read-coefficient-first-sum","triple-roots-count-two-types-of-pairs","triple-roots-rewrite-square-sum","triple-roots-pair-sum-magnitude"],/352/,["每个不同的根都出现三次","Each distinct root occurs three times","같은 근이 세 번씩 등장"]],
  [11,["excircle-tangencies-inradius-and-height","excircle-tangencies-radius-at-internal-contact","excircle-tangencies-external-center-distance","excircle-tangencies-solve-side-ratio","excircle-tangencies-minimum-integer-sides"],/20/,["求半周长与内切圆半径","Find the semiperimeter and inradius","이등변삼각형의 반둘레와 내접원"]],
  [12,["complex-iterations-identify-two-vectors","complex-iterations-divide-perpendicular-vectors","complex-iterations-solve-the-real-part","complex-iterations-select-positive-coordinate"],/230/,["标出在 f(z) 处相交的向量","Mark the two vectors meeting at f(z)","f(z)에서 만나는 두 벡터"]],
  [13,["circle-powers-locate-the-radical-axis","circle-powers-use-the-common-angle","circle-powers-find-the-angle-ratios","circle-powers-sine-rule-find-ag","circle-powers-equal-products","circle-powers-add-three-segments"],/32/,["找出公共弦与直线 AB 的交点","Locate where the common chord meets AB","공통현과 직선 AB의 교점"]],
  [14,["odd-factor-find-exact-order","odd-factor-enumerate-prime-candidates","odd-factor-exclude-seventeen","odd-factor-verify-ninety-seven"],/97/,["用余数 −1 确定乘法阶","Use the remainder −1 to find the order","나머지 −1에서 위수 결정"]],
  [15,["inner-circle-chord-mark-tangencies","inner-circle-chord-find-equal-powers","inner-circle-chord-difference-of-squares","inner-circle-chord-prove-midpoint","inner-circle-chord-compute-squared-length"],/65/,["确定两个内圆各自的切点","Find where the inner circles touch","두 작은 원의 접점 확인"]]
 ];
 await checkAimeBoards(2019,'I',cases);
});

for(const [program,year,form,number,firstMark,lastMark] of [
 ['amc10',2026,'A',1,'record-time-one-lp-three-eps','record-time-subtract-existing-eps'],
 ['amc10',2026,'B',1,'power-fraction-factor-the-common-power','power-fraction-cancel-and-evaluate'],
 ['amc12',2026,'A',7,'conjugate-powers-square-twice','conjugate-powers-sum'],
 ['amc12',2026,'B',5,'chain-logs-expose-common-bases','chain-logs-ratio-thirty'],
 ['amc10',2025,'A',1,'cyclists-distance-lines','cyclists-equal-after-two-hours'],
 ['amc10',2025,'B',1,'coffee-mug-twenty-gram-portions','coffee-mug-largest-count'],
 ['amc12',2025,'A',7,'log-model-expand-one-product','log-model-constant-and-sum'],
 ['amc12',2025,'B',3,'imaginary-pairs-multiply-in-twos','imaginary-pairs-difference-of-squares'],
 ['amc10',2024,'A',1,'paired-cubes-express-four-factors','paired-cubes-cancel-common-cube'],
 ['amc10',2024,'B',1,'line-count-blocks-and-one-person','line-count-add-one-once'],
 ['amc12',2024,'A',1,'paired-cubes-express-four-factors','paired-cubes-cancel-common-cube'],
 ['amc12',2024,'B',8,'log-split-reciprocal','log-join-bases'],
 ['amc10',2023,'A',1,'riders-closing-speed','riders-meeting-point'],
 ['amc10',2023,'B',1,'juice-divide-four','juice-one-sixth'],
 ['amc12',2023,'A',6,'log-midpoint-chord','log-midpoint-product'],
 ['amc12',2023,'B',7,'radicand-change-variable','radicand-sign-chart'],
 ['amc10',2022,'A',1,'nested-fraction-start','nested-fraction-finish'],
 ['amc10',2022,'B',1,'operation-left-expression','operation-right-expression'],
 ['amc12',2022,'A',8,'cube-roots-multiply-exponents','cube-roots-geometric-sum'],
 ['amc12',2022,'B',12,'four-dice-no-high-roll','four-dice-only-one-qualifies'],
 ['amc10',2021,'C',1,'square-difference-and-denominator','square-divide-before-squaring'],
 ['amc10',2021,'D',1,'places-add-digit-columns','places-weight-sums'],
 ['amc12',2021,'C',8,'lcm-current-maximum-powers','lcm-new-prime-power'],
 ['amc12',2021,'D',12,'divisor-quotient-pairing','divisor-two-new-terms'],
 ['amc10',2021,'A',1,'squares-evaluate-each-group','squares-subtract-middle-group'],
 ['amc10',2021,'B',1,'number-line-boundary-at-three-pi','number-line-integer-count'],
 ['amc12',2021,'A',6,'cards-red-count-stays-fixed','cards-probabilities-same-red-count'],
 ['amc12',2021,'B',9,'logs-reciprocals-change-base','logs-match-terms'],
 ['amc10',2020,'A',1,'fraction-equation-common-denominator','fraction-equation-add-both-sides'],
 ['amc10',2020,'B',6,'palindrome-next-three-digit-prefix','palindrome-change-per-hour'],
 ['amc12',2020,'A',1,'percent-of-remainder-after-first-share','percent-of-remainder-two-thirds'],
 ['amc12',2020,'B',1,'odd-sums-build-square-numbers','odd-sums-add-square-roots'],
 ['amc10',2019,'A',1,'powers-first-outside-equals-one','powers-second-and-total'],
 ['amc10',2019,'B',1,'water-equal-filled-volumes','water-capacity-ratio'],
 ['amc12',2019,'A',1,'circle-area-increase-from-radius','circle-area-percent-relative-to-original'],
 ['amc12',2019,'B',8,'alternating-terms-equal-at-reflection','alternating-terms-opposite-parity']
]){
test(year+' AMC '+program.slice(3)+' '+form+' has a checked diagram for every worked step and shares it across both reviews',async()=>{
 const paper={program,year,form};
 const pack=require('../competition/paper-solutions/'+program+'-'+year+'-'+form.toLowerCase()+'.json');
 const locales=['ko','en','zh-Hans'];
 const start='[data-mark="'+firstMark+'"]';
 const page=await open('&locale=ko&form='+form+'#'+program+'-'+year+form+'-q'+number,25,paper.program,true,paper.year);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const modal=page.locator('#paper-tutor'),paperArt=modal.locator('.tutor-motion svg');
  await modal.locator('[data-action=next]').click();
  await paperArt.locator(start).waitFor({state:'attached'});
  const desk=new URL('/prototypes/study-desk.html',base);
  desk.search=new URLSearchParams({...paper,number:String(number),locale:'ko',board:'review',explain:'1'});
  const checks=await browser.newPage({viewport:{width:844,height:390},reducedMotion:'reduce'});
  try{
   await checks.goto(desk.href);
   const study=checks.locator('#study-board-window'),studyArt=study.locator('.sb-visual svg');
   await studyArt.locator(start).waitFor({state:'attached'});
   const coverage=await checks.evaluate(({paper,items,locales})=>items.flatMap(item=>locales.map((locale,i)=>{
     const steps=item.versions[locale].steps.length;
     const board=window.GFIELDAuthoredStepBoard.specificFor(paper,item.number,steps,i);
     return board.scene?null:{number:item.number,locale,steps};
   })).filter(Boolean),{paper,items:pack.items,locales});
   assert.deepEqual(coverage,[]);
   for(const locale of locales){
    await modal.locator('[data-tutor-lang="'+locale+'"]').click();
    await study.locator('[data-locale="'+locale+'"]').click();
    assert.equal(await paperArt.locator(start).count(),1);
    assert.equal(await studyArt.locator(start).count(),1);
    assert.equal(await studyArt.evaluate(svg=>{
     const drawing=svg.getBoundingClientRect(), pane=svg.closest('.sb-problem').getBoundingClientRect();
     return drawing.top>=pane.top-1 && drawing.bottom<=pane.bottom+1;
    }),true,locale+' drawing fits the landscape pane');
   }
   const steps=pack.items.find(item=>item.number===number).versions.ko.steps.length;
   for(let step=1;step<steps;step++){
    await modal.locator('[data-action=next]').click();
    await study.locator('[data-sb=workedNext]').click();
   }
   const last='[data-mark="'+lastMark+'"]';
   await paperArt.locator(last).waitFor({state:'attached'});
   await studyArt.locator(last).waitFor({state:'attached'});
   await study.locator('.sb-figure [data-sb=twin]').click();
   await study.locator('.sb-twin-prompt').waitFor();
   await study.locator('[data-sb=original]').click();
   await studyArt.locator(last).waitFor({state:'attached'});
  }finally{await checks.close();}
 }finally{await page.close();}
});
}

test('all AIME solution titles, concepts and steps use their selected script',()=>{
 require('../competition/aime-chinese-solutions.js');
 const catalog=globalThis.GFIELDAIMEChineseSolutions;
 const unexpected={ko:/\p{Script=Han}/u,en:/[\p{Script=Han}\p{Script=Hangul}]/u,'zh-Hans':/\p{Script=Hangul}/u};
 for(const {year,form} of catalog.coverageSummary().papers){
  for(let n=1;n<=15;n++){
   const item=catalog.solutionFor(year,form,n);
   for(const [locale,pattern] of Object.entries(unexpected)){
    const text=[item.domainByLocale[locale],...item.conceptsByLocale[locale],...item.explanation[locale]].join(' ');
    assert.doesNotMatch(text,pattern,year+' '+form+' question '+n+' '+locale);
   }
  }
 }
});

test('AIME II opens the original tri-lingual worked steps and matched practice in its own paper',async()=>{
 const page=await open('&locale=en&form=II#aime-2026II-q1',15,'aime',true,2026);
 try{
  const modal=page.locator('#paper-tutor');
  await modal.waitFor({state:'visible'});
  assert.equal(await modal.locator('#tutor-paper').innerText(),'2026 AIME II');
  assert.equal(await modal.locator('[data-action="pick"]').count(),15);
  await modal.getByRole('button',{name:'Begin',exact:true}).click();
  assert.equal(await modal.locator('.tutor-current-text[aria-current="step"]').count(),1);
  assert.equal(await modal.locator('.tutor-reply li').count(),0);
  assert.equal(await modal.getByRole('button',{name:'Next step',exact:true}).count(),1);
  await modal.getByRole('button',{name:'Similar problem',exact:true}).click();
  const model=await modal.locator('.tutor-prompt').innerText();
  assert.match(model,/[a-z]/i);
 }finally{await page.close();}
});

test('an active AIME timer suppresses a bookmarked question helper after reload', async()=>{
 const page=await open('&locale=en&form=I',15,'aime',true,2026);
 try{
  await page.locator('#book-open').click();
  await page.locator('#original-exam-start').click();
  await page.goto(page.url()+'#aime-2026I-q1');
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.locator('#paper-tutor').isVisible(),false);
  assert.equal(await page.locator('#paper-tutor-open').isVisible(),false);
  assert.equal(await page.locator('#tutor-board').innerText(),'');
 }finally{await page.close();}
});

test('AIME II opens and prints GFIELD’s three language solution sheets with integer answers',async()=>{
 const page=await open('&locale=zh-Hans&form=II&view=solutions',15,'aime',true,2023);
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(14).waitFor();
  assert.equal(await page.locator('.edited-sheet').first().getAttribute('lang'),'zh-Hans');
  assert.match(await articles.first().locator('.edited-solution-title').textContent(),/[\u3400-\u9fff]/);
  for(const locale of ['en','zh-Hans','ko']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.equal(await articles.count(),15);
   assert.equal(await articles.first().locator('.edited-solution-steps li').count(),3);
   assert.match(await articles.first().locator('.edited-solution-answer').innerText(),/220$/);
   assert.equal(await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  }
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(14).waitFor({state:'attached'});
  assert.deepEqual(await frame.locator('.edited-scoring td').allTextContents().then(values=>values.slice(0,3)),['1','0','0']);
  assert.match(await frame.locator('.edited-sheet h2').first().innerText(),/2023 AIME II/);
  assert.equal(await frame.locator('.edited-animation-link').count(),0);
 }finally{await page.close();}
});

test('2023 printed solutions stay on paper; the on-screen link opens that very question in the chosen animation language',async()=>{
 const page=await open('&view=solutions&locale=ko',25,'amc8',true,2023);
 try{
  for(const lang of ['ko','en','zh-Hans']){
    await page.locator('[data-solution-language="'+lang+'"]').click();
    await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,lang);
    const links=await page.locator('.edited-own-solution .edited-animation-link').evaluateAll(items=>items.map(a=>a.href));
    assert.equal(links.length,25);links.forEach((href,i)=>{const u=new URL(href);assert.equal(u.searchParams.get('number'),String(i+1));assert.equal(u.searchParams.get('locale'),lang);assert.equal(u.searchParams.get('year'),'2023');});
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  await page.waitForFunction(()=>document.querySelector('.edited-paper-print-frame')?.contentDocument?.querySelectorAll('.edited-own-solution').length===25);
  assert.equal(await page.frameLocator('.edited-paper-print-frame').locator('.edited-animation-link').count(),0);
  await page.locator('.edited-own-solution[data-question="7"] .edited-animation-link').click();
  await page.locator('#study-board-window .sb-motion svg').waitFor();
  await page.locator('#study-board-window [aria-current="step"]').waitFor();
  assert.equal(await page.locator('#study-board-window').getAttribute('lang'),'zh-Hans');
 }finally{await page.close();}
});

test('AMC 10 A uses its specific worked solutions in the tutor and links to the same form in the study desk',async()=>{
 const page=await open('&form=A&view=solutions&locale=ko',25,'amc10',true,2022);
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  assert.equal(await articles.count(),25);
  await page.locator('#paper-tutor-open').click();
  const tutor=page.locator('#paper-tutor');
  await tutor.locator('[data-action="next"]').click();
  assert.match(await tutor.locator('.tutor-current-text[aria-current="step"]').innerText(),/가장 안쪽 분모/);
  await tutor.locator('#tutor-close').click();
  await page.locator('[data-solution-language="zh-Hans"]').click();
  const chosen=articles.filter({has:page.getByRole('heading',{name:'用距离的平方差求两底之比'})});
  await chosen.locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  assert.equal(new URL(page.url()).searchParams.get('form'),'A');
  await dialog.getByText(/把等腰梯形的对称轴设为y轴/).waitFor();
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="bottom-distances"]').waitFor();
  assert.equal(await dialog.locator('[data-mark="top-distances"]').count(),0);
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="top-distances"]').waitFor();
  assert.equal(await dialog.getAttribute('lang'),'zh-Hans');
 }finally{await page.close();}
});

test('2024 AMC 12 A opens the administered question numbers in all three languages',async()=>{
 const page=await open('&form=A&view=solutions&locale=ko',25,'amc12',true,2024);
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc12-2024-a.json');
  for(const locale of ['en','zh-Hans','ko']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-own-solution').count(),25);
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(pages=>pages.every(sheet=>sheet.scrollHeight<=sheet.clientHeight+2)),true);
  await articles.nth(21).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc12','2024','A','22']);
  await dialog.locator('[data-mark="upper-loop"]').waitFor();
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="full-height-crossings"] line').waitFor({state:'attached'});
  assert.equal(await dialog.locator('[data-mark="sample-choice-paths"]').count(),0);
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="sample-choice-paths"]').waitFor();
  assert.match(await dialog.locator('[aria-current="step"]').innerText(),/146/);
 }finally{await page.close();}
});

test('2024 AMC 10 A routes shared geometry to the AMC 10 question number and switches to its own cube explanation',async()=>{
 const page=await open('&form=A&view=solutions&locale=ko',25,'amc10',true,2024);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc10-2024-a.json');
  for(const locale of ['ko','en','zh-Hans']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
  }
  await articles.nth(24).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc10','2024','A','25']);
  await dialog.locator('[data-mark="upper-loop"]').waitFor();
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="full-height-crossings"] line').waitFor({state:'attached'});
  await dialog.locator('.sb-number').filter({hasText:/^24$/}).click();
  await dialog.locator('[data-sb="openAnimation"]').click();
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="one-face-path"]').waitFor();
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="three-axis-path"]').waitFor();
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="cube-probability"]').waitFor();
  assert.equal(await dialog.getAttribute('lang'),'zh-Hans');
  assert.match(await dialog.locator('[aria-current="step"]').innerText(),/1296/);
 }finally{await page.close();}
});

test('2024 AMC 10 B opens its pipe radii solution and preserves the B form in the study desk',async()=>{
 const page=await open('&form=B&view=solutions&locale=ko',25,'amc10',true,2024);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc10-2024-b.json');
  for(const locale of ['en','zh-Hans','ko']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  await articles.nth(20).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc10','2024','B','21']);
  await dialog.locator('[data-mark="centre-triangle"]').waitFor();
  assert.match(await dialog.locator('[aria-current="step"]').innerText(),/피타고라스/);
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="distance-of-one"]').waitFor();
  assert.equal(await dialog.locator('[data-mark="two-radii"]').count(),0);
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="two-radii"]').waitFor();
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="radii-sum"]').waitFor();
  assert.match(await dialog.locator('[aria-current="step"]').innerText(),/10/);
 }finally{await page.close();}
});

test('2024 AMC 12 B displays the 25 own solutions and advances its rotation diagram in every language',async()=>{
 const page=await open('&form=B&view=solutions&locale=ko',25,'amc12',true,2024);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc12-2024-b.json');
  for(const locale of ['en','zh-Hans','ko']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
   const fits=await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2));
   assert.equal(fits,true,locale);
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  await articles.nth(18).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc12','2024','B','19']);
  await dialog.locator('[data-mark="hexagon-radius"]').waitFor();
  assert.equal(await dialog.locator('[data-mark="six-wedges"]').count(),0);
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="six-wedges"]').waitFor();
  await dialog.locator('button[data-locale="zh-Hans"]').click();
  assert.equal(await dialog.getAttribute('lang'),'zh-Hans');
  assert.match(await dialog.locator('[aria-current=step]').innerText(),/圆心角/);
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="hexagon-area"]').waitFor();
  await dialog.locator('[data-sb="workedNext"]').click();
  await dialog.locator('[data-mark="hexagon-tangent"]').waitFor();
  assert.equal(await dialog.locator('.sb-answer-key').count(),0);
  await dialog.locator('[data-sb="workedBack"]').click();
  assert.equal(await dialog.locator('[data-mark="hexagon-tangent"]').count(),0);
  await dialog.locator('[data-mark="hexagon-area"]').waitFor();
 }finally{await page.close();}
});

test('2022 AMC 12 A keeps its 25 solutions printable and synchronizes the final tangent problem',async()=>{
 const page=await open('&form=A&view=solutions&locale=ko',25,'amc12',true,2022);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc12-2022-a.json');
  for(const locale of ['en','zh-Hans','ko']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
   assert.equal(await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true,locale);
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  await articles.nth(24).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc12','2022','A','25']);
  for(const mark of ['tangent-distance','large-intercepts','small-intercepts','count-factor-pairs','minimum-radius']){
   await dialog.locator('[data-mark="'+mark+'"]').waitFor();
   await dialog.locator('[data-sb="workedNext"]').click();
  }
  await dialog.locator('button[data-locale="zh-Hans"]').click();
  assert.equal(await dialog.getAttribute('lang'),'zh-Hans');
  await dialog.locator('[data-mark="length-ratio"]').waitFor();
  assert.match(await dialog.locator('[aria-current=step]').innerText(),/85/);
  assert.equal(await dialog.locator('.sb-answer-key').count(),0);
 }finally{await page.close();}
});

test('2023 AMC 10 A stays on the correct paper and keeps its hexagon explanation separate from the AMC 8 cues',async()=>{
 const page=await open('&form=A&view=solutions&locale=ko',25,'amc10',true,2023);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc10-2023-a.json');
  for(const locale of ['en','zh-Hans','ko']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
   assert.equal(await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true,locale);
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  await articles.nth(23).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc10','2023','A','24']);
  for(const mark of ['frame-offset','shared-edge-extension','second-intersection','frame-length']){
   await dialog.locator('[data-mark="'+mark+'"]').waitFor();
   assert.equal(await dialog.locator('.sb-motion-cue').textContent(),'');
   await dialog.locator('[data-sb="workedNext"]').click();
  }
  await dialog.locator('button[data-locale="zh-Hans"]').click();
  assert.equal(await dialog.getAttribute('lang'),'zh-Hans');
  await dialog.locator('[data-mark="unoccupied-area"]').waitFor();
  assert.match(await dialog.locator('[aria-current=step]').innerText(),/六边形/);
  assert.equal(await dialog.locator('.sb-answer-key').count(),0);
 }finally{await page.close();}
});

test('2023 AMC 12 A prints the intended solutions and shows its own complex maximum diagram',async()=>{
 const page=await open('&form=A&view=solutions&locale=ko',25,'amc12',true,2023);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc12-2023-a.json');
  for(const locale of ['en','zh-Hans','ko']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
   assert.equal(await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true,locale);
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  await articles.nth(15).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc12','2023','A','16']);
  for(const mark of ['complex-translation','fixed-imaginary-part','imaginary-upper-tangent']){
   await dialog.locator('[data-mark="'+mark+'"]').waitFor();
   assert.equal(await dialog.locator('.sb-motion-cue').textContent(),'');
   await dialog.locator('[data-sb="workedNext"]').click();
  }
  await dialog.locator('button[data-locale="zh-Hans"]').click();
  await dialog.locator('[data-mark="imaginary-maximum-reached"]').waitFor();
  assert.match(await dialog.locator('[aria-current=step]').innerText(),/最大值/);
  assert.equal(await dialog.locator('.sb-answer-key').count(),0);
  await dialog.locator('[data-sb="workedBack"]').click();
  await dialog.locator('[data-mark="imaginary-upper-tangent"]').waitFor();
  assert.equal(await dialog.locator('[data-mark="imaginary-maximum-reached"]').count(),0);
 }finally{await page.close();}
});

test('2023 AMC 10 B opens its own pentagon board and prints all three localized solution books',async()=>{
 const page=await open('&form=B&view=solutions&locale=ko',25,'amc10',true,2023);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc10-2023-b.json');
  for(const locale of ['en','ko','zh-Hans']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
   assert.equal(await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true,locale);
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  await articles.nth(24).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc10','2023','B','25']);
  for(const mark of ['single-fold','fold-crease-pentagon','pentagon-diagonals','folded-area-ratio']){
   await dialog.locator('[data-mark="'+mark+'"]').waitFor();
   assert.equal(await dialog.locator('.sb-motion-cue').textContent(),'');
   await dialog.locator('[data-sb="workedNext"]').click();
  }
  await dialog.locator('button[data-locale="zh-Hans"]').click();
  await dialog.locator('[data-mark="folded-pentagon-area"]').waitFor();
  assert.match(await dialog.locator('[aria-current=step]').innerText(),/新面积/);
  assert.equal(await dialog.locator('.sb-answer-key').count(),0);
  await dialog.locator('[data-sb="workedBack"]').click();
  await dialog.locator('[data-mark="folded-area-ratio"]').waitFor();
  assert.equal(await dialog.locator('[data-mark="folded-pentagon-area"]').count(),0);
 }finally{await page.close();}
});

test('2023 AMC 12 B prints in three languages and shows the tangent, then the arc on the cone net',async()=>{
 const page=await open('&form=B&view=solutions&locale=ko',25,'amc12',true,2023);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc12-2023-b.json');
  for(const locale of ['en','ko','zh-Hans']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
   assert.equal(await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true,locale);
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  await articles.nth(20).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc12','2023','B','21']);
  for(const mark of ['frustum-cross-section','frustum-net','frustum-inner-tangent','frustum-inner-arc']){
   await dialog.locator('[data-mark="'+mark+'"]').waitFor();
   assert.equal(await dialog.locator('.sb-motion-cue').textContent(),'');
   await dialog.locator('[data-sb="workedNext"]').click();
  }
  await dialog.locator('button[data-locale="ko"]').click();
  await dialog.locator('[data-mark="frustum-shortest-path"]').waitFor();
  assert.match(await dialog.locator('[aria-current=step]').innerText(),/최단 거리/);
  assert.equal(await dialog.locator('.sb-answer-key').count(),0);
  await dialog.locator('[data-sb="workedBack"]').click();
  await dialog.locator('[data-mark="frustum-inner-arc"]').waitFor();
  assert.equal(await dialog.locator('[data-mark="frustum-shortest-path"]').count(),0);
 }finally{await page.close();}
});

test('2022 AMC 10 B prints the correct solutions and shows the removed triangle before the common area',async()=>{
 const page=await open('&form=B&view=solutions&locale=ko',25,'amc10',true,2022);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc10-2022-b.json');
  for(const locale of ['en','zh-Hans','ko']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
   assert.equal(await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true,locale);
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  await articles.nth(15).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc10','2022','B','16']);
  for(const mark of ['tilted-square-legs','tilted-square-vertices','excluded-triangle']){
   await dialog.locator('[data-mark="'+mark+'"]').waitFor();
   await dialog.locator('[data-sb="workedNext"]').click();
  }
  await dialog.locator('button[data-locale="zh-Hans"]').click();
  await dialog.locator('[data-mark="tilted-square-overlap"]').waitFor();
  assert.match(await dialog.locator('[aria-current=step]').innerText(),/重叠面积/);
  assert.equal(await dialog.locator('.sb-answer-key').count(),0);
  await dialog.locator('[data-sb="workedBack"]').click();
  await dialog.locator('[data-mark="excluded-triangle"]').waitFor();
  assert.equal(await dialog.locator('[data-mark="tilted-square-overlap"]').count(),0);
 }finally{await page.close();}
});

test('2022 AMC 12 B prints localized solutions and draws the four removed corners in order',async()=>{
 const page=await open('&form=B&view=solutions&locale=ko',25,'amc12',true,2022);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const articles=page.locator('.edited-own-solution');
  await articles.nth(24).waitFor();
  const pack=require('../competition/paper-solutions/amc12-2022-b.json');
  for(const locale of ['en','zh-Hans','ko']){
   await page.locator('[data-solution-language="'+locale+'"]').click();
   await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
   assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
   assert.equal(await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true,locale);
  }
  await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
  await page.locator('#edited-print').click();
  const frame=page.frameLocator('.edited-paper-print-frame');
  await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
  assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
  await articles.nth(24).locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  const params=new URL(page.url()).searchParams;
  assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),['amc12','2022','B','25']);
  for(const mark of ['outer-hexagon-height','hexagon-notch-intersection','four-corner-cutouts']){
   await dialog.locator('[data-mark="'+mark+'"]').waitFor();
   await dialog.locator('[data-sb="workedNext"]').click();
  }
  await dialog.locator('button[data-locale="zh-Hans"]').click();
  await dialog.locator('[data-mark="concave-polygon-area"]').waitFor();
  assert.match(await dialog.locator('[aria-current=step]').innerText(),/面积为/);
  assert.equal(await dialog.locator('.sb-answer-key').count(),0);
  await dialog.locator('[data-sb="workedBack"]').click();
  await dialog.locator('[data-mark="four-corner-cutouts"]').waitFor();
  assert.equal(await dialog.locator('[data-mark="concave-polygon-area"]').count(),0);
 }finally{await page.close();}
});

test('2019 AMC 12 B question 16 draws the two predecessors of the same lily pad in each review', async () => {
 const paper = await open('&locale=ko&form=B#amc12-2019B-q16', 25, 'amc12', true, 2019);
 const desk = await browser.newPage({ viewport: { width: 844, height: 390 }, reducedMotion: 'reduce' });
 try {
  await paper.emulateMedia({ reducedMotion: 'reduce' });
  await desk.goto(base+'/prototypes/study-desk.html?program=amc12&year=2019&form=B&number=16&locale=ko&board=review&explain=1');
  const tutor = paper.locator('#paper-tutor'), study = desk.locator('#study-board-window');
  await tutor.locator('.tutor-art-empty').waitFor();
  assert.match(await tutor.locator('[data-action=next]').innerText(), /시작하기/);
  assert.equal(await tutor.locator('.tutor-note').count(), 0);
  await tutor.locator('[data-action=next]').click();
  const reviews = [
   { dialog: tutor, next: '[data-action=next]', back: '[data-action=prev]', languages: 'data-tutor-lang', step: '.tutor-current-text[aria-current=step]' },
   { dialog: study, next: '[data-sb=workedNext]', back: '[data-sb=workedBack]', languages: 'data-locale', step: '.sb-diagram-steps [aria-current=step]' }
  ];
  const jumps = async (board, marker) => board.locator(`[data-mark="${marker}"] [data-jump-from]`).evaluateAll(
   routes => routes.map(route => [route.dataset.jumpFrom, route.dataset.jumpTo]));
  for (const { dialog, next, back, languages, step } of reviews) {
   await dialog.locator('[data-mark=lily-pad-predator-states]').waitFor({ state: 'attached' });
   assert.deepEqual(await jumps(dialog, 'lily-pad-two-incoming-jumps'), []);
   await dialog.locator(next).click();
   for (const [locale, explanation, label] of [
    ['ko', /독립적으로/, /0번에서 두 칸, 1번에서 한 칸/],
    ['en', /Each jump is independent/, /Two pads from 0, or one pad from 1/],
    ['zh-Hans', /与之前的跳跃独立/, /从第 0 片跳两片，或从第 1 片跳一片/]
   ]) {
    await dialog.locator(`[${languages}="${locale}"]`).click();
    assert.match(await dialog.locator(step).innerText(), explanation);
    const incoming = dialog.locator('[data-mark=lily-pad-two-incoming-jumps]');
    assert.match(await incoming.textContent(), label);
    assert.match(await incoming.textContent(), /p₂ =/);
    assert.deepEqual(await jumps(dialog, 'lily-pad-two-incoming-jumps'), [['0','2'], ['1','2']]);
   }
   await dialog.locator(next).click();
   assert.deepEqual(await jumps(dialog, 'lily-pad-target-probability'), [['8','10'], ['9','10']]);
   await dialog.locator(back).click();
   assert.deepEqual(await jumps(dialog, 'lily-pad-target-probability'), []);
  }
  await tutor.locator('[data-tutor-lang=ko]').click();
  await paper.evaluate(() => {
   window.GFIELDProcessPlayer.mount = () => { throw new Error('Simulated drawing failure'); };
  });
  await tutor.locator('[data-action=next]').click();
  assert.match(await tutor.locator('.tutor-current-text').innerText(), /p₁₀/);
  assert.match(await tutor.locator('.tutor-note').innerText(), /단계의 그림을 불러오지 못했어요/);
 } finally {
  await desk.close();
  await paper.close();
 }
});

for(const [year,form,label,papers] of [
 [2019,'A','A',[
  ['amc10',16,['circles-centre-rhombus','circles-height-interval','circles-shaded-area']],
  ['amc12',25,['orthic-altitudes','orthic-deviation-rule','orthic-fourteenth-acute','orthic-fifteenth-obtuse']]
 ]],
 [2019,'B','B',[
  ['amc10',20,['semicircle-upper-half','semicircle-middle-strip','semicircle-chord-sector','semicircle-area-coefficients']],
  ['amc12',10,['road-route-degree-parity','road-route-eight-endpoints','road-route-four-omissions','road-route-two-loop-directions']]
 ]],
 [2026,'A','A',[
  ['amc10',21,['triples-corner-constraint','triples-total-count','triples-all-o','triples-four-winning-partitions']],
  ['amc12',24,['trapezoid-two-tangent-circles','trapezoid-vertex-tangents','trapezoid-equal-common-tangents','trapezoid-equations','trapezoid-centre-distance']]
 ]],
 [2026,'B','B',[
  ['amc10',25,['fan-twelve-rotations','fan-intersection-h','fan-sector-boundary','fan-subtract-notch','fan-total-area']],
  ['amc12',18,['ribbon-unroll-equal-strips','ribbon-unrolled-right-triangle','ribbon-height']]
 ]],
 [2025,'B','B',[
  ['amc10',25,['billiard-initial-direction','billiard-unfolded-grid','billiard-first-corner','billiard-folded-final-vertex']],
  ['amc12',24,['sine-log-solution-range','sine-log-ten-negative-waves','sine-log-positive-waves','sine-log-chord-on-increase','sine-log-chord-outruns-log','sine-log-total-intersections']]
 ]],
 [2025,'A','A',[
  ['amc10',6,['trisector-twenty-degree-rays','trisector-forty-degree-rays','trisector-smallest-hexagon-angle']],
  ['amc12',25,['domain-closed-zeros','domain-open-poles','domain-cancelled-formula','domain-repeated-pole-five-functions','domain-extra-hole-three-positions','domain-eight-functions']]
 ]],
 [2020,'A','A',[
  ['amc10',13,['frog-square-diagonals','frog-four-first-moves','frog-weighted-probability']],
  ['amc12',24,['rotation-point-prime','rotation-right-triangle','rotation-two-possible-angles','rotation-side-length']]
 ]],
 [2020,'B','B',[
  ['amc10',21,['equal-regions-square-side','square-extend-diagonal','square-two-isosceles-areas','square-fi-squared']],
  ['amc12',25,['sine-height-profile','sine-left-triangle','sine-right-triangle','sine-probability-maximum']]
 ]],
 [2021,'A','A',[
  ['amc10',12,['equal-cone-volumes','same-cone-volume-scale','cone-rise-ratio']],
  ['amc12',24,['common-chord-central-angle','common-chord-midpoint-centres','common-chord-perpendicular-height','common-chord-area']]
 ]],
 [2021,'B','B',[
  ['amc10',23,['coin-centre-allowed-square','coin-expanded-corners','coin-expanded-diamond','coin-region-probability']],
  ['amc12',24,['projections-to-diagonals','diagonal-area-sine','diagonal-square-equation','diagonal-longer-square']]
 ]],
 [2021,'C','A',[
  ['amc10',25,['quadratic-two-preimage-levels','quadratic-vertex-bound','quadratic-extremal-roots','quadratic-p-one']],
  ['amc12',21,['trapezoid-diagonal-axis','trapezoid-parallel-slopes','trapezoid-leg-equality','trapezoid-area-heights']]
 ]],
 [2021,'D','B',[
  ['amc10',25,['outer-square-projections','outer-square-equal-width-height','unknown-rectangle-components','two-inscribed-rectangles','inscribed-rectangles-area-total']],
  ['amc12',24,['angle-bisector-equal-products','second-circle-power','triangle-cosine','circle-chord-distance']]
 ]]
]){
 const spring=form==='A'||form==='B';
 const season=year===2021?(spring?'spring ':'fall '):'';
 test(year+' '+season+label+' prints both localized papers and advances each paper’s own board',async()=>{
  for(const [program,question,marks] of papers){
   const page=await open('&form='+form+'&view=solutions&locale=ko',25,program,true,year);
   await page.emulateMedia({reducedMotion:'reduce'});
   try{
    const articles=page.locator('.edited-own-solution');
    await articles.nth(24).waitFor();
    const pack=require('../competition/paper-solutions/'+program+'-'+year+'-'+form.toLowerCase()+'.json');
    const titleLocale=locale=>({en:spring?'Spring':'Fall','zh-Hans':spring?'春季':'秋季',ko:spring?'봄':'가을'})[locale];
    const paperTitle=locale=>new RegExp(season?titleLocale(locale):year+' AMC '+program.slice(3)+' '+form);
    const dialogTitle=locale=>new RegExp(season?label+' · '+titleLocale(locale):'AMC '+program.slice(3)+' '+form);
    for(const locale of ['en','zh-Hans','ko']){
     await page.locator('[data-solution-language="'+locale+'"]').click();
     await page.waitForFunction(lang=>document.querySelector('.edited-sheet')?.lang===lang&&!document.querySelector('#edited-print').disabled,locale);
     assert.deepEqual(await page.locator('.edited-solution-title').allTextContents(),pack.items.map(item=>item.versions[locale].title));
     if(year<=2020){
      const working=await page.locator('.edited-solution-steps').allTextContents();
      assert.equal(working.length,25);
      assert.ok(working.every(text=>!text.includes('/')),locale);
     }
     assert.match(await page.locator('.edited-sheet-header h2').first().textContent(),paperTitle(locale));
     assert.match(await page.locator('.edited-sheet-footer').last().textContent(),paperTitle(locale));
     assert.equal(await page.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true,locale);
    }
    await page.evaluate(()=>{window.print=()=>{};window.focus=()=>{};});
    await page.locator('#edited-print').click();
    const frame=page.frameLocator('.edited-paper-print-frame');
    await frame.locator('.edited-own-solution').nth(24).waitFor({state:'attached'});
    assert.match(await frame.locator('.edited-sheet-header h2').first().textContent(),paperTitle('ko'));
    assert.equal(await frame.locator('.edited-sheet-items').evaluateAll(sheets=>sheets.every(n=>n.scrollHeight<=n.clientHeight+2)),true);
    await articles.nth(question-1).locator('.edited-animation-link').click();
    const dialog=page.locator('#study-board-window');
    const params=new URL(page.url()).searchParams;
    assert.deepEqual(['program','year','form','number'].map(key=>params.get(key)),[program,String(year),form,String(question)]);
    await dialog.locator('[data-mark="'+marks[0]+'"]').waitFor();
    assert.match(await dialog.innerText(),dialogTitle('ko'));
    const steps=dialog.locator('.sb-diagram-steps li');
    const manuscript=pack.items[question-1].versions;
    const count=manuscript.ko.steps.length;
    for(let stage=0;stage<count-1;stage++){
     await dialog.locator('[data-mark="'+marks[stage]+'"]').waitFor();
     await dialog.locator('[data-sb="workedNext"]').click();
     assert.equal(await steps.count(),stage+2);
    }
    await dialog.locator('button[data-locale="zh-Hans"]').click();
    await dialog.locator('[data-mark="'+marks.at(-1)+'"]').waitFor();
    assert.match(await dialog.innerText(),dialogTitle('zh-Hans'));
    await dialog.locator('.sb-work-details h3').getByText(manuscript['zh-Hans'].title,{exact:true}).waitFor();
    assert.equal(await dialog.locator('.sb-key, .sb-answer-key').count(),0);
    await dialog.locator('[data-sb="workedBack"]').click();
    assert.equal(await steps.count(),count-1);
    await dialog.locator('[data-mark="'+marks.at(-2)+'"]').waitFor();
    assert.equal(await dialog.locator('[data-mark="'+marks.at(-1)+'"]').count(),0);
   }finally{await page.close();}
  }
 });
}

test('2021 fall A authored solution opens in the helper and keeps the matched similar problem',async()=>{
 const page=await open('&form=C&locale=ko#amc12-2021C-q1',25,'amc12',true,2021);
 try{
  const modal=page.locator('#paper-tutor');
  await modal.waitFor({state:'visible'});
  assert.match(await modal.locator('#tutor-paper').innerText(),/2021.*가을/);
  assert.equal(await modal.locator('[data-action="pick"][data-number="1"]').getAttribute('aria-current'),'true');
  await modal.locator('[data-action="source"]').click();
  await modal.locator('#tutor-source-body canvas[role="img"]').first().waitFor();
  await modal.locator('[data-action="source"]').click();
  await modal.locator('[data-action="next"]').click();
  assert.equal(await modal.locator('.tutor-reply li').count(),0);
  assert.equal(await modal.locator('.tutor-current-text[aria-current="step"]').count(),1);
  // The short explanation may lead; the full authored step is then one disclosure away.
  const full=modal.locator('details[data-fold="full"]');
  if(await full.count()){await fold(modal,'full');assert.match(await full.innerText(),/2112.*2021.*91/);}
  else assert.match(await modal.locator('.tutor-current-text').innerText(),/2112.*2021.*91/);
  await modal.locator('[data-tutor-lang="zh-Hans"]').click();
  await modal.getByRole('button',{name:'同类题',exact:true}).click();
  assert.match(await modal.locator('.tutor-prompt').innerText(),/[\u3400-\u9fff]/);
 }finally{await page.close();}
});

test('2025 AMC 12 A offers the mathematical result for the voided item in print, the helper, and the study board',async()=>{
 const page=await open('&form=A&view=solutions&locale=ko',25,'amc12',true,2025);
 await page.emulateMedia({reducedMotion:'reduce'});
 try{
  const reviewUrl=page.url();
  const article=page.locator('.edited-own-solution[data-question="25"]');
  await article.waitFor();
  const labels=[['en','Mathematical result: 8','Show result','Mathematical result 8'],
    ['zh-Hans','推导结果: 8','查看推导结果','推导结果 8'],['ko','풀이 결과: 8','풀이 결과 보기','풀이 결과 8']];
  for(const [language,label] of labels){
   await page.locator('[data-solution-language="'+language+'"]').click();
   await page.waitForFunction(locale=>document.querySelector('.edited-sheet')?.lang===locale,language);
   assert.equal(await article.locator('.edited-solution-answer').textContent(),label);
   assert.match(await article.locator('.edited-score-note').textContent(),/6/);
  }
  await article.locator('.edited-animation-link').click();
  const dialog=page.locator('#study-board-window');
  assert.equal(await dialog.locator('.sb-answer').count(),0);
  assert.match(await dialog.locator('.sb-explain').innerText(),/무효 문항 · 응답에 관계없이 6점/);
  for(let i=1;i<6;i++)await dialog.locator('[data-sb="workedNext"]').click();
  for(const [language,,buttonLabel,resultLabel] of labels){
   await dialog.locator('button[data-locale="'+language+'"]').click();
   await dialog.getByRole('button',{name:buttonLabel,exact:true}).click();
   assert.equal(await dialog.locator('.sb-key').textContent(),resultLabel);
   await dialog.locator('[data-sb="answer"]').click();
  }
  await page.goto(reviewUrl.replace("&view=solutions","")+"#amc12-2025A-q25",{waitUntil:"networkidle"});
  const tutor=page.locator('#paper-tutor');
  await tutor.waitFor({state:'visible'});
  assert.equal(await tutor.locator('[data-action="pick"][aria-current="true"]').getAttribute('data-number'),'25');
  for(let i=0;i<6;i++)await tutor.locator('[data-action="next"]').click();
  await fold(tutor,'answer');
  await tutor.locator('[data-action="showAnswer"]').click();
  await fold(tutor,'answer');
  assert.equal(await tutor.locator('.tutor-key').textContent(),'풀이 결과 8');
 }finally{await page.close();}
});

test('asking how many intersections selects the validated last step of the 2023 problem in each language', async () => {
 const page = await open('&locale=ko#amc8-2023-q7', 25, 'amc8', true, 2023);
 await page.setViewportSize({width: 844, height: 390});
 await page.emulateMedia({reducedMotion: 'reduce'});
 const requests = [];
 try {
  const modal = page.locator('#paper-tutor');
  await modal.locator('.tutor-motion [data-ink="problem-geometry"]').waitFor();
  page.on('request', request => {
   if (request.method() !== 'GET') requests.push(request.url());
  });
  for (const [locale, question, expected] of [
   ['ko', '교점은 몇 개인가요?', /\(15,\s*5\) 한 개/],
   ['en', 'How many intersections are there?', /only intersection.*\(15,\s*5\)/],
   ['zh-Hans', '一共有几个交点？', /唯一的交点.*\(15,\s*5\)/]
  ]) {
   await modal.locator('[data-tutor-lang="' + locale + '"]').click();
   await fold(modal, 'ask');
   await modal.locator('input[name=question]').fill(question);
   await modal.locator('[data-action="send"]').click();
   const step = modal.locator('.tutor-current-text[aria-current="step"]');
   await step.waitFor();
   assert.match(await step.innerText(), expected);
   assert.equal(await modal.locator('.tutor-motion').getAttribute('data-stage'), '3');
  }
  assert.deepEqual(requests, []);
 } finally {
  await page.close();
 }
});

test('edited AIME preserves all questions when the original ends in a separate solutions-link page', async () => {
 const page = await open('&locale=en&form=I', 15, 'aime', false, 2023);
 try {
  const source = '**/images/past-contests/pdf/**';
  await page.unroute(source);
  await page.route(source, route => route.fulfill({
   contentType: 'application/pdf',
   headers: { 'access-control-allow-origin': '*' },
   body: pdfFixture(15, true, 'Solutions: https://live.poshenloh.com/past-contests/aime/2023I/solutions')
  }));
  await page.locator('#edition-edited').click();
  await page.waitForFunction(() => !document.querySelector('#edited-print').disabled &&
    document.querySelectorAll('#edited-paper-pages .edited-question').length === 15);
  assert.deepEqual(await page.locator('#edited-paper-pages .edited-question').evaluateAll(
    items => items.map(item => Number(item.dataset.question))
  ), Array.from({ length: 15 }, (_, index) => index + 1));
  await page.locator('#edited-print').click();
  await page.waitForFunction(() => document.querySelector('.edited-paper-print-frame')?.dataset.kind === 'questions');
 } finally {
  await page.close();
 }
});

test('the offline helper can answer a named solution step and keep its drawing in sync', async () => {
 const page = await open('&locale=ko#amc8-2023-q7', 25, 'amc8', true, 2023);
 await page.setViewportSize({ width: 844, height: 390 });
 await page.emulateMedia({ reducedMotion: 'reduce' });
 const requests = [];
 try {
  const modal = page.locator('#paper-tutor');
  await modal.locator('.tutor-motion [data-ink="problem-geometry"]').waitFor();
  page.on('request', request => {
   if (request.method() !== 'GET' || !request.url().startsWith(base)) requests.push(request.url());
  });
  const stage = modal.locator('.tutor-motion');
  const current = modal.locator('.tutor-current-text[aria-current="step"]');
  async function ask(text) {
   const question = await fold(modal, 'ask');
   await question.locator('input[name="question"]').fill(text);
   await question.locator('[data-action="send"]').click();
  }
  for (const [locale, stepTwo, invalid, previous, next, range] of [
   ['ko', '2단계를 설명해 줘', '단계 99', '이전 단계', '다음 단계', /이 풀이에는 3단계까지 있어요/],
   ['en', 'Explain step ２', 'Explain step 99', 'Previous step', 'Next step', /This solution has 3 steps/],
   ['zh-Hans', '请解释第2步', '步骤99', '上一步', '下一步', /这道题的解答共\s*3\s*步/]
  ]) {
   await modal.locator('[data-tutor-lang="' + locale + '"]').click();
   await ask(stepTwo);
   assert.equal(await stage.getAttribute('data-stage'), '2', stepTwo);
   assert.equal(await current.evaluate(node => document.activeElement === node), true);
   const before = await current.innerText();
   await ask(invalid);
   assert.equal(await stage.getAttribute('data-stage'), '2', invalid);
   assert.equal(await current.innerText(), before);
   assert.match(await modal.locator('.tutor-reply').innerText(), range);
   assert.equal(await modal.locator('[data-action="showAnswer"]').count(), 0);
   await ask(previous);
   assert.equal(await stage.getAttribute('data-stage'), '1', previous);
   await ask(next);
   assert.equal(await stage.getAttribute('data-stage'), '2', next);
  }
  await modal.locator('[data-tutor-lang="en"]').click();
  await ask('Explain step 3');
  assert.equal(await stage.getAttribute('data-stage'), '3');
  await fold(modal, 'answer');
  await modal.locator('[data-action="showAnswer"]').click();
  assert.equal(await modal.locator('.tutor-key').count(), 1);
  await ask('Go to step 1');
  assert.equal(await stage.getAttribute('data-stage'), '1');
  assert.equal(await modal.locator('.tutor-key').count(), 0);
  await ask('Explain step 1.5');
  assert.equal(await stage.getAttribute('data-stage'), '1');
  assert.match(await modal.locator('.tutor-reply').innerText(), /This solution has 3 steps/);
  assert.deepEqual(requests, []);
 } finally {
  await page.close();
 }
});

test('numbered questions open the corresponding authored ink in AMC 10, AMC 12 and AIME', async () => {
 for (const [program, year, form, number, mark] of [
  ['amc10', 2024, 'A', 24, 'one-face-path'],
  ['amc12', 2024, 'A', 22, 'full-height-crossings'],
  ['aime', 2026, 'II', 2, 'square-root']
 ]) {
  const link = '&form=' + form + '#' + program + '-' + year + form + '-q' + number;
  const page = await open(link, program === 'aime' ? 15 : 25, program, true, year);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
   const modal = page.locator('#paper-tutor');
   for (const [locale, question] of [
    ['ko', '2번째 단계'], ['en', 'Could you explain step 2?'], ['zh-Hans', '步骤2']
   ]) {
    await modal.locator('[data-tutor-lang="' + locale + '"]').click();
    const ask = await fold(modal, 'ask');
    await ask.locator('input[name="question"]').fill(question);
    await ask.locator('[data-action="send"]').click();
    const stage = modal.locator('.tutor-motion[data-stage="2"]');
    await stage.locator('svg').first().waitFor();
    assert.equal(await modal.locator('.tutor-current-text[aria-current="step"]').count(), 1);
    await stage.locator('svg [data-mark="' + mark + '"]').first().waitFor({state:'attached'});
   }
  } finally {
   await page.close();
  }
 }
});
