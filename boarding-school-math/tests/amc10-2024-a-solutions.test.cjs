const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc10-2024-a.json');
const amc12=require('../competition/paper-solutions/amc12-2024-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const layout=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const result=number=>pack.items[number-1].result;

test('validate all languages and assign shared problems to each paper’s own numbers',()=>{
  const {paper,items}=pack;
  assert.deepEqual(layout.validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(item=>item.answer).join(''),'ABBBDDBABCDECDEDEDECCBDBC');
  assert.equal(catalog.solutionEntryFor('amc10',2024,'A').url,'./competition/paper-solutions/amc10-2024-a.json');
  assert.notEqual(catalog.solutionEntryFor('amc10',2024,'B').url,catalog.solutionEntryFor('amc10',2024,'A').url);
  assert.equal(catalog.solutionEntryFor('amc12',2024,'A').url,'./competition/paper-solutions/amc12-2024-a.json');
  for(const [q10,q12] of [[1,1],[2,2],[4,3],[5,4],[7,6],[15,9],[18,11],[19,12],[21,14],[23,17],[25,22]]){
    const amc10Item=items[q10-1], amc12Item=amc12.items[q12-1];
    assert.deepEqual(amc10Item.versions,amc12Item.versions);
    assert.equal(amc10Item.result,amc12Item.result);
    assert.notEqual(amc10Item.sourceUrl,amc12Item.sourceUrl);
  }
  for(const item of items)assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
});

test('recompute the score average, square-difference pairs and commuting transformations',()=>{
  let current=1700,total=current;
  for(const change of [80,-90,-10,60,-40]){current+=change;total+=current;}
  assert.equal(result(12),String(total/6));
  let pairs=0;
  for(let n=-49;n<=49;n++){
    if(Number.isInteger(Math.sqrt(n*n-49)))pairs++;
  }
  assert.equal(result(11),String(pairs));
  const maps=[([x,y])=>[x+2,y],([x,y])=>[-y,x],([x,y])=>[x,-y],([x,y])=>[2*x,2*y]];
  let commute=0;
  for(let a=0;a<maps.length;a++)for(let b=a+1;b<maps.length;b++){
    const equal=[[0,0],[1,0],[0,1]].every(p=>String(maps[a](maps[b](p)))===String(maps[b](maps[a](p))));
    commute+=Number(equal);
  }
  assert.equal(result(13),String(commute));
});

test('check tangent geometry, the scale drawing, and the playoff probability',()=>{
  const {sqrt,hypot,PI}=Math;
  const v=[0,0], t=[4*sqrt(3),0], o=[t[0],12], p=[-2*sqrt(3),6];
  const distance=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
  assert.ok(Math.abs(distance(o,p)-12)<1e-10);
  const angleAtO=Math.acos(((t[0]-o[0])*(p[0]-o[0])+(t[1]-o[1])*(p[1]-o[1]))/144);
  assert.ok(Math.abs(12*distance(v,t)-144*angleAtO/2-(48*sqrt(3)-24*PI))<1e-10);
  const width=10*8**.25, height=200/width;
  assert.ok(Math.abs(height-(height*sqrt(32/200)+width*sqrt(36/200)))<1e-10);
  const pWin=(4-sqrt(10))/2;
  const playoff=2*pWin/3+2*(1-pWin)*pWin/3+pWin*pWin/3;
  assert.ok(Math.abs(playoff-.5)<1e-12);
  assert.equal(result(17),'14');
});

test('maximise the selected integers independently by storing the last six choices',()=>{
  let states=new Map([[0,0]]);
  for(let n=1;n<=2024;n++){
    const next=new Map();
    const keep=(mask,count)=>next.set(mask,Math.max(next.get(mask)??0,count));
    for(const [mask,count] of states){
      const shifted=(mask<<1)&63;
      keep(shifted,count);
      if(!(mask&3)&&(!(n&1)||!(mask&42)))keep(shifted|1,count+1);
    }
    states=next;
  }
  assert.equal(result(20),String(Math.max(...states.values())));
});

test('enumerate cube walks with a unit bounding box and four different edges',()=>{
  const dirs=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
  let good=0;
  for(let trial=0;trial<6**4;trial++){
    let state=trial;
    const points=[[0,0,0]], edges=new Set();
    for(let step=0;step<4;step++){
      const delta=dirs[state%6], from=points.at(-1);
      const to=from.map((coordinate,i)=>coordinate+delta[i]);
      state=Math.floor(state/6);
      points.push(to);
      edges.add([from.join(','),to.join(',')].sort().join('|'));
    }
    if(edges.size!==4)continue;
    if([0,1,2].every(i=>Math.max(...points.map(p=>p[i]))-Math.min(...points.map(p=>p[i]))<=1))good++;
  }
  assert.equal(good,168);
  assert.equal(result(24),'7/54');
});
