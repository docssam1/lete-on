const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ctx=vm.createContext({window:{}}),src=path.join(__dirname,'../prototypes');
for(const file of ['motion-ink','motion-handwriting','motion-2023-first','motion-2023-geometry','motion-2023-middle','motion-2023-last'])
  vm.runInContext(fs.readFileSync(path.join(src,file+'.js'),'utf8'),ctx,{filename:file});
const pack=require('../competition/paper-solutions/amc8-2023.json'),render=ctx.window.GFIELDProcess2023,cues=ctx.window.GFIELDProcessCues2023;
const geometry=svg=>svg.replace(/<text\b[^>]*>[\s\S]*?<\/text>/g,'');
test('every original has mathematically moving shapes and synchronized cues in all three languages',()=>{
  assert.equal(Object.keys(render).length,25);assert.deepEqual(Object.keys(render),Object.keys(cues));
  for(const item of pack.items)for(let s=1;s<=item.versions.ko.steps.length;s++)for(let l=0;l<3;l++){
    const shapes=new Set(),captions=new Set(),description='Q'+item.number+' step '+s+' locale '+l;
    for(const p of [0,.15,.35,.5,.68,.85,1]){
      const svg=render[item.number](s,p,l),cue=cues[item.number](s,p,l);
      assert.doesNotMatch(svg,/NaN|Infinity|undefined/,description);assert.match(svg,/<(?:rect|path|line|circle|polygon)\b/,description);
      shapes.add(geometry(svg));assert.ok(cue?.trim(),description);captions.add(cue);assert.doesNotMatch(cue,/undefined|NaN/);
    }
    assert.ok(shapes.size>=3,description+' changes actual geometry');
    assert.ok(captions.size>=2,description+' explains changes in the picture');
  }
});

test('the revised drawings show the key calculation from each selected MAA solution',()=>{
  const calculations = [
    [11,2,'4,800','5,000'],
    [11,3,'300,000,000','5,000','60,000'],
    [12,3,'4π − 2π = 2π','11π','36'],
    [16,1,'21 = 7 × 3'],
    [16,3,'140 − 7 = 133','140 − 6 = 134'],
    [18,2,'2025','2030','2035','12 = 3 × 4'],
    [19,3,'5 : 12'],
    [21,2,'15 − 3 = 12 = 4 + 8'],
    [23,3,'4 × 4⁵ = 4⁶','4⁹'],
    [24,3,'h² − 11² = (h − 5)²','10h = 146','= 14.6']
  ];
  for(const [question,stage,...expected] of calculations){
    const svg=render[question](stage,1,1);
    for(const value of expected)assert.ok(svg.includes(value), 'Q'+question+' stage '+stage+' should show '+value);
  }
});

test('questions 7 and 12 start from the problem drawing and keep it under each layer of ink',()=>{
  for(const n of [7,12]){
    const problem=render[n].base(0);
    assert.match(problem,/^<g data-ink="problem-geometry">/);
    assert.doesNotMatch(problem,/line-ab|outer-radius|11π|교점/);
    for(let stage=1;stage<=3;stage++){
      for(const time of [0,.5,1]){
        assert.ok(render[n](stage,time,0).startsWith(problem),'Q'+n+' step '+stage);
      }
    }
  }
  const stageOne=render[7](1,1,0).match(/<g data-ink="line-ab">[\s\S]+?<\/g>/)[0];
  assert.ok(render[7](2,0,0).includes(stageOne));
  assert.ok(render[7](3,0,0).includes(stageOne));
  assert.doesNotMatch(render[7](3,0,0),/교점 \(15, 5\) 한 개/);
  assert.match(render[7](3,1,0),/교점 \(15, 5\) 한 개/);
});

test('question 20 draws the given list once, without any solution, and every later step keeps it',()=>{
  const base=render[20].base(0),texts=[...base.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m=>m[1]);
  assert.match(base,/^<g data-ink="given-list">/);
  assert.equal(texts.length,1,'only the caption is typed; the five given numbers are handwritten');
  assert.match(texts[0],/처음 주어진 자료/);
  assert.ok((base.match(/<rect\b/g)||[]).length>=5,'five boxes for 3, 3, 8, 11, 28');
  assert.ok((base.match(/<path\b/g)||[]).length>0,'given numbers are written as pen strokes');
  assert.doesNotMatch(base,/range-bound|median-mode-tests|new-list-check|NaN|undefined/);
  assert.doesNotMatch(texts.join(' '),/[0-9]/,'no typed number, so no answer or working leaks into the base');
  for(const l of [0,1,2]){
    const b=render[20].base(l);
    for(let s=1;s<=3;s++)for(const p of [0,.3,.7,1])assert.ok(render[20](s,p,l).startsWith(b),'Q20 step '+s+' keeps the given list, locale '+l);
  }
  assert.match(render[20].base(1),/Given list/);
  assert.match(render[20].base(2),/原来的数据/);
});

