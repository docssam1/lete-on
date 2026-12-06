const {test}=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2021-d.json');
const amc12=require('../competition/paper-solutions/amc12-2021-d.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=(pack,n)=>pack.items[n-1].result;

test('2021 fall B solutions match all 50 original question links and answer letters',()=>{
  const expected=['EBECEBCCCABDBCDDDEACEBDAE','EBCECCDDBECBEBEBAAEAACACC'];
  for(const [i,pack] of [amc10,amc12].entries()){
    const {paper,items}=pack;
    assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(items.map(item=>item.answer).join(''),expected[i]);
    assert.equal(catalog.solutionEntryFor(paper.program,paper.year,paper.form).url,'./competition/paper-solutions/'+paper.program+'-2021-d.json');
    assert.notEqual(catalog.solutionEntryFor(paper.program,paper.year,'A')?.url,catalog.solutionEntryFor(paper.program,paper.year,'D').url);
    for(const item of items){
      assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
      for(const [locale,version] of Object.entries(item.versions)){
        const s=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(s),locale==='ko',String(item.number));
        assert.equal(/[\u3400-\u9FFF]/u.test(s),locale==='zh-Hans',String(item.number));
      }
    }
  }
  for(const [from,to] of [[1,1],[2,2],[4,3],[5,4],[7,5],[8,6],[14,11],[18,15],[21,19],[24,20]]){
    assert.deepEqual(amc10.items[from-1].versions,amc12.items[to-1].versions);
    assert.notEqual(amc10.items[from-1].sourceUrl,amc12.items[to-1].sourceUrl);
  }
});


test('independently verify AMC 10 B square union and both rectangle areas',()=>{
  const vertices=Array.from({length:24},(_,i)=>{
    const angle=i*Math.PI/12;
    const radius=i%2?2*Math.sqrt(3):3*Math.sqrt(2);
    return [radius*Math.cos(angle),radius*Math.sin(angle)];
  });
  const area=vertices.reduce((sum,[x,y],i)=>{
    const [u,v]=vertices[(i+1)%vertices.length];
    return sum+x*v-y*u;
  },0)/2;
  assert.ok(Math.abs(area-(108-36*Math.sqrt(3)))<1e-9);
  assert.equal(result(amc10,18),'147');

  const rectangleAreas=[2,3].map(t=>{
    const first=[t,-2-t/3];
    const second=[6-t,3];
    assert.equal(first[0]*second[0]+first[1]*second[1],0);
    return (first[0]*second[1]-first[1]*second[0])/10;
  });
  assert.ok(Math.abs(rectangleAreas[0]+rectangleAreas[1]-52/15)<1e-9);
  assert.equal(result(amc10,25),'67');
});

test('independently count AMC 10 B residue pairs and two-colour edge patterns',()=>{
  const eligible=[];
  let pairSum=0;
  for(let n=2;n<=35;n++){
    pairSum+=n*n*(n-1)/2;
    if(pairSum%3===0)eligible.push(n);
  }
  assert.deepEqual(eligible,[8,9,10,17,18,19,26,27,28,35]);
  assert.equal(String(eligible.reduce((a,b)=>a+b)),result(amc10,22));

  const edge=(a,b)=>1<<(b*(b-1)/2+a);
  const triangles=[];
  for(let c=2;c<5;c++)for(let b=1;b<c;b++)for(let a=0;a<b;a++){
    triangles.push(edge(a,b)|edge(a,c)|edge(b,c));
  }
  let successes=0;
  for(let colours=0;colours<1024;colours++){
    if(triangles.some(triangle=>[0,triangle].includes(triangle&colours)))successes++;
  }
  assert.equal(successes,1012);
  assert.equal(successes/1024,253/256);
  assert.equal(result(amc10,23),'253/256');
});

test('independently enumerate AMC 12 B walks and consecutive remainder sums',()=>{
  const moves=[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]];
  const count=(x,y,left)=>{
    if(x*x+x*y+y*y>1)return 0;
    if(left===0)return 1;
    return moves.reduce((sum,[dx,dy])=>sum+count(x+dx,y+dy,left-1),0);
  };
  assert.equal(count(0,0,5),936);
  assert.equal(result(amc12,17),'13/108');
  const remainderSum=n=>Array.from({length:9},(_,i)=>n%(i+2)).reduce((a,b)=>a+b);
  const solutions=[];
  for(let n=1;n<=99;n++)if(remainderSum(n)===remainderSum(n+1))solutions.push(n);
  assert.deepEqual(solutions,[13,97]);
  assert.equal(String(solutions.length),result(amc12,25));
});
