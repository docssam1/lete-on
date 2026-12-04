const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc10-2024-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const layout=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const result=number=>pack.items[number-1].result;

test('register all 25 official answer letters and isolate the B form in all three languages',()=>{
  const {paper,items}=pack;
  assert.deepEqual(layout.validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(item=>item.answer).join(''),'BBEDBBADAACABBCADBCACABEE');
  assert.equal(catalog.solutionEntryFor('amc10',2024,'B').url,'./competition/paper-solutions/amc10-2024-b.json');
  assert.equal(catalog.solutionEntryFor('amc10',2024,'A').url,'./competition/paper-solutions/amc10-2024-a.json');
  assert.notEqual(catalog.solutionEntryFor('amc12',2024,'B').url,catalog.solutionEntryFor('amc10',2024,'B').url);
  for(const item of items)assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
  assert.equal(result(10),'5 : 4');
  assert.equal(result(21),'10/9');
  assert.equal(result(25),'92');
});

test('enumerate possible score triples, modular residues, and permitted shoe rows',()=>{
  let valid=0;
  for(const target of [224,404]){
    for(let a=0;a<=160;a++)for(let b=a;b<=160;b++){
      const c=target-a-b;
      if(c<b||c>160)continue;
      const entries=[20,44,64,104,124,140,a,b,c].sort((x,y)=>x-y);
      valid+=Number(entries[8]-entries[0]===140&&entries[4]%20===0);
    }
  }
  assert.equal(result(15),String(valid));
  const residues=new Set();
  for(let n=0n;n<125n;n++)residues.add(n**100n%125n);
  assert.deepEqual([...residues].sort(),[0n,1n]);
  assert.equal(result(18),String(residues.size));
  function count(row,available){
    if(!available.length)return 1;
    const prev=row.at(-1);
    let total=0;
    for(const [i,shoe] of available.entries()){
      if(prev!==undefined&&prev%2!==shoe%2&&Math.floor(prev/2)!==Math.floor(shoe/2))continue;
      total+=count([...row,shoe],available.filter((_,j)=>i!==j));
    }
    return total;
  }
  assert.equal(result(20),String(count([],[0,1,2,3,4,5])));
});

test('check the rectangle, pipe contacts, Fibonacci sum and brick dimensions',()=>{
  const m=[2,0], w=[0,4], a=[8,3];
  const wm=[w[0]-m[0],w[1]-m[1]], am=[a[0]-m[0],a[1]-m[1]];
  assert.equal(wm[0]*am[0]+wm[1]*am[1],0);
  assert.equal(result(11),String(Math.abs(wm[0]*am[1]-wm[1]*am[0])/2));
  for(const [x,radius] of [[2/3,1/9],[2,1]]){
    assert.ok(Math.abs(Math.hypot(x,radius-1)-(radius+1))<1e-12);
    assert.ok(Math.abs(Math.hypot(x-1,radius-.25)-(radius+.25))<1e-12);
  }
  const fib=[0,1];
  for(let i=2;i<=20;i++)fib.push(fib[i-1]+fib[i-2]);
  const total=Array.from({length:10},(_,i)=>fib[2*i+2]/fib[i+1]).reduce((a,b)=>a+b,0);
  assert.equal(result(23),String(total));
  const solutions=[];
  for(let a=1;a<=60;a++)for(let b=a;b<=60;b++)for(let c=b;c<=60;c++){
    const desired=[a,b,c].map(side=>3*side+1);
    const fits=[a,b,c].some((_,depth)=>{
      const lengths=[a,b,c].map((side,i)=>(i===depth?7:2)*side).sort((x,y)=>x-y);
      return lengths.every((length,i)=>length===desired[i]);
    });
    if(fits)solutions.push([a,b,c]);
  }
  assert.deepEqual(solutions,[[19,29,44]]);
});
