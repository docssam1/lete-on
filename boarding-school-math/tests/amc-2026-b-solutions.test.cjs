const test=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2026-b.json');
const amc12=require('../competition/paper-solutions/amc12-2026-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const library=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const layout=require('../shared/paper-edition-layout');

test('2026 B explains every question in three languages with the original paper identity and key',()=>{
  for(const [i,pack] of [amc10,amc12].entries()){
    const {program,year,form}=pack.paper;
    assert.equal(catalog.solutionEntryFor(program,year,form).url,'./competition/paper-solutions/'+program+'-2026-b.json');
    assert.deepEqual(layout.validateSolutions(pack,pack.paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(pack.items.map(q=>q.answer).join(''),['DDCDBCADDEBDEEDEBCDECCDCA','DCBCCBDBBBBDDBAECECDDACAD'][i]);
    for(const q of pack.items){
      assert.equal(q.sourceUrl,library.problemRoute(program,year,form,q.number));
      assert.equal(q.answer,keys.answerFor(program,year,form,q.number).correctAnswer);
      for(const [locale,version] of Object.entries(q.versions)){
        const copy=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(copy),locale==='ko',program+' '+q.number);
        assert.equal(/\p{Script=Han}/u.test(copy),locale==='zh-Hans',program+' '+q.number);
      }
    }
  }
  const shared=[[2,1],[3,2],[5,3],[6,4],[12,7],[17,11],[19,13],[20,16],[22,17],[24,19],[25,22]];
  for(const [first,second] of shared){
    assert.deepEqual(amc10.items[first-1].versions,amc12.items[second-1].versions);
    assert.notEqual(amc10.items[first-1].sourceUrl,amc12.items[second-1].sourceUrl);
  }
});

test('every 2026 B diagram advances with the corresponding written solution',()=>{
  global.window={};
  try{
    for(const name of ['motion-ink','motion-handwriting','motion-amc10-2026-b','motion-amc12-2026-b','ink-2023-core']){
      require('../prototypes/'+name+'.js');
    }
    for(const [pack,program] of [[amc10,'AMC10'],[amc12,'AMC12']]){
      const boards=window['GFIELDProcess'+program+'B2026'];
      for(const [number,draw] of Object.entries(boards)){
        const total=pack.items[number-1].versions.en.steps.length;
        if(draw.prompt!==undefined)assert.equal(draw.prompt.length,3);
        if(draw.stepCount!==undefined)assert.equal(draw.stepCount,total);
        for(let locale=0;locale<3;locale++){
          let previous=new Set();
          for(let step=1;step<=total;step++){
            const svg=draw(step,1,locale);
            assert.doesNotMatch(svg,/\b(?:NaN|undefined|Infinity)\b/);
            const current=new Set(Array.from(svg.matchAll(/data-mark="([^"]+)"/g),item=>item[1]));
            assert.ok([...current].some(id=>!previous.has(id)),program+' '+number+' stage '+step);
            previous=current;
          }
        }
      }
    }
  }finally{delete global.window;}
});

test('independent enumeration confirms the seating, coin, and lattice path counts',()=>{
  let configurations=new Set([0]),seats=0;
  for(let size=1;size<=5;size++){
    const next=new Set();
    for(const occupied of configurations){
      const free=[0,1,2,3,4].filter(i=>!(occupied&(1<<i)));
      const cost=i=>Number(i>0&&Boolean(occupied&(1<<(i-1))))+Number(i<4&&Boolean(occupied&(1<<(i+1))));
      const min=Math.min(...free.map(cost));
      for(const i of free)if(cost(i)===min)next.add(occupied|(1<<i));
    }
    seats+=next.size;
    configurations=next;
  }
  assert.equal(String(seats),amc10.items[8].result);

  let validTosses=0;
  for(let mask=0;mask<32;mask++){
    let lead=1;
    for(let i=0;i<5&&lead>0;i++)lead+=(mask&(1<<i))?1:-1;
    if(lead>0)validTosses++;
  }
  assert.equal(validTosses,10);
  assert.equal(amc10.items[11].result,'5/16');

  function reach(x,y,visited){
    if(y===0)return 1;
    let count=0;
    for(const [dx,dy] of [[1,0],[0,1],[0,-1]]){
      const a=x+dx,b=y+dy,bit=1<<(5*a+b);
      if(a<=4&&b<=4&&b>=0&&!(visited&bit))count+=reach(a,b,visited|bit);
    }
    return count;
  }
  let paths=0;
  for(let a=0;a<4;a++)paths+=reach(a,1,3<<(5*a));
  assert.equal(String(paths),amc10.items[21].result);
});

test('the card union, remainder and tower count match direct calculations',()=>{
  const a=Math.sqrt(3);
  const polar=(x,y,index)=>{
    const theta=index*Math.PI/6,c=Math.cos(theta),s=Math.sin(theta);
    return [x*c-y*s,x*s+y*c];
  };
  const border=Array.from({length:12},(_,i)=>[polar(a,1,i),polar(1,2-1/a,i)]).flat();
  const area=border.reduce((sum,[x,y],i)=>{
    const [u,v]=border[(i+1)%border.length];
    return sum+x*v-y*u;
  },0)/2;
  assert.ok(Math.abs(area-(20*a-24))<1e-12);
  assert.equal(amc10.items[24].result,'20√3 − 24');

  assert.equal(String((2n**200n-1n)%1000n),amc12.items[22].result);
  function directTowers(n){
    let total=1;
    for(let base=2;base*base<=n;base++){
      let power=base*base,exponent=2;
      while(power<n){power*=base;exponent++;}
      if(power===n)total+=directTowers(exponent);
    }
    return total;
  }
  const divisorExponents=Array.from({length:13},(_,i)=>2**(i+1));
  assert.equal(String(1+divisorExponents.reduce((sum,exponent)=>sum+directTowers(exponent),0)),amc12.items[24].result);
});
