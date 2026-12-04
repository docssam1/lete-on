const {test}=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2021-c.json');
const amc12=require('../competition/paper-solutions/amc12-2021-c.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=(pack,n)=>pack.items[n-1].result;

test('2021 fall A solutions match all 50 original question links and answer letters',()=>{
  const expected=['CEDBEBDBEBADDDCDDCABEBDEA','CEBEBDBDEDECAEDBBEBDCDAEE'];
  for(const [i,pack] of [amc10,amc12].entries()){
    const {paper,items}=pack;
    assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(items.map(item=>item.answer).join(''),expected[i]);
    assert.equal(catalog.solutionEntryFor(paper.program,paper.year,paper.form).url,'./competition/paper-solutions/'+paper.program+'-2021-c.json');
    assert.notEqual(catalog.solutionEntryFor(paper.program,paper.year,'A')?.url,catalog.solutionEntryFor(paper.program,paper.year,'C').url);
    for(const item of items){
      assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
      for(const [locale,version] of Object.entries(item.versions)){
        const s=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(s),locale==='ko',String(item.number));
        assert.equal(/[\u3400-\u9FFF]/u.test(s),locale==='zh-Hans',String(item.number));
      }
    }
  }
  for(const [from,to] of [[1,1],[2,2],[4,3],[5,4],[6,5],[7,6],[10,7],[12,10],[20,17],[21,18],[23,20],[25,23]]){
    assert.deepEqual(amc10.items[from-1].versions,amc12.items[to-1].versions);
    assert.notEqual(amc10.items[from-1].sourceUrl,amc12.items[to-1].sourceUrl);
  }
});

test('verify the crop, divisors and cube counts by enumerating their complete spaces',()=>{
  let crops=0;
  for(let mask=0;mask<256;mask++){
    const [a,b,c,d]=Array.from({length:4},(_,i)=>(mask>>(2*i))&3);
    if([[a,b],[b,c],[c,d],[d,a]].every(([x,y])=>(x^y)!==1))crops++;
  }
  assert.equal(result(amc10,18),String(crops));
  let fixed=0;
  for(let n=1;n<=50;n++){
    let x=n;
    for(let j=0;j<50;j++){
      const d=Array.from({length:x},(_,i)=>i+1).filter(divisor=>x%divisor===0).length;
      x=2*d;
    }
    if(x===12)fixed++;
  }
  assert.equal(result(amc10,23),String(fixed));
  const faces=[[0,1,2,3],[4,5,6,7],...[0,1,2,3].map(i=>[i,i+4,i+8,8+(i+1)%4])];
  let cubes=0;
  for(let mask=0;mask<4096;mask++)if(faces.every(face=>face.reduce((n,i)=>n+((mask>>i)&1),0)===2))cubes++;
  assert.equal(result(amc10,24),String(cubes));
});

test('check cone tangency, the composed quadratic and the diagonal trapezoid numerically',()=>{
  const r=(90-40*Math.sqrt(3))/11,rho=2*r/Math.sqrt(3);
  assert.ok(Math.abs((60-12*rho-5*r)/13-r)<1e-12);
  assert.equal(result(amc10,22),'(90 − 40√3)/11');
  const p=x=>(x-.25)**2-.25;
  assert.deepEqual([-.75,.25,1.25].map(x=>p(p(x))),[0,0,0]);
  assert.equal(result(amc10,25),'5/16');
  assert.equal(p(1),5/16);
  const d=Math.sqrt(63/5),b=-2*d/3;
  assert.ok(Math.abs(Math.hypot(4,b)-Math.hypot(3,d))<1e-12);
  assert.ok(Math.abs(3*(Math.abs(b)+d)-3*Math.sqrt(35))<1e-12);
  assert.equal(result(amc12,21),'3√35');
});

test('enumerate the playable board endings and distinct residue quadruples',()=>{
  const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const masks=new Set(lines.map(line=>line.reduce((mask,i)=>mask|(1<<i),0)));
  let boards=0;
  for(const os of masks)for(let xs=0;xs<512;xs++){
    if(xs&os||masks.has(xs))continue;
    const count=Array.from({length:9},(_,i)=>(xs>>i)&1).reduce((a,b)=>a+b,0);
    if(count===3)boards++;
  }
  assert.equal(result(amc12,22),String(boards));
  for(const m of [5,7,9]){
    let count=0;
    for(let a=0;a<m;a++)for(let b=0;b<m;b++)for(let c=0;c<m;c++){
      const d=(m-(a+b+c)%m)%m;
      if(new Set([a,b,c,d]).size===4)count++;
    }
    assert.equal(count,m**3-6*m**2+11*m-6);
  }
  assert.equal(result(amc12,25),'11');
});
