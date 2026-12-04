const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc10-2023-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const {validateSolutions}=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const result=number=>pack.items[number-1].result;

test('link all 25 solutions in three languages to 2023 AMC 10 A',()=>{
  const {paper,items}=pack;
  assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(item=>item.answer).join(''),'EAADEDBDEDCBCBEBADEDDDCCA');
  assert.equal(catalog.solutionEntryFor('amc10',2023,'A').url,'./competition/paper-solutions/amc10-2023-a.json');
  assert.notEqual(catalog.solutionEntryFor('amc8',2023,'').url,catalog.solutionEntryFor('amc10',2023,'A').url);
  for(const item of items)assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
});

test('recompute the dice prefixes, date display, divisors and feasible tournament',()=>{
  let hit=0;
  for(let code=0;code<6**4;code++){
    let sum=0;
    for(let n=code,i=0;i<4;i++,n=Math.floor(n/6)){
      sum+=n%6+1;
      if(sum===3){hit++;break;}
    }
  }
  assert.equal(result(7),hit/6+'/216');
  const dates=[];
  for(let ts=Date.UTC(2023,0,1);ts<Date.UTC(2024,0,1);ts+=86_400_000){
    const date=new Date(ts).toISOString().slice(0,10).replaceAll('-','');
    let mask=0;
    for(const char of date)mask^=1<<Number(char);
    if(mask===0)dates.push(date.slice(4));
  }
  assert.deepEqual(dates,['0113','0131','0223','0311','0322','1013','1031','1103','1130']);
  assert.equal(result(9),String(dates.length));
  let total=0;
  for(let n=1;n<=100;n++){
    const divisors=Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
    total+=divisors.filter(d=>d%11===0).length/divisors.length/100;
  }
  assert.ok(Math.abs(total-9/200)<1e-14);
  const feasible=[];
  for(let n=1;n<=30;n++){
    const games=3*n*(3*n-1)/2, left=7*games/12;
    const leftOwn=n*(n-1)/2;
    if(Number.isInteger(left)&&leftOwn<=left&&left<=leftOwn+2*n*n)feasible.push(games);
  }
  assert.deepEqual(feasible,[36]);
  assert.equal(result(16),String(feasible[0]));
});

test('enumerate integer triangle placements, colourings and equal divisor products',()=>{
  const triangles=[];
  for(let p=1;p<28;p++)for(let q=1;q<30;q++){
    const sides=[Math.hypot(30,p),Math.hypot(28-p,q),Math.hypot(28,30-q)];
    if(sides.every(Number.isInteger))triangles.push({p,q,sides});
  }
  assert.deepEqual(triangles,[{p:16,q:9,sides:[34,15,35]}]);
  assert.equal(result(17),String(triangles[0].sides.reduce((a,b)=>a+b)));
  const corners=[[0,1,3,4],[1,2,4,5],[3,4,6,7],[4,5,7,8]];
  let count=0;
  for(let code=0;code<4**9;code++){
    const cells=Array.from({length:9},(_,i)=>Math.floor(code/4**i)%4);
    if(corners.every(indices=>new Set(indices.map(i=>cells[i])).size===4))count++;
  }
  assert.equal(result(20),String(count));
  const candidates=[];
  for(let a=1;a<=500;a++){
    const product=a*(a+20);
    const discriminant=Math.sqrt(23**2+4*product);
    if(Number.isInteger(discriminant)&&(discriminant-23)%2===0)candidates.push(product);
  }
  assert.deepEqual(candidates,[924]);
  assert.equal(result(23),String([...String(candidates[0])].reduce((total,n)=>total+Number(n),0)));
});

test('verify the small circle, the frame intersection and the icosahedron distance layers',()=>{
  const r=3/28;
  assert.ok(Math.abs(Math.hypot(1/4,3/4+r)-(1-r))<1e-12);
  assert.equal(result(22),'3/28');
  const d=3/7,h=Math.sqrt(3)/2;
  const upper=[d+1.5,-h],right=[3+d/2-1,-d*h];
  const extend=([x,y])=>x-y/Math.sqrt(3);
  assert.ok(Math.abs(extend(upper)-extend(right))<1e-12);
  assert.equal(result(24),'(9√3)/2');
  // The edges of a regular icosahedron link golden-ratio coordinates at distance two.
  const phi=(1+Math.sqrt(5))/2,vertices=[];
  for(const a of [-1,1])for(const b of [-1,1])vertices.push([0,a,b*phi],[a,b*phi,0],[b*phi,0,a]);
  const graph=vertices.map(([x,y,z])=>vertices.map(([a,b,c],i)=>[Math.hypot(x-a,y-b,z-c),i]).filter(([d])=>Math.abs(d-2)<1e-12).map(([,i])=>i));
  for(let start=0;start<vertices.length;start++){
    const dist=Array(vertices.length).fill(-1),queue=[start];
    dist[start]=0;
    for(const from of queue)for(const to of graph[from]){
      if(dist[to]!==-1)continue;
      dist[to]=dist[from]+1;queue.push(to);
    }
    assert.deepEqual([1,2,3].map(d=>dist.filter(x=>x===d).length),[5,5,1]);
  }
  assert.equal(result(25),'7/22');
});
