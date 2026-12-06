const {test}=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2019-a.json');
const amc12=require('../competition/paper-solutions/amc12-2019-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=(pack,n)=>pack.items[n-1].result;

test('2019 A registers every original question with the correct answer, link and language',()=>{
  const expected=['CADBDCCCBCCEDDEADDBBDBCBD','EDBDCCEDEADBEEDBDDABCEDDE'];
  for(const [i,pack] of [amc10,amc12].entries()){
    const {paper,items}=pack;
    assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(items.map(item=>item.answer).join(''),expected[i]);
    const entry=catalog.solutionEntryFor(paper.program,paper.year,paper.form);
    assert.equal(entry.url,'./competition/paper-solutions/'+paper.program+'-2019-a.json');
    for(const item of items){
      assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
      for(const [locale,version] of Object.entries(item.versions)){
        const content=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(content),locale==='ko',String(item.number));
        assert.equal(/[\u3400-\u9FFF]/u.test(content),locale==='zh-Hans',String(item.number));
      }
    }
  }
  for(const [first,second] of [[4,3],[5,4],[7,5],[8,6],[12,7],[14,8],[15,9],[16,10],[18,11],[20,16],[21,18],[22,20],[25,24]]){
    assert.deepEqual(amc10.items[first-1].versions,amc12.items[second-1].versions);
    assert.notEqual(amc10.items[first-1].sourceUrl,amc12.items[second-1].sourceUrl);
  }
});

test('factorial quotients, grid parity and the children’s game match independent enumerations',()=>{
  const facts=[1n];
  for(let n=1;n<2500;n++)facts.push(facts[n-1]*BigInt(n));
  const integral=Array.from({length:50},(_,i)=>i+1).filter(n=>facts[n*n-1]%(facts[n]**BigInt(n))===0n).length;
  assert.equal(String(integral),result(amc10,25));
  assert.equal(String(integral),result(amc12,24));
  let good=0,total=0;
  for(let mask=0;mask<512;mask++){
    const bits=Array.from({length:9},(_,i)=>(mask>>i)&1);
    if(bits.reduce((a,b)=>a+b)!==5)continue;
    total++;
    const groups=Array.from({length:3},(_,i)=>[bits[i*3]+bits[i*3+1]+bits[i*3+2],bits[i]+bits[i+3]+bits[i+6]]);
    if(groups.flat().every(n=>n%2===1))good++;
  }
  assert.equal(good,9);
  assert.equal(total,126);
  assert.equal(result(amc10,20),'1/14');
  let last=0,spoken=0,target;
  for(let turn=1;last<10000;turn++){
    if(turn%3===1&&spoken+turn>=2019){
      target=last+2019-spoken;
      break;
    }
    if(turn%3===1)spoken+=turn;
    last+=turn;
  }
  assert.equal(String(target),result(amc10,23));
});

test('the annulus construction and the first obtuse orthic triangle satisfy the original geometry',()=>{
  const s=80/Math.sqrt(13)-34/Math.sqrt(3),h=s*Math.sqrt(3)/2;
  const t=-17*s/(4*h),a=[t-s/4,17+h],b=[t-3*s/4,17],c=[t+s/4,17];
  assert.ok(Math.abs(Math.hypot(...a)-20)<1e-10);
  assert.ok(Math.abs(Math.hypot(a[0]-b[0],a[1]-b[1])-s)<1e-10);
  assert.ok(Math.abs(Math.hypot(a[0]-c[0],a[1]-c[1])-s)<1e-10);
  assert.ok(Math.abs((t-b[0])/(c[0]-t)-3)<1e-10);
  assert.equal(result(amc12,22),'130');

  const rad=angle=>angle*Math.PI/180;
  let triangle=[[0,0],[1,0],[Math.cos(rad(59.999)),Math.sin(rad(59.999))]];
  function projection(p,u,v){
    const dx=v[0]-u[0],dy=v[1]-u[1];
    const factor=((p[0]-u[0])*dx+(p[1]-u[1])*dy)/(dx*dx+dy*dy);
    return [u[0]+factor*dx,u[1]+factor*dy];
  }
  const obtuse=pts=>pts.some((p,i)=>{
    const q=pts[(i+1)%3],r=pts[(i+2)%3];
    return (q[0]-p[0])*(r[0]-p[0])+(q[1]-p[1])*(r[1]-p[1])<0;
  });
  for(let n=1;n<=15;n++){
    const feet=triangle.map((p,i)=>projection(p,triangle[(i+1)%3],triangle[(i+2)%3]));
    const [origin,other]=feet,scale=Math.hypot(other[0]-origin[0],other[1]-origin[1]);
    triangle=feet.map(([x,y])=>[(x-origin[0])/scale,(y-origin[1])/scale]);
    assert.equal(obtuse(triangle),n===15,'step '+n);
  }
  assert.equal(result(amc12,25),'15');
});
