const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc12-2022-b.json');
const other=require('../competition/paper-solutions/amc10-2022-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=number=>pack.items[number-1].result;

test('2022 AMC 12 B keeps its own 25 problem links and the verified common explanations',()=>{
  const {paper,items}=pack;
  assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(item=>item.answer).join(''),'ADABBBDDBDEDDECCDCAEECACB');
  assert.equal(catalog.solutionEntryFor('amc12',2022,'B').url,'./competition/paper-solutions/amc12-2022-b.json');
  for(const [from,to] of [[1,1],[2,2],[6,3],[7,4],[8,6],[10,7],[16,13],[17,15],[19,18],[21,20],[22,21],[23,22],[25,23]]){
    const reused=other.items[from-1],current=items[to-1];
    assert.deepEqual(current.versions,reused.versions);
    assert.equal(current.answer,reused.answer);
    assert.notEqual(current.sourceUrl,reused.sourceUrl);
  }
  for(const item of items){
    assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
    for(const [locale,version] of Object.entries(item.versions)){
      const s=[version.title,...version.steps,version.check].join(' ');
      assert.equal(/[가-힣]/u.test(s),locale==='ko',String(item.number));
      assert.equal(/[\u3400-\u9FFF]/u.test(s),locale==='zh-Hans',String(item.number));
    }
  }
});

test('enumerate the dice outcomes and every binary array',()=>{
  let rolls=0;
  for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++)for(let d=1;d<=6;d++){
    const faces=[a,b,c,d];
    if(faces.some(v=>v>4)&&faces.filter(v=>v>2).length>=2)rolls++;
  }
  assert.equal(rolls,976);
  assert.equal(result(12),rolls/16+'/'+6**4/16);
  const totals=Array.from({length:16},(_,mask)=>[0,1,2,3].filter(i=>mask&(1<<i)).length);
  let valid=0;
  for(let mask=0;mask<1<<16;mask++){
    const rows=[0,4,8,12].map(i=>totals[(mask>>i)&15]);
    if(new Set(rows).size!==4||rows.includes(0))continue;
    const cols=[0,1,2,3].map(i=>[0,4,8,12].reduce((s,k)=>s+((mask>>(i+k))&1),0));
    if(new Set(cols).size===4&&!cols.includes(0))valid++;
  }
  assert.equal(result(17),String(valid));
});

test('check the parabola angle and the centroid construction',()=>{
  const initial=[-5,15],terminal=[3,15];
  const dot=initial[0]*terminal[0]+initial[1]*terminal[1];
  const cross=initial[1]*terminal[0]-initial[0]*terminal[1];
  assert.equal(cross/dot,4/7);
  assert.equal(result(14),'4/7');
  const [A,B,C]=[[1,0],[3/2,3*Math.sqrt(3)/2],[-1,0]];
  const G=A.map((x,i)=>(x+B[i]+C[i])/3);
  assert.ok(Math.abs(Math.hypot(...G)-1)<1e-12);
  assert.ok(Math.abs(Math.hypot(G[0]-A[0],G[1]-A[1])-1)<1e-12);
  const cosC=(B[0]-C[0])/Math.hypot(B[0]-C[0],B[1]-C[1]);
  assert.ok(Math.abs(cosC-5*Math.sqrt(13)/26)<1e-12);
  assert.equal(result(19),String(5+13+26));
});

test('sum the 21 heptagon chords and reconstruct the 12-gon from its vertices',()=>{
  const unit=Array.from({length:7},(_,i)=>[Math.cos(i*2*Math.PI/7),Math.sin(i*2*Math.PI/7)]);
  let total=0;
  for(let i=0;i<unit.length;i++)for(let j=i+1;j<unit.length;j++){
    total+=Math.hypot(unit[i][0]-unit[j][0],unit[i][1]-unit[j][1])**4;
  }
  assert.ok(Math.abs(total-Number(result(24)))<1e-12);
  const h=Math.sqrt(3)-.5,v=(h+Math.sqrt(3)/2)/(1+Math.sqrt(3));
  const outline=[[.5,h],[v,v],[h,.5],[h,-.5],[v,-v],[.5,-h],[-.5,-h],[-v,-v],[-h,-.5],[-h,.5],[-v,v],[-.5,h]];
  const area=Math.abs(outline.reduce((sum,[x,y],i)=>{
    const [u,w]=outline[(i+1)%outline.length];
    return sum+x*w-y*u;
  },0))/2;
  assert.ok(Math.abs(area-(16*Math.sqrt(3)-23))<1e-12);
  assert.equal(Number(result(25).replace('−','-')),16+3-23);
});
