const {test}=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2021-a.json');
const amc12=require('../competition/paper-solutions/amc12-2021-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');
const result=(pack,n)=>pack.items[n-1].result;

test('2021 spring A solutions match all 50 original question links and answer letters',()=>{
  const expected=['DCDDBADEDCEECACCDEEDCBDDE','BDDDECDCCECABEDCDECBADDDE'];
  for(const [i,pack] of [amc10,amc12].entries()){
    const {paper,items}=pack;
    assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(items.map(item=>item.answer).join(''),expected[i]);
    assert.equal(catalog.solutionEntryFor(paper.program,paper.year,paper.form).url,'./competition/paper-solutions/'+paper.program+'-2021-a.json');
    assert.notEqual(catalog.solutionEntryFor(paper.program,paper.year,'C')?.url,catalog.solutionEntryFor(paper.program,paper.year,'A').url);
    for(const item of items){
      assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
      for(const [locale,version] of Object.entries(item.versions)){
        const s=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(s),locale==='ko',String(item.number));
        assert.equal(/[\u3400-\u9FFF]/u.test(s),locale==='zh-Hans',String(item.number));
      }
    }
  }
  for(const [from,to] of [[3,3],[7,4],[8,5],[9,7],[10,9],[12,10],[14,12],[16,16],[17,17],[18,18],[23,23]]){
    assert.deepEqual(amc10.items[from-1].versions,amc12.items[to-1].versions);
    assert.notEqual(amc10.items[from-1].sourceUrl,amc12.items[to-1].sourceUrl);
  }
});

test('verify both shared cone rises and the three right edges independently',()=>{
  const initial=Math.PI*3**2*20/3;
  const next=initial+4*Math.PI/3;
  const height=(radius,start)=>Math.cbrt(3*next/(Math.PI*(radius/start)**2));
  assert.ok(Math.abs((height(3,20)-20)/(height(6,5)-5)-4)<1e-10);
  assert.equal(result(amc10,12),'4 : 1');
  assert.equal(result(amc12,10),'4 : 1');
  assert.equal(2*3*4/6,Number(result(amc10,13)));
});

test('verify every frog path and chip arrangement without using the worked cases',()=>{
  const moves=[[1,0],[-1,0],[0,1],[0,-1]];
  let arrivals=0;
  for(let options=0;options<4**4;options++){
    let x=1,y=1;
    for(let i=0;i<4;i++){
      const [dx,dy]=moves[(options>>(2*i))&3];
      x=(x+dx+3)%3;
      y=(y+dy+3)%3;
      if(x!==1&&y!==1){arrivals++;break;}
    }
  }
  assert.equal(arrivals/4**4,25/32);
  assert.equal(result(amc10,23),'25/32');
  assert.equal(result(amc12,23),'25/32');
  let arrangements=0;
  for(let code=0;code<3**9;code++){
    const cells=Array.from({length:9},(_,i)=>Math.floor(code/3**i)%3);
    if([0,1,2].some(colour=>cells.filter(cell=>cell===colour).length!==3))continue;
    if(cells.every((colour,i)=>(i%3===2||colour!==cells[i+1])&&(i>=6||colour!==cells[i+3])))arrangements++;
  }
  assert.equal(arrangements,Number(result(amc10,25)));
});

test('verify the two-circle coordinates and the common chord height',()=>{
  const p=[-4,0],centre=[-4,3],m=[-5.2,3.9],half=3*Math.sqrt(3)/2;
  const q=[m[0]-.6*half,m[1]-.8*half],r=[m[0]+.6*half,m[1]+.8*half];
  for(const [x,y] of [q,r]){
    assert.ok(y>0);
    assert.ok(Math.abs(Math.hypot(x,y)-7)<1e-10);
    assert.ok(Math.abs(Math.hypot(x-centre[0],y-centre[1])-3)<1e-10);
  }
  const height=(m[0]-p[0])*(-.8)+(m[1]-p[1])*.6;
  assert.ok(Math.abs(height-33/10)<1e-10);
  assert.ok(Math.abs(2*half*height/2-99*Math.sqrt(3)/20)<1e-10);
  assert.equal(result(amc12,24),'122');
});
