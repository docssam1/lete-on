const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc12-2023-a.json');
const other=require('../competition/paper-solutions/amc10-2023-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const {validateSolutions}=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const result=number=>pack.items[number-1].result;

test('validate 25 questions in three languages, remapping only verified common questions',()=>{
  const {paper,items}=pack;
  assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(item=>item.answer).join(''),'EAAEBDEDCDCDBEABEDCCABBCC');
  assert.equal(catalog.solutionEntryFor('amc12',2023,'A').url,'./competition/paper-solutions/amc12-2023-a.json');
  for(const [amc10,amc12] of [[1,1],[2,2],[3,3],[5,4],[7,5],[9,7],[10,8],[11,9],[16,13],[22,18],[25,21]]){
    const previous=other.items[amc10-1],current=items[amc12-1];
    assert.deepEqual(current.versions,previous.versions);
    assert.equal(current.answer,previous.answer);
    assert.notEqual(current.sourceUrl,previous.sourceUrl);
  }
  for(const item of items)assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
});

test('check the logarithmic midpoint, slope angle and cube sum from the given inputs',()=>{
  const x=6-2*Math.sqrt(5),y=6+2*Math.sqrt(5);
  assert.equal((x+y)/2,6);
  assert.ok(Math.abs((Math.log2(x)+Math.log2(y))/2-2)<1e-12);
  assert.equal(result(6),'4√5');
  const degrees=(Math.atan(2)-Math.atan(1/3))*180/Math.PI;
  assert.ok(Math.abs(degrees-Number(result(11)))<1e-12);
  const sum=Array.from({length:18},(_,i)=>(i+1)**3*(i%2?1:-1)).reduce((a,b)=>a+b);
  assert.equal(result(12),String(sum));
});

test('verify the reflected path, the complex maximum and the frog probability independently',()=>{
  const angle=Math.acos(5/6),horizontalCrossing=30/Math.tan(angle);
  const full=Math.floor(100/horizontalCrossing);
  const horizontalTail=100-full*horizontalCrossing;
  const distance=full*Math.hypot(horizontalCrossing,30)+Math.hypot(horizontalTail,horizontalTail*Math.tan(angle));
  assert.equal(full,2);
  assert.ok(Math.abs(distance-120)<1e-12);
  const x=-.5,y=Math.sqrt(19)/2;
  assert.ok(Math.abs(Math.hypot(1+x+x*x-y*y,y+2*x*y)-4)<1e-12);
  for(let i=0;i<360;i++){
    const a=i*Math.PI/180,re=4*Math.cos(a)-.75,im=4*Math.sin(a);
    const positiveImaginary=Math.sqrt((Math.hypot(re,im)-re)/2);
    assert.ok(positiveImaginary<=y+1e-12);
  }
  assert.equal(result(16),'21');
  // Compute hitting probabilities by conditioning on the first jump.
  const p=[1];
  for(let n=1;n<=10;n++)p[n]=Array.from({length:n},(_,i)=>p[n-(i+1)]/2**(i+1)).reduce((sum,v)=>sum+v,0);
  assert.equal(p[10],.5);
  assert.equal(result(17),'1/2');
});

test('check the pair of logarithm roots, the terminal array row and the divisor sum',()=>{
  const a=Math.log(7)/Math.log(2023),b=Math.log(289)/Math.log(2023);
  const roots=[-1,1].map(sign=>2023**(sign*Math.sqrt(1-a*b)));
  for(const x of roots){
    const c=Math.log(2023);
    assert.ok(Math.abs(c**2/(Math.log(7*x)*Math.log(289*x))-c/Math.log(2023*x))<1e-9);
  }
  assert.ok(Math.abs(roots[0]*roots[1]-1)<1e-12);
  let row=[1];
  for(let n=2;n<=2023;n++)row=[1,...row.slice(1).map((value,i)=>(value+row[i]+1)%10),1];
  assert.equal(result(20),String(row.reduce((sum,value)=>sum+value,0)%10));
  const values=new Map();
  for(const n of [1,7,17,119,289,2023]){
    let total=0;
    for(let d=2;d<=n;d++)if(n%d===0)total+=d*values.get(n/d);
    values.set(n,1-total);
  }
  assert.equal(result(22),String(values.get(2023)));
});

test('recompute the nested-set count and the highest tangent numerator term',()=>{
  // Count chains by choosing each next subset explicitly in a smaller instance.
  function countChains(elements,length,mask){
    if(length===0)return 1;
    const limit=1<<elements;
    let count=0;
    for(let next=0;next<limit;next++)if((next&mask)===mask)count+=countChains(elements,length-1,next);
    return count;
  }
  assert.equal(countChains(4,3,0),4**4);
  const total=Array.from({length:10},(_,i)=>BigInt(i+2)**10n).reduce((a,b)=>a+b,0n);
  assert.equal(result(24),String(total%10n));
  let real=1,imag=0;
  for(let i=0;i<2023;i++)[real,imag]=[-imag,real];
  assert.equal(real,0);
  assert.equal(result(25),imag===-1?'−1':String(imag));
});
