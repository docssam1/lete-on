const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const base=path.join(__dirname,'..','prototypes'),frames={};
frames.window=frames;frames.GFIELDStudyScenes={};vm.createContext(frames);
vm.runInContext(fs.readFileSync(path.join(base,'study-2023-board.js'),'utf8'),frames);
const all=require('../competition/amc8-2023-review-practice.js'),ref=require('../competition/amc-original-answer-key-reference.js'),{accepts}=require('../competition/paper-review-study.js');
const keys='16,10,44,2,300,81,3,5,7,3/8,12000,31/100,70,31,8,66,6,33,4/9,44,2,6,1/128,14.5,10'.split(',');
test('2023 AMC 8 has a separate complete three-language question, hint and working for each original',()=>{
  assert.deepEqual(Object.keys(all).map(Number),Array.from({length:25},(_,i)=>i+1));
  const seen=new Set();
  keys.forEach((value,i)=>{const row=all[i+1];assert.equal(row.direct,true);assert(accepts(row.answer,value),'Question '+(i+1));
    for(const lang of ['ko','en','zh-Hans'])for(const field of ['prompt','hint','working']){const content=row.version[lang][field];assert(content.trim().length>8);assert(!seen.has(content));seen.add(content);}
  });
});
test('Q7 uses the actual line/rectangle intersections for both the original and its exercise',()=>{
  function contacts(b,lines){const [x0,y0,x1,y1]=b,pts=new Set();
    for(const [m,c] of lines){for(const x of [x0,x1]){const y=x*m+c;if(y>=y0&&y<=y1)pts.add(x+','+y);}
      for(const y of [y0,y1]){const x=(y-c)/m;if(x>=x0&&x<=x1)pts.add(x+','+y);}}return pts;}
  const scene=frames.GFIELDStudyScenes.amc2023q7;
  assert(ref.accepts(ref.answerFor('amc8',2023,'',7),scene.answer));
  assert.deepEqual([...contacts([15,3,16,5],[[1/3,0],[-.5,10]])],['15,5']);
  assert.equal(scene.result,'1');
  assert.deepEqual([...contacts([8,2,12,5],[[.5,1],[-.5,8]])].sort(),['12,2','8,4','8,5']);
  assert.equal(Number(all[7].answer),3);
  for(let i=0;i<3;i++){const svgs=Array.from({length:4},(_,n)=>scene.draw(n,i));assert.equal(new Set(svgs).size,4);assert(!svgs[0].includes('(15, 5)'));assert(svgs[3].includes('(15, 5)'));}
});
