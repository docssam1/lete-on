const test=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2025-b.json');
const amc12=require('../competition/paper-solutions/amc12-2025-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const library=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const layout=require('../shared/paper-edition-layout');

test('both 2025 B sets have three reviewed explanations per question and match the exact paper and key',()=>{
  for(const [i,pack] of [amc10,amc12].entries()){
    const {program,year,form}=pack.paper;
    assert.equal(catalog.solutionEntryFor(program,year,form).url,'./competition/paper-solutions/'+program+'-2025-b.json');
    assert.deepEqual(layout.validateSolutions(pack,pack.paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(pack.items.map(q=>q.answer).join(''),['BDDACCCCCABCACDDBDDACACEB','BDDAECCCCACCDBDBCDCECCEDE'][i]);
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
  const shared=[[1,1],[2,2],[4,4],[8,6],[13,10],[14,11],[16,13],[17,14],[19,15],[21,17],[23,19],[24,20]];
  for(const [first,second] of shared){
    assert.deepEqual(amc10.items[first-1].versions,amc12.items[second-1].versions);
    assert.notEqual(amc10.items[first-1].sourceUrl,amc12.items[second-1].sourceUrl);
  }
});

test('enumeration confirms the sector pairings, grid colourings and reflected corner',()=>{
  const grid=new Set();
  const adjacency=Array.from({length:9},(_,i)=>Array.from({length:9},(_,n)=>n).filter(n=>
    Math.abs(n%3-i%3)+Math.abs(Math.floor(n/3)-Math.floor(i/3))===1));
  for(let n=0;n<3**9;n++){
    const cells=Array.from({length:9},(_,i)=>Math.floor(n/3**i)%3);
    if(!cells.every((color,i)=>adjacency[i].some(j=>cells[j]===(color+1)%3)))continue;
    const transforms=[];
    for(const reflect of [false,true])for(let turns=0;turns<4;turns++){
      const colours=cells.map((_,i)=>{
        let x=i%3,y=Math.floor(i/3);
        if(reflect)x=2-x;
        for(let j=0;j<turns;j++)[x,y]=[2-y,x];
        return cells[3*y+x];
      });
      transforms.push(colours.join(''));
    }
    grid.add(transforms.sort()[0]);
  }
  assert.equal(String(grid.size),amc10.items[20].result);
  assert.equal(String(grid.size),amc12.items[16].result);

  let rings=0;
  for(let n=0;n<3**6;n++){
    const sectors=Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3);
    if([0,1,2].some(color=>sectors.filter(s=>s===color).length!==2))continue;
    if(sectors.every((s,i)=>s!==sectors[(i+1)%6]))rings++;
  }
  assert.equal(String(rings),amc10.items[15].result);

  const corner=Array.from({length:25},(_,i)=>i+1).find(a=>(10+18*a)%25===0);
  assert.deepEqual([corner,(10+18*corner)/25],[5,4]);
  assert.equal(amc10.items[24].result,'B');
});

test('root brackets and rotated circle distances independently match the last two AMC 12 answers',()=>{
  const log=x=>Math.log(x)/Math.log(20);
  const difference=x=>Math.sin(20*Math.PI*x)-log(x);
  // A quarter-wave subdivision gives each possible crossing a separate bracket.
  let crossings=0;
  const signs=Array.from({length:799},(_,i)=>{
    const x=(i+2)/40;
    return x===1?0:Math.sign(difference(x));
  });
  for(let i=0;i<signs.length;i++){
    if(signs[i]===0)crossings++;
    else if(i>0&&signs[i]*signs[i-1]<0)crossings++;
  }
  assert.equal(String(crossings),amc12.items[23].result);

  const vertices=[[.5,Math.sqrt(3)/2],[1,-Math.sqrt(3)],[3,0]];
  const distanceSquared=([x,y],[u,v])=>(x-u)**2+(y-v)**2;
  const near=(a,b)=>Math.abs(a-b)<1e-12;
  assert.ok(vertices.every((p,i)=>near(distanceSquared(p,[0,0]),(i+1)**2)));
  assert.ok(vertices.every((p,i)=>near(distanceSquared(p,vertices[(i+1)%3]),Number(amc12.items[24].result))));
});

test('every 2025 B board advances the published mathematical steps in each language',()=>{
  global.window={};
  try{
    for(const name of ['motion-ink','motion-handwriting','motion-amc10-2025-b','motion-amc12-2025-b','ink-2023-core']){
      require('../prototypes/'+name+'.js');
    }
    assert.match(window.GFIELDHandwriting.write(25,25,['.'],1),/<path /);
    for(const [pack,program] of [[amc10,'AMC10'],[amc12,'AMC12']]){
      const boards=window['GFIELDProcess'+program+'B2025'];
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
