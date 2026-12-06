const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc12-2023-b.json');
const other=require('../competition/paper-solutions/amc10-2023-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=number=>pack.items[number-1].result;

test('2023 AMC 12 B preserves exact paper identity across shared and unique explanations',()=>{
  const {paper,items}=pack;
  assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(i=>i.answer).join(''),'CBDCCCEDBEDEDAEDEAEEEEACB');
  assert.equal(catalog.solutionEntryFor('amc12',2023,'B').url,'./competition/paper-solutions/amc12-2023-b.json');
  for(const [amc10,amc12] of [[1,1],[2,2],[3,3],[4,4],[10,5],[12,6],[13,9],[17,13],[18,15],[21,19],[25,25]]){
    const reused=other.items[amc10-1],current=items[amc12-1];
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

test('independently check logarithm domains, counted subsets and the attainable coins',()=>{
  let valid=0,sets=0;
  for(let n=1;n<=10000;n++){
    const t=Math.log10(n);
    if(t!==3&&(Math.log10(n*n)-t*t)/(t-3)>=0)valid++;
  }
  for(let mask=1;mask<1<<13;mask++){
    const members=Array.from({length:13},(_,i)=>i).filter(i=>mask&(1<<i));
    if(members[0]===members.length)sets++;
  }
  assert.equal(result(7),String(valid));
  assert.equal(result(8),String(sets));
  const can=[true];
  for(let n=1;n<=60;n++)can[n]=[6,10,15].some(coin=>can[n-coin]);
  const last=can.lastIndexOf(false);
  assert.equal(last,29);
  assert.equal(result(16),String(Math.floor(last/10)+last%10));
});

test('check intersection coordinates, the maximum trapezoid and the angle and tangent results',()=>{
  const [x,y]=[200/29,80/29];
  assert.ok(Math.abs((x-4)**2+y*y-16)<1e-12);
  assert.ok(Math.abs(x*x+(y-10)**2-100)<1e-12);
  assert.ok(Math.abs(y/x-2/5)<1e-12);
  assert.equal(result(10),'2/5');
  const xOffset=Math.sin(Math.PI/4),height=Math.cos(Math.PI/4);
  assert.ok(Math.abs(3*xOffset*height-1.5)<1e-12);
  assert.equal(result(11),'3/2');
  assert.ok(Math.abs((36+100-196)/(2*6*10)+.5)<1e-12);
  assert.equal(result(17),'15√3');
  const d=2*Math.asin(1/4),tangentLength=12*Math.sin(Math.PI/3);
  assert.ok(Math.abs(4*Math.sin(d/2)-1)<1e-12);
  assert.equal(result(20),'2 arcsin(1/4) ÷ π');
  assert.ok(Math.abs(tangentLength+6*(Math.PI/2-Math.PI/3)-(6*Math.sqrt(3)+Math.PI))<1e-12);
  assert.equal(result(21),'6√3 + π');
});

test('enumerate dice products and feasible prime exponent rows from the stated constraints',()=>{
  let products=new Set([1]);
  for(let roll=1;roll<=11;roll++){
    products=new Set(Array.from(products).flatMap(product=>[1,2,3,4,5,6].map(face=>face*product)));
    if(roll===10)assert.equal(products.size,726);
  }
  assert.equal(products.size,936);
  assert.equal(result(23),'11');
  const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
  const cases=[[6,[3,3,3,1,2,2]],[9,[2,3,3,3,3,3]],[7,[3,3,3,2,2,2]]];
  const minima=cases.map(([total,maxima])=>{
    const possible=new Set();
    for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<=3;c++){
      const d=total-a-b-c;
      const exps=[a,b,c,d];
      if(d>=0&&d<=3&&pairs.every(([i,j],k)=>Math.max(exps[i],exps[j])===maxima[k]))possible.add(Math.min(...exps));
    }
    assert.equal(possible.size,1);
    return [...possible][0];
  });
  assert.equal(result(24),String(2**minima[0]*3**minima[1]*5**minima[2]));
});