test('question 20 adds the range bound, median/mode tests and new-list check in their own steps',()=>{
  const groups=['range-bound','median-mode-tests','new-list-check'],has=(svg,name)=>svg.includes('data-ink="'+name+'"');
  for(let s=1;s<=3;s++)for(const p of [0,.5,1]){
    const svg=render[20](s,p,0);
    groups.forEach((name,i)=>assert.equal(has(svg,name),i<s,'Q20 step '+s+' '+name));
    assert.doesNotMatch(svg,/NaN|Infinity|undefined/);
  }
  // Earlier ink is repeated in full in later steps.
  assert.ok(render[20](2,0,0).startsWith(render[20](1,1,0)));
  assert.ok(render[20](3,0,0).startsWith(render[20](2,1,0)));
  assert.equal(render[20](2,0,0).includes('data-ink="median-mode-tests"'),true);
  // Step 1: marker, bracket, handwritten arithmetic and the 53 limit appear in order.
  const start=render[20](1,0,0),mid=render[20](1,.5,0),end=render[20](1,1,0);
  assert.doesNotMatch(start,/#ffd84a/);
  assert.match(mid,/#ffd84a/);assert.match(mid,/opacity="\.5"/);
  assert.doesNotMatch(start,/처음 범위/);assert.match(render[20](1,.5,0),/처음 범위/);
  assert.match(end,/최댓값 한계/);assert.match(render[20](1,1,1),/Max at most/);assert.match(render[20](1,1,2),/最大值至多/);
  assert.ok((end.match(/<path\b/g)||[]).length>(mid.match(/<path\b/g)||[]).length);
  assert.match(end,/stroke="#a34c16"/,'the 53 is ringed');
  // Step 2: 9 moves the median, 8 ties the mode, 7 works.
  const t0=render[20](2,.3,0),t1=render[20](2,.6,0),t2=render[20](2,1,0);
  assert.doesNotMatch(t0,/8도 3처럼/);assert.doesNotMatch(t0,/넷째 수 9 ≠ 8/);
  assert.match(t1,/넷째 수 9 ≠ 8/);assert.doesNotMatch(t1,/7이면 OK/);
  assert.match(t1,/#ffd84a/);
  assert.match(t2,/넷째 수 9 ≠ 8/);assert.match(t2,/8도 3처럼 두 번/);assert.match(t2,/7이면 OK/);
  assert.match(render[20](2,1,1),/8 ties with 3/);assert.match(render[20](2,1,2),/8 与 3 并列/);
  assert.match(t2,/#b3261e/);assert.match(t2,/#006963/);
  // Step 3: new list under the given one; 7 and 53 are added in highlighted dashed spots.
  const a=render[20](3,.1,0),b=render[20](3,.6,0),c=render[20](3,1,0);
  assert.doesNotMatch(render[20](3,0,0),/stroke-dasharray="5 4"/);
  assert.match(a,/새 자료/);assert.match(c,/중앙값 8/);assert.match(c,/최빈값 3/);
  assert.doesNotMatch(a,/최빈값 3/);assert.match(b,/중앙값 8/);
  assert.match(c,/stroke-dasharray="5 4"/);assert.match(c,/#ffb067/);assert.match(c,/#a34c16/);
  assert.match(render[20](3,1,1),/median 8/);assert.match(render[20](3,1,1),/mode 3/);
  assert.match(render[20](3,1,2),/中位数 8/);assert.match(render[20](3,1,2),/众数 3/);
  assert.ok((c.match(/<path\b/g)||[]).length>(a.match(/<path\b/g)||[]).length);
});

test('question 20 cues and short explanations carry the real reasoning in all three languages',()=>{
  const expected=[[/25/,/50/,/53/],[/9/,/8/,/7/],[/7/,/53/,/60/]];
  for(let s=1;s<=3;s++)for(let l=0;l<3;l++){
    const text=render[20].explain(s,l);assert.ok(text?.trim(),'Q20 explain '+s+' '+l);
    expected[s-1].forEach(re=>assert.match(text,re));
    for(const p of [0,.5,1])assert.doesNotMatch(cues[20](s,p,l),/undefined|NaN/);
  }
  assert.match(cues[20](3,1,1),/7 \+ 53 = 60/);
  assert.match(render[20].prompt[1],/median and the mode must stay the same/);
});
