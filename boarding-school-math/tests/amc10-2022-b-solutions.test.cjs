const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc10-2022-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=number=>pack.items[number-1].result;

test('2022 AMC 10 B solution set matches every original problem and answer',()=>{
  const {paper,items}=pack;
  assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(item=>item.answer).join(''),'ADDABABBDDBCEBDDCBCDEECBA');
  assert.equal(catalog.solutionEntryFor('amc10',2022,'B').url,'./competition/paper-solutions/amc10-2022-b.json');
  for(const item of items){
    assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
    for(const [locale,version] of Object.entries(item.versions)){
      const s=[version.title,...version.steps,version.check].join(' ');
      assert.equal(/[가-힣]/u.test(s),locale==='ko',String(item.number));
      assert.equal(/[\u3400-\u9FFF]/u.test(s),locale==='zh-Hans',String(item.number));
    }
  }
});

test('verify the shaded area and the inscribed angle from the original configurations',()=>{
  const shaded=[[4,0],[1,4],[29/4,4],[8,3]];
  const area=Math.abs(shaded.reduce((sum,[x,y],i)=>{
    const [nextX,nextY]=shaded[(i+1)%shaded.length];
    return sum+x*nextY-y*nextX;
  },0))/2;
  assert.equal(area,125/8);
  assert.equal(result(16),'125/8');
  const theta=46*Math.PI/180,[dx,dy]=[Math.cos(theta),Math.sin(theta)];
  const b=[1+dx,dy],c=[dx,dy],a=[1,0],e=[dx/2,dy/2];
  const dir=[b[0]-e[0],b[1]-e[1]];
  const t=((a[0]-e[0])*dir[0]+(a[1]-e[1])*dir[1])/(dir[0]**2+dir[1]**2);
  assert.ok(t>0&&t<1);
  const f=e.map((x,i)=>x+t*dir[i]);
  const [fx,fy]=c.map((x,i)=>x-f[i]);
  const cosine=(fx*dir[0]+fy*dir[1])/(Math.hypot(fx,fy)*Math.hypot(...dir));
  assert.ok(Math.abs(Math.acos(cosine)*180/Math.PI-113)<1e-12);
  assert.equal(result(20),'113°');
});

test('enumerate all binary matrices and all initial inner grid patterns',()=>{
  let singular=0;
  for(let mask=0;mask<512;mask++){
    const [a,b,c,d,e,f,g,h,i]=Array.from({length:9},(_,k)=>(mask>>k)&1);
    if(a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)===0)singular++;
  }
  assert.equal(result(18),String(singular));
  const byInitialCount=new Map();
  const inner=Array.from({length:9},(_,i)=>[i%3+1,Math.floor(i/3)+1]);
  const whole=Array.from({length:25},(_,i)=>[i%5,Math.floor(i/5)]);
  for(let mask=0;mask<512;mask++){
    const selected=inner.filter((_,i)=>mask&(1<<i));
    const next=whole.filter(([x,y])=>{
      const live=selected.some(([a,b])=>a===x&&b===y);
      const neighbours=selected.filter(([a,b])=>Math.max(Math.abs(a-x),Math.abs(b-y))===1).length;
      return neighbours===3||(live&&neighbours===2);
    });
    if(next.length===1&&next[0][0]===2&&next[0][1]===2)byInitialCount.set(selected.length,(byInitialCount.get(selected.length)??0)+1);
  }
  assert.deepEqual([...byInitialCount],[[3,22]]);
  assert.equal(result(19),String(byInitialCount.get(3)));
});

test('verify each tangent centre, the extremal piecewise function and the final bits',()=>{
  let areaCoefficient=0;
  for(const [r,d] of [[3,5],[5,3]])for(const sign of [-1,1]){
    const thirdDistance=r+sign*Math.sqrt(3);
    const x=(d*d+25-thirdDistance**2)/10;
    const square=d*d-x*x;
    assert.ok(square>0);
    for(const y of [-Math.sqrt(square),Math.sqrt(square)]){
      assert.ok(Math.abs(Math.hypot(x,y)-d)<1e-12);
      assert.ok(Math.abs(Math.abs(Math.hypot(x-5,y)-r)-Math.sqrt(3))<1e-12);
      areaCoefficient+=r*r;
    }
  }
  assert.equal(result(22),areaCoefficient+'π');
  const points=[[0,0],[100,50],[300,50],[400,0],[800,100],[900,50]];
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i],[px,py]=points[i-1];
    assert.ok(Math.abs((y-py)/(x-px))<=.5);
  }
  const values=new Map(points);
  assert.equal(values.get(300),values.get(900));
  assert.equal(result(24),String(values.get(values.get(800))-values.get(values.get(400))));
  let prefix=0n;
  for(let k=0n;k<2023n;k++){
    const bit=1n<<k;
    if((7n*prefix-1n)&bit)prefix|=bit;
  }
  assert.equal((7n*prefix-1n)%(1n<<2023n),0n);
  assert.equal(result(25),String((prefix>>2019n)&15n));
});
