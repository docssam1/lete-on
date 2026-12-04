const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc10-2023-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const {validateSolutions}=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const result=number=>pack.items[number-1].result;

test('2023 AMC 10 B solutions have the correct source, answer key and languages',()=>{
  const {paper,items}=pack;
  assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.deepEqual(paper,{program:'amc10',year:2023,form:'B'});
  assert.equal(items.map(item=>item.answer).join(''),'CBDCAEBABCBCBCCEDEBAEBBEB');
  assert.equal(catalog.solutionEntryFor('amc10',2023,'B').url,'./competition/paper-solutions/amc10-2023-b.json');
  for(const item of items)assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
});

test('recompute the covered squares, bill compositions and positive intervals',()=>{
  const positions=Array.from({length:9},(_,i)=>i);
  const adjacent=positions.flatMap(i=>[...(i%3<2?[i+1]:[]),...(i<6?[i+3]:[])].map(j=>(1<<i)|(1<<j)));
  let fewest=9;
  for(let mask=1;mask<1<<9;mask++)if(adjacent.every(pair=>pair&mask)){
    const selected=positions.filter(i=>mask&(1<<i));
    fewest=Math.min(fewest,selected.length);
  }
  assert.equal(result(10),String(fewest));
  let bills=0;
  for(let a=1;a<=40;a++)for(let b=1;b<=16;b++)for(let c=1;c<=8;c++)if(20*a+50*b+100*c===800)bills++;
  assert.equal(result(11),String(bills));
  const bounds=Array.from({length:11},(_,i)=>i+.5);
  const positives=bounds.filter(x=>Array.from({length:10},(_,i)=>i+1).reduce((p,k)=>p*(x-k)**k,1)>0);
  assert.equal(result(12),String(positives.length));
  let pairs=0;
  for(let m=-8;m<=8;m++)for(let n=-8;n<=8;n++)if(m*m+n*n+m*n===m*m*n*n)pairs++;
  assert.equal(result(14),String(pairs));
});

test('verify factorial exponents, bin parities and floor solutions independently',()=>{
  const primes=[2,3,5,7,11,13];
  const odd=primes.filter(p=>{
    let sum=0;
    for(let n=1;n<=16;n++)for(let power=p;power<=n;power*=p)sum+=Math.floor(n/power);
    return sum%2;
  });
  assert.equal(result(15),String(odd.reduce((product,p)=>product*p,1)));
  let counts=[1,0,0,0,0,0,0,0];
  for(let n=1;n<=9;n++){
    const next=counts.map((_,state)=>counts[state^1]+counts[state^2]+counts[state^4]);
    if(n%2)assert.equal(next[7],(3**n-3)/4);
    counts=next;
  }
  assert.equal(result(21),'1/4');
  const solutions=[];
  for(let k=-30;k<=30;k++){
    const x=(k*k+2)/3;
    if(Math.floor(x)===k)solutions.push(x);
  }
  assert.deepEqual(solutions,[2/3,1,2,11/3]);
  assert.equal(result(22),String(solutions.length));
});

test('check the sphere, translated rectangle and pentagon with coordinate geometry',()=>{
  const radius=2;
  const points=[[radius,0],[0,radius],[-radius,0],[0,-radius]];
  const length=points.reduce((sum,[x,y],i)=>{
    const [u,v]=points[(i+1)%4];
    return sum+Math.PI*Math.hypot(x-u,y-v)/2;
  },0);
  assert.ok(Math.abs((length/Math.PI)**2-Number(result(20)))<1e-12);
  const boundary=[[0,0],[2,0],[2,1],[-1,5],[-3,5],[-3,4]];
  const perimeter=boundary.reduce((sum,[x,y],i)=>{
    const [u,v]=boundary[(i+1)%boundary.length];
    return sum+Math.hypot(x-u,y-v);
  },0);
  assert.equal(result(24),String(perimeter));
  const oldApothem=Math.cos(Math.PI/5),newApothem=.5;
  assert.equal(result(25),'√5 − 1');
  assert.ok(Math.abs((1+Math.sqrt(5))*(newApothem/oldApothem)**2-(Math.sqrt(5)-1))<1e-12);
});
