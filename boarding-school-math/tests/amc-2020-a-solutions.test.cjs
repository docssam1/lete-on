const {test}=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2020-a.json');
const amc12=require('../competition/paper-solutions/amc12-2020-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=(pack,n)=>pack.items[n-1].result;

test('2020 A solutions match all 50 original question links and answer letters',()=>{
  const expected=['ECAECBCBBBCCBDEBECEDCAACA','CCEBCDBCEEBBBBDBDDCADBABC'];
  for(const [i,pack] of [amc10,amc12].entries()){
    const {paper,items}=pack;
    assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(items.map(item=>item.answer).join(''),expected[i]);
    const entry=catalog.solutionEntryFor(paper.program,paper.year,paper.form);
    assert.equal(entry.url,'./competition/paper-solutions/'+paper.program+'-2020-a.json');
    assert.notEqual(catalog.solutionEntryFor(paper.program,paper.year,'B')?.url,entry.url);
    for(const item of items){
      assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
      for(const [locale,version] of Object.entries(item.versions)){
        const text=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(text),locale==='ko',String(item.number));
        assert.equal(/[\u3400-\u9FFF]/u.test(text),locale==='zh-Hans',String(item.number));
      }
    }
  }
  for(const [from,to] of [[4,3],[6,4],[7,5],[10,7],[11,8],[13,11],[16,16],[20,18],[21,19],[23,20],[25,23]]){
    assert.deepEqual(amc10.items[from-1].versions,amc12.items[to-1].versions);
    assert.notEqual(amc10.items[from-1].sourceUrl,amc12.items[to-1].sourceUrl);
  }
});

test('independently verify the frog exit probability and the dodecahedron paths',()=>{
  const positions=Array.from({length:9},(_,i)=>[i%3+1,Math.floor(i/3)+1]);
  const shifts=[[1,0],[-1,0],[0,1],[0,-1]];
  let probabilities=positions.map(()=>0);
  for(let i=0;i<150;i++){
    probabilities=positions.map(([x,y])=>shifts.reduce((sum,[dx,dy])=>{
      const nx=x+dx,ny=y+dy;
      if(nx===0||nx===4)return sum+1/4;
      if(ny===0||ny===4)return sum;
      return sum+probabilities[(ny-1)*3+nx-1]/4;
    },0));
  }
  assert.ok(Math.abs(probabilities[3]-5/8)<1e-12);
  assert.equal(result(amc10,13),'5/8');
  const top=10,bottom=11;
  const after=Array.from({length:12},()=>[]);
  for(let i=0;i<5;i++){
    after[top].push(i);
    after[i].push((i+1)%5,(i+4)%5,5+i,5+(i+4)%5);
    after[5+i].push(5+(i+1)%5,5+(i+4)%5,bottom);
  }
  function paths(face,visited){
    if(face===bottom)return 1;
    return after[face].filter(next=>!visited.has(next)).reduce((total,next)=>total+paths(next,new Set([...visited,next])),0);
  }
  assert.equal(String(paths(top,new Set([top]))),result(amc10,19));
});

test('enumerate the dice decisions and the three-transformation sequences',()=>{
  const rolls=[1,2,3,4,5,6];
  const sum=dice=>dice.reduce((total,die)=>total+die,0);
  function waysToSum(target,count){
    if(count===0)return Number(target===0);
    return rolls.reduce((total,die)=>total+waysToSum(target-die,count-1),0);
  }
  let rerollTwo=0;
  for(const a of rolls)for(const b of rolls)for(const c of rolls){
    const dice=[a,b,c];
    const scores=Array(4).fill(0);
    for(let mask=0;mask<8;mask++){
      const kept=dice.filter((_,i)=>mask&(1<<i));
      const count=3-kept.length;
      scores[count]=Math.max(scores[count],waysToSum(7-sum(kept),count)*6**kept.length);
    }
    if(scores[2]===Math.max(...scores)){
      assert.equal(scores.filter(score=>score===scores[2]).length,1);
      rerollTwo++;
    }
  }
  assert.equal(rerollTwo,42);
  assert.equal(result(amc10,25),'7/36');
  const moves=[([x,y])=>[-y,x],([x,y])=>[-x,-y],([x,y])=>[y,-x],([x,y])=>[x,-y],([x,y])=>[-x,y]];
  let identity=0;
  for(const a of moves)for(const b of moves)for(const c of moves){
    if([[4,0],[0,3]].every(p=>String(c(b(a(p))))===String(p)))identity++;
  }
  assert.equal(String(identity),result(amc10,23));
});

test('check the distances in the equilateral triangle and the floor equation',()=>{
  const side=Math.sqrt(7),p=[5/(2*side),Math.sqrt(3/28)];
  assert.ok(Math.abs(Math.hypot(...p)-1)<1e-12);
  assert.ok(Math.abs(Math.hypot(side-p[0],p[1])-Math.sqrt(3))<1e-12);
  assert.ok(Math.abs(Math.hypot(side/2-p[0],side*Math.sqrt(3)/2-p[1])-2)<1e-12);
  assert.equal(result(amc12,24),'√7');
  // For a=29/900, the ratio y=x/n has roots 30/29 and 30.
  const n=Array.from({length:31},(_,i)=>i+1);
  const valid=n.filter(i=>i*30<29*(i+1));
  const sumNumerators=valid.reduce((sum,i)=>{
    assert.equal(29*(i*30)**2,900*i*(i*30-29*i)*29);
    return sum+i*30;
  },0);
  assert.equal(valid.length,28);
  assert.equal(sumNumerators/29,420);
  assert.equal(result(amc12,25),String(29+900));
});
