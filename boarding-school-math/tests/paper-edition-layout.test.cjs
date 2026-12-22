const test=require('node:test'),assert=require('node:assert/strict'),layout=require('../shared/paper-edition-layout.js'),keys=require('../competition/amc-original-answer-key-reference.js');
test('AMC 8 2019 Q25 is complete only with the exact standalone source note',()=>{
 const url='https://live.poshenloh.com/past-contests/amc8/2019/solutions';
 const page=(...text)=>({items:text.map(text=>({text}))});
 const note=page('Solutions:',url);
 assert.equal(layout.endsWithSourceNote([note],url),true);
 assert.equal(layout.endsWithSourceNote([note],url.replace('2019','2020')),false);
 assert.equal(layout.endsWithSourceNote([page('E','380','Solutions:',url)],url),false);
 assert.equal(layout.endsWithSourceNote([page('more choices'),note],url),false);
 assert.equal(layout.endsWithSourceNote([],url),false);
});
function page(numbers){return {width:612,height:792,items:numbers.map((number,i)=>({text:number+'.',x:40,top:50+i*100}))};}
test('question map discards incomplete cover instructions and preserves exact source numbers and continuation boundaries',()=>{const map=layout.questionMap([page([1,2,3]),page([1,2]),page([3]),page([4,5])],5);assert.equal(map.length,5);assert.equal(map[0].segments[0].page,2);assert.equal(map[1].segments.length,2);assert.equal(map[1].segments[1].bottom,42);assert.equal(map[4].segments.length,1);assert.equal(map[4].number,5);});
test('incomplete, duplicated full papers and inconsistent columns fail instead of guessing question locations',()=>{assert.throws(()=>layout.questionMap([page([1,2,4])],4));assert.throws(()=>layout.questionMap([page([1,2]),page([1,2])],2));const p=page([1,2]);p.items[1].x=75;assert.throws(()=>layout.questionMap([p],2));});
test('2/3-question A4 pagination reserves written working space and does not squeeze long questions',()=>{const items=Array.from({length:25},(_,i)=>({number:i+1,heightMm:20}));assert.equal(layout.paginate(items,2,'questions').length,13);assert.equal(layout.paginate(items,3,'questions').length,9);const long=[{heightMm:78},{heightMm:78},{heightMm:78}];assert.equal(layout.paginate(long,3,'questions').length,2);assert.throws(()=>layout.paginate([{heightMm:220}],2,'questions'),/question-too-tall/);assert.throws(()=>layout.paginate(items,4,'questions'));});
function pack(){return {schemaVersion:'gfield-paper-edition-v1',paper:{program:'amc8',year:2025,form:''},items:Array.from({length:25},(_,i)=>({number:i+1,answer:keys.answerFor('amc8',2025,'',i+1).correctAnswer,versions:{ko:{stem:'검사용 자체 작성 문항',choices:['1','2','3','4','5'],steps:['검사용 풀이']},en:{stem:'Original QA content',choices:['1','2','3','4','5']}}}))};}
test('a manuscript must match the exact original paper, question sequence and key; a partial language is never advertised as complete',()=>{const p=pack(),identity=p.paper;assert.deepEqual(layout.validatePack(p,identity,keys),{languages:['en','ko'],solutionLanguages:['ko']});delete p.items[1].versions.en;assert.deepEqual(layout.validatePack(p,identity,keys).languages,['ko']);p.items[1].answer='X';assert.throws(()=>layout.validatePack(p,identity,keys),/wrong-answer-key/);assert.throws(()=>layout.validatePack(pack(),{program:'amc8',year:2024,form:''},keys),/wrong-paper/);});
test('a manuscript cannot supply executable SVG/HTML as a diagram or omit answer choices',()=>{const p=pack();p.items[0].versions.ko.diagram='data:image/svg+xml;base64,PHN2Zz4=';assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-diagram/);delete p.items[0].versions.ko.diagram;p.items[0].versions.ko.choices=[];assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-choices/);});
test('diagram labels require a raster figure and bounded drawing coordinates', () => {
 const manuscript = pack();
 const version = manuscript.items[0].versions.ko;
 version.diagramLabels = {width:100,height:80,labels:[{x:35,y:40,width:25,height:15,text:'학교'}]};
 assert.throws(() => layout.validatePack(manuscript,manuscript.paper,keys), /invalid-diagram-labels/);
 version.diagram = 'data:image/png;base64,YQ==';
 assert.doesNotThrow(() => layout.validatePack(manuscript,manuscript.paper,keys));
 version.diagramLabels.labels[0].background = '#c7d7ff';
 assert.doesNotThrow(() => layout.validatePack(manuscript,manuscript.paper,keys));
 version.diagramLabels.labels[0].background = 'url(https://example.com/paint.svg)';
 assert.throws(() => layout.validatePack(manuscript,manuscript.paper,keys), /invalid-diagram-labels/);
 delete version.diagramLabels.labels[0].background;
 version.diagramLabels.labels[0].x = 105;
 assert.throws(() => layout.validatePack(manuscript,manuscript.paper,keys), /invalid-diagram-labels/);
});
test('picture choices keep their own checked A–E images',()=>{
 const p=pack(), version=p.items[0].versions.en, png='data:image/png;base64,YQ==';
 version.choiceImageLabels=[{width:120,height:80,labels:[{x:25,y:40,width:40,height:20,text:'거리'}]},null,null,null,null];
 assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-choice-image-labels/);
 version.choiceImages=Array(5).fill(png);
 assert.deepEqual(layout.validatePack(p,p.paper,keys).languages,['en','ko']);
 version.choiceImageLabels[0].labels[0].x=121;
 assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-choice-image-labels/);
 version.choiceImageLabels[0].labels[0].x=25;
 version.choiceImages.pop();
 assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-choice-images/);
 version.choiceImages.push('https://example.com/choice.png');
 assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-choice-images/);
});
test('structured worksheet math must match every expression and use only inert notation',()=>{
 const p=pack(),v=p.items[0].versions.en;
 v.stem=String.raw`Find \(\frac{1}{2}\).\[\sum_{i=1}^{5} i\]`;
 const parts=layout.splitStemMath(v.stem).filter(part=>part.tex!==undefined);
 assert.deepEqual(parts.map(part=>part.display),[false,true]);
 const fraction=['mfrac',{},['mn',{},'1'],['mn',{},'2']];
 v.stemMath=[fraction,['mrow',{},['mo',{},'∑'],['mi',{},'i']]];
 assert.deepEqual(layout.validatePack(p,p.paper,keys).languages,['en','ko']);
 v.stemMath.pop();
 assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-stem-math/);
 v.stemMath.push(['mtext',{href:'https://example.com'},'unexpected link']);
 assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-stem-math/);
 v.stemMath[1]=['mrow',{},['script',{},'malformed node']];
 assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-stem-math/);
});
test('multiple-choice math matches the expressions in each option',()=>{
 const p=pack(),v=p.items[0].versions.en;
 v.choices=[String.raw`\(\frac{\sqrt 3}{2}\)`, 'Plain text', '3', '4', '5'];
 const fraction=['mfrac',{},['msqrt',{},['mn',{},'3']],['mn',{},'2']];
 v.choiceMath=[[fraction],[],[],[],[]];
 assert.deepEqual(layout.validatePack(p,p.paper,keys).languages,['en','ko']);
 v.choiceMath=[[],[fraction],[],[],[]];
 assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-choice-math/);
 v.choiceMath=[[['mrow',{},['mtext',{href:'https://invalid.example'},'link']]],[],[],[],[]];
 assert.throws(()=>layout.validatePack(p,p.paper,keys),/invalid-choice-math/);
});
test('a worksheet keeps a voided question and requires its official null answer',()=>{
 const manuscript=pack();
 const identity={program:'amc12',year:2025,form:'A'};
 manuscript.paper=identity;
 for(const item of manuscript.items){
  item.answer=keys.answerFor(identity.program,identity.year,identity.form,item.number).correctAnswer;
 }
 assert.equal(manuscript.items[24].answer,null);
 assert.deepEqual(layout.validatePack(manuscript,identity,keys).languages,['en','ko']);
 manuscript.items[24].answer='A';
 assert.throws(()=>layout.validatePack(manuscript,identity,keys),/wrong-answer-key/);
 manuscript.items[24].answer=null;
 manuscript.items[23].answer=null;
 assert.throws(()=>layout.validatePack(manuscript,identity,keys),/wrong-answer-key/);
});
test('large illustrated choices are cut in the space between figures',()=>{
 const choices=[255,333,411,489,567].map(top=>({page:2,top}));
 assert.deepEqual(choices.map((_,i)=>layout.choiceTop(choices,i)),[216,294,372,450,528]);
 assert.equal(layout.choiceTop([{page:2,top:255},{page:2,top:291}],0),243);
});
test('a worksheet ends before the answer link and QR code on an archive PDF',()=>{
 const region={segments:[{page:1,top:48,bottom:780}]};
 const pages=[{items:[{top:105,text:'Solutions: describe your reasoning.'},{top:530,text:'Solutions: https://live.poshenloh.com/past-contests/qa/solutions'}]}];
 assert.deepEqual(layout.worksheetSegments(region,pages,true),[{page:1,top:48,bottom:526}]);
 assert.deepEqual(layout.worksheetSegments(region,pages,false),region.segments);
 assert.equal(region.segments[0].bottom,780);
});
test('the first line includes a fraction numerator above the question-number baseline',()=>{const p=page([1,2]);p.items[0].height=12;p.items.push({text:'numerator',x:100,top:39,height:10});const map=layout.questionMap([p],2);assert.equal(map[0].segments[0].top,35);});
test('a mathematical value 1. inside the text column cannot reset the true question-number sequence',()=>{const p=page(Array.from({length:25},(_,i)=>i+1));p.height=3000;p.items.push({text:'1.',x:62,top:2100,height:14});assert.equal(layout.questionMap([p],25).length,25);});
