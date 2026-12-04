const {test}=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2021-b.json');
const amc12=require('../competition/paper-solutions/amc12-2021-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=(pack,n)=>pack.items[n-1].result;

test('2021 spring B solutions match all 50 original question links and answer letters',()=>{
  const expected=['DDCBBCDADADCBBBCCCDDADCBE','DBACDACBDEDDDADABABADBAAE'];
  for(const [i,pack] of [amc10,amc12].entries()){
    const {paper,items}=pack;
    assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(items.map(item=>item.answer).join(''),expected[i]);
    assert.equal(catalog.solutionEntryFor(paper.program,paper.year,paper.form).url,'./competition/paper-solutions/'+paper.program+'-2021-b.json');
    assert.notEqual(catalog.solutionEntryFor(paper.program,paper.year,'C')?.url,catalog.solutionEntryFor(paper.program,paper.year,'B').url);
    for(const item of items){
      assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
      for(const [locale,version] of Object.entries(item.versions)){
        const s=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(s),locale==='ko',String(item.number));
        assert.equal(/[\u3400-\u9FFF]/u.test(s),locale==='zh-Hans',String(item.number));
      }
    }
  }
  for(const [from,to] of [[1,1],[4,2],[6,4],[9,5],[10,6],[12,7],[14,8],[19,12],[20,15],[24,22],[25,25]]){
    assert.deepEqual(amc10.items[from-1].versions,amc12.items[to-1].versions);
    assert.notEqual(amc10.items[from-1].sourceUrl,amc12.items[to-1].sourceUrl);
  }
});

test('verify the coin geometry and rectangular cuts',()=>{
  const leg=1+Math.SQRT1_2;
  const corners=4*leg**2/2;
  const diamond=8+8*Math.SQRT2/2+Math.PI/4;
  assert.ok(Math.abs((corners+diamond)/49-(44+24*Math.SQRT2+Math.PI)/196)<1e-12);
  assert.equal(result(amc10,23),'68');
  const counts=[];
  for(let rows=3;rows<=20;rows++){
    for(let cols=rows;cols<=20;cols++){
      if(2*(rows-2)*(cols-2)===rows*cols)counts.push(rows*cols);
    }
  }
  assert.deepEqual(counts,[60,48]);
  assert.equal(String(Math.max(...counts)),result(amc10,11));
});

test('solve the brick game by enumerating legal play and count the exact lattice slopes',()=>{
  const memo=new Map([['',false]]);
  function canWin(walls){
    const key=[...walls].sort((a,b)=>a-b).join();
    if(memo.has(key))return memo.get(key);
    const winning=walls.some((length,i)=>{
      const rest=walls.filter((_,j)=>j!==i);
      for(const removed of [1,2]){
        for(let left=0;left<=length-removed;left++){
          if(!canWin([...rest,left,length-removed-left].filter(Boolean)))return true;
        }
      }
      return false;
    });
    memo.set(key,winning);
    return winning;
  }
  const choices=[[6,1,1],[6,2,1],[6,2,2],[6,3,1],[6,3,2]];
  assert.deepEqual(choices.map(canWin),[true,false,true,true,true]);
  assert.equal(result(amc10,24),'(6, 2, 1)');
  assert.equal(result(amc12,22),'(6, 2, 1)');
  const points=[];
  for(let x=1;x<=30;x++)for(let y=1;y<=30;y++)points.push({x,y});
  points.sort((a,b)=>a.y*b.x-b.y*a.x);
  const a=points[299],b=points[300];
  assert.equal(3*a.y,2*a.x);
  assert.equal(28*b.y,19*b.x);
  assert.equal(result(amc10,25),'85');
  assert.equal(result(amc12,25),'85');
});

test('verify the trigonometric sign changes and both projection lengths',()=>{
  const signs=Array.from({length:7},(_,k)=>Math.sign(1-3*Math.sin(k*Math.PI/3)+5*Math.cos(k*Math.PI)));
  assert.deepEqual(signs,[1,-1,1,-1,1,-1,1]);
  assert.equal(result(amc12,13),'6');
  const d2=32+8*Math.sqrt(41),longer=Math.sqrt(d2),shorter=3*longer/4;
  const cos=8/longer,sin=Math.sqrt(1-cos*cos);
  assert.ok(Math.abs(shorter*cos-6)<1e-12);
  assert.ok(Math.abs(longer*shorter*sin/2-15)<1e-12);
  assert.equal(result(amc12,24),'81');
});
