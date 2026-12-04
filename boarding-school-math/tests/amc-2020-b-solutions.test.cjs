const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const amc10=require('../competition/paper-solutions/amc10-2020-b.json');
const amc12=require('../competition/paper-solutions/amc12-2020-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=(pack,n)=>pack.items[n-1].result;

test('2020 B binds its own original links and all 50 solution versions to the correct paper',()=>{
  const expected=['DEEDBBADDCDDBDDACBABBDCCA','CAEDCDCDCBDEDACBCBCDCCBAB'];
  for(const [i,pack] of [amc10,amc12].entries()){
    const {paper,items}=pack;
    assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(items.map(item=>item.answer).join(''),expected[i]);
    const entry=catalog.solutionEntryFor(paper.program,paper.year,paper.form);
    assert.equal(entry.url,'./competition/paper-solutions/'+paper.program+'-2020-b.json');
    assert.notEqual(catalog.solutionEntryFor(paper.program,paper.year,'A').url,entry.url);
    for(const item of items){
      assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
      for(const [locale,version] of Object.entries(item.versions)){
        const text=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(text),locale==='ko',String(item.number));
        assert.equal(/[\u3400-\u9FFF]/u.test(text),locale==='zh-Hans',String(item.number));
      }
    }
  }
  for(const [from,to] of [[3,3],[4,4],[9,8],[10,9],[14,11],[16,14],[17,15],[18,16],[21,18],[23,19],[24,21],[25,24]]){
    assert.deepEqual(amc10.items[from-1].versions,amc12.items[to-1].versions);
    assert.notEqual(amc10.items[from-1].sourceUrl,amc12.items[to-1].sourceUrl);
  }
});

test('verify the deletion positions, circle pairings, and ordered factorisations by enumeration',()=>{
  const known=i=>(1<<((i+9)%10))|(1<<((i+1)%10))|(1<<((i+5)%10));
  function pairings(remaining){
    if(!remaining)return 1;
    const i=Array.from({length:10},(_,i)=>i).find(i=>remaining&(1<<i));
    let total=0;
    for(let j=i+1;j<10;j++){
      if((remaining&known(i))&(1<<j))total+=pairings(remaining^(1<<i)^(1<<j));
    }
    return total;
  }
  assert.equal(pairings((1<<10)-1),Number(result(amc10,17)));
  const digits=Array.from({length:10000},(_,i)=>i%5+1);
  const survivors=[3,4,5].reduce((items,m)=>items.filter((_,i)=>(i+1)%m),digits);
  assert.deepEqual(survivors.slice(2018,2021),[4,2,5]);
  assert.equal(survivors.slice(2018,2021).reduce((x,y)=>x+y),Number(result(amc10,15)));

  function factorizations(n){
    if(n===1)return 1;
    return Array.from({length:n-1},(_,i)=>i+2).filter(d=>n%d===0).reduce((s,d)=>s+factorizations(n/d),0);
  }
  assert.equal(factorizations(96),Number(result(amc10,25)));
});

test('enumerate square transformation counts and the proper rotations of cube face colourings',()=>{
  const corners=[[1,1],[-1,1],[-1,-1],[1,-1]];
  const moves=[([x,y])=>[-y,x],([x,y])=>[y,-x],([x,y])=>[x,-y],([x,y])=>[-x,y]];
  const identity=corners.join(';');
  let paths=new Map([[identity,1n]]);
  for(let i=0;i<20;i++){
    const next=new Map();
    for(const [p,ways] of paths){
      const coordinates=p.split(';').map(pair=>pair.split(',').map(Number));
      for(const move of moves){
        const key=coordinates.map(move).join(';');
        next.set(key,(next.get(key)||0n)+ways);
      }
    }
    paths=next;
  }
  assert.equal(paths.get(identity),2n**38n);
  assert.equal(result(amc10,23),'2³⁸');

  const rotations=[];
  for(const permutation of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
    const [a,b,c]=permutation;
    const inversions=Number(a>b)+Number(a>c)+Number(b>c);
    for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){
      if(x*y*z*(-1)**inversions!==1)continue;
      const sign=[x,y,z];
      rotations.push(Array.from({length:6},(_,i)=>2*permutation[i>>1]+Number((i%2?1:-1)*sign[i>>1]>0)));
    }
  }
  assert.equal(rotations.length,24);
  let favourable=0;
  for(let cube=0;cube<64;cube++){
    const equivalents=new Set(rotations.map(rotation=>rotation.reduce((colouring,destination,source)=>
      colouring+((cube>>source)&1)*(1<<destination),0)));
    favourable+=equivalents.size;
  }
  assert.equal(favourable,588);
  assert.equal(result(amc12,20),'147/1024');
});

test('handwritten calculations draw letter labels, punctuation, and exponent digits',()=>{
  const context=vm.createContext({window:{}});
  for(const file of ['motion-ink','motion-handwriting']){
    const source=fs.readFileSync(path.join(__dirname,'../prototypes',file+'.js'),'utf8');
    vm.runInContext(source,context);
  }
  const {write}=context.window.GFIELDHandwriting;
  function strokes(symbol){
    return write(40,35,[symbol],1).match(/<path /g)?.length||0;
  }
  for(const symbol of 'FICO,⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻')assert.ok(strokes(symbol)>0,symbol);
  assert.equal(strokes('4¹⁸ × 4 = 2³⁸'),[...'4¹⁸ × 4 = 2³⁸'].reduce((n,s)=>n+strokes(s),0));
});
