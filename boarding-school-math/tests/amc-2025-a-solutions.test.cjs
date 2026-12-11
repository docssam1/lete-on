const test=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2025-a.json');
const amc12=require('../competition/paper-solutions/amc12-2025-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const library=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const layout=require('../shared/paper-edition-layout');
const analyzer=require('../competition/paper-review-analysis');
const ranges=require('../shared/paper-score-range');

test('both 2025 A exams have three complete editions of the explanations with the exact keys',()=>{
  for(const [i,pack] of [amc10,amc12].entries()){
    const {program,year,form}=pack.paper;
    assert.equal(catalog.solutionEntryFor(program,year,form).url,'./competition/paper-solutions/'+program+'-2025-a.json');
    assert.deepEqual(layout.validateSolutions(pack,pack.paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(pack.items.map(q=>q.answer??'-').join(''),['EBDAECEBCCEDDBADEBAACBDCA','EBABDBCEEBABDDCDACECAECC-'][i]);
    for(const q of pack.items){
      assert.equal(q.sourceUrl,library.problemRoute(program,year,form,q.number));
      assert.equal(q.answer,keys.answerFor(program,year,form,q.number).correctAnswer);
      for(const [locale,version] of Object.entries(q.versions)){
        const copy=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(copy),locale==='ko',program+' '+q.number);
        assert.equal(/\p{Script=Han}/u.test(copy),locale==='zh-Hans',program+' '+q.number);
      }
    }
  }
  for(const [first,second] of [[1,1],[2,2],[4,3],[8,4],[13,5],[14,6],[18,12],[21,15],[23,16],[24,23]]){
    assert.deepEqual(amc10.items[first-1].versions,amc12.items[second-1].versions);
    assert.notEqual(amc10.items[first-1].sourceUrl,amc12.items[second-1].sourceUrl);
  }
  const wrong=structuredClone(amc12);
  wrong.items[24].answer='E';
  assert.throws(()=>layout.validateSolutions(wrong,wrong.paper,keys),/wrong-answer-key/);
  const ordinary=structuredClone(amc10);
  ordinary.items[24].answer=null;
  assert.throws(()=>layout.validateSolutions(ordinary,ordinary.paper,keys),/wrong-answer-key/);
});

test('the 1225 polynomial pairs give 8 distinct functions on the stated domains',()=>{
  const triples=[];
  for(let a=1;a<=5;a++)for(let b=a;b<=5;b++)for(let c=b;c<=5;c++)triples.push([a,b,c]);
  // Signs are constant between consecutive integer roots. Test every root and every open interval.
  const samples=Array.from({length:13},(_,i)=>i/2);
  const evaluate=(roots,x)=>roots.reduce((p,r)=>p*(x-r),1);
  const functions=new Set();
  let pairs=0;
  for(const p of triples)for(const q of triples){
    const runs=[];
    let first=-1;
    for(const [i,x] of samples.entries()){
      const denominator=evaluate(q,x);
      const included=denominator!==0&&evaluate(p,x)/denominator<=0;
      if(included&&first<0)first=i;
      if(!included&&first>=0){
        runs.push([first,i-1]);
        first=-1;
      }
    }
    if(first>=0)runs.push([first,samples.length-1]);
    if(runs.length!==2)continue;
    const [[a,b],[c,d]]=runs;
    if(a===b||a%2||b%2||c%2!==1||d%2!==1)continue;
    pairs++;
    const numerator=p.slice(),denominator=q.slice();
    for(let i=numerator.length-1;i>=0;i--){
      const j=denominator.indexOf(numerator[i]);
      if(j>=0){numerator.splice(i,1);denominator.splice(j,1);}
    }
    functions.add(JSON.stringify([numerator,denominator,[...new Set(q)]]));
  }
  assert.equal(triples.length**2,1225);
  assert.equal(pairs,13);
  assert.equal(String(functions.size),amc12.items[24].result);
});

test('the void question awards six points without contributing to any diagnostic category',()=>{
  const format=library.formatFor('amc12',2025,'A');
  const marks=Array.from({length:25},()=>({status:'blank',reason:'none',domain:'algebra',answer:''}));
  const reference=keys.answerFor('amc12',2025,'A',25);
  assert.equal(reference.voided,true);
  assert.deepEqual(reference.acceptedAnswers,[]);
  assert.equal(keys.accepts(reference,'E'),false);
  for(const [answer,status] of [['','blank'],['A','wrong'],['E','correct'],['','unmarked']]){
    marks[24]={answer,status,domain:'functions',reason:'none'};
    const report=analyzer.analyze(marks,25,'amc12',format);
    assert.equal(report.complete,true);
    assert.equal(report.voidedCount,1);
    assert.deepEqual(report.counts,{correct:0,wrong:0,blank:24,unmarked:0});
    assert.equal(report.scoreEstimate.points,42);
    assert.equal(report.questionBands.at(-1).total,4);
    assert.equal(report.domainClassified,24);
    assert.equal(report.reviewItems.some(q=>q.number===25),false);
    const saved={programId:'amc12',grade:10,examDate:'2026-12-04',paper:{year:2025,form:'A',points:42,max:150},
      summary:{itemCount:25,voided:1,...report.counts}};
    assert.equal(ranges.attemptFromDiagnostic(saved,library).points,42);
    assert.equal(ranges.attemptFromDiagnostic({...saved,paper:{...saved.paper,points:37.5}},library),null);
  }
});

test('every 2025 A worked board adds a visible mathematical cue for each published step',()=>{
  global.window={};
  try{
    for(const name of ['motion-ink','motion-handwriting','motion-amc10-2025-a','motion-amc12-2025-a','ink-2023-core']){
      require('../prototypes/'+name+'.js');
    }
    const ink=window.GFIELDHandwriting.write;
    for(const symbol of ['°',':','→']){
      assert.match(ink(25,25,[symbol],1),/<path /,symbol);
    }
    for(const [pack,program] of [[amc10,'AMC10'],[amc12,'AMC12']]){
      const boards=window['GFIELDProcess'+program+'A2025'];
      for(const [number,draw] of Object.entries(boards)){
        const total=pack.items[number-1].versions.en.steps.length;
        if(draw.prompt!==undefined)assert.equal(draw.prompt.length,3);
        if(draw.stepCount!==undefined)assert.equal(draw.stepCount,total);
        for(let locale=0;locale<3;locale++){
          let previous=new Set();
          for(let step=1;step<=total;step++){
            const svg=draw(step,1,locale);
            assert.doesNotMatch(svg,/\b(?:NaN|undefined|Infinity)\b/);
            const current=new Set(Array.from(svg.matchAll(/data-mark="([^"]+)"/g),item=>item[1]));
            assert.ok([...current].some(id=>!previous.has(id)),program+' '+number+' stage '+step);
            previous=current;
          }
        }
      }
    }
  }finally{delete global.window;}
});
