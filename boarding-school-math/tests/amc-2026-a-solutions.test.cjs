const test=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2026-a.json');
const amc12=require('../competition/paper-solutions/amc12-2026-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const library=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const layout=require('../shared/paper-edition-layout');

test('2026 A explains every question in three languages with the original paper identity and key',()=>{
  for(const [i,pack] of [amc10,amc12].entries()){
    const {program,year,form}=pack.paper;
    assert.equal(catalog.solutionEntryFor(program,year,form).url,'./competition/paper-solutions/'+program+'-2026-a.json');
    assert.deepEqual(layout.validateSolutions(pack,pack.paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(pack.items.map(q=>q.answer).join(''),['BADACAACDCDDCBBDCDCCCADDB','ADACACACEBDECCACADDDDCDDB'][i]);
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
  const shared=[[2,1],[3,2],[4,3],[5,4],[7,5],[10,6],[15,10],[16,11],[21,16],[22,17],[24,20]];
  for(const [first,second] of shared){
    assert.deepEqual(amc10.items[first-1].versions,amc12.items[second-1].versions);
    assert.notEqual(amc10.items[first-1].sourceUrl,amc12.items[second-1].sourceUrl);
  }
});

test('enumeration confirms the grid partitions, consecutive-integer counts, and room schedule',()=>{
  const isAdjacent=(i,j)=>Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))===1;
  const boards=[];
  function tile(remaining,pieces){
    if(!remaining.length){boards.push(pieces);return;}
    const a=remaining[0];
    for(let i=1;i<remaining.length;i++)for(let j=i+1;j<remaining.length;j++){
      const cells=[a,remaining[i],remaining[j]];
      if(cells.some(c=>!cells.some(d=>isAdjacent(c,d))))continue;
      tile(remaining.filter(c=>!cells.includes(c)),[...pieces,cells]);
    }
  }
  tile(Array.from({length:9},(_,i)=>i),[]);
  const xs=new Set([0,2,3,4]);
  const wins=boards.filter(board=>board.filter(piece=>piece.filter(c=>xs.has(c)).length>=2).length>=2);
  assert.deepEqual([wins.length,boards.length],[4,10]);
  assert.equal(amc10.items[20].result,'2/5');

  const pairs=new Set();
  for(let start=0;start<6;start++){
    let twos=0,threes=0;
    for(let n=start;n<start+202;n++){
      if(n%2===0)twos++;
      if(n%3===0)threes++;
      if(twos<=100&&threes<=100)pairs.add(twos+','+threes);
    }
  }
  assert.equal(String(pairs.size),amc10.items[22].result);

  const days=Number(amc10.items[24].result);
  const rooms=Array.from({length:20},(_,i)=>i+1);
  const omitted=rooms.flatMap(room=>Array(room-1).fill(room));
  for(let day=0;day<days;day++){
    const first=omitted[day],second=omitted[day+days];
    assert.notEqual(first,second);
    for(let i=0;i<20;i++)if(i+1!==first&&i+1!==second)rooms[i]++;
  }
  assert.deepEqual(rooms,Array(20).fill(96));
  assert.ok(210+18*(days-1)>20*days);
});

test('the least modulus and the two tangent circles match independent calculations',()=>{
  const answers=amc12.items;
  // Checking all smaller moduli keeps the minimality claim under regression.
  const threshold=50;
  let least;
  for(let m=2;least===undefined;m++){
    let roots=0;
    for(let x=1;x<m;x++)if((x*x-1)%m===0&&++roots===threshold){least=m;break;}
  }
  assert.equal(least,9240);
  assert.equal(String(String(least).split('').reduce((sum,d)=>sum+Number(d),0)),answers[24].result);
  const r=14-4*Math.sqrt(10),s=26-8*Math.sqrt(10),h=3*r;
  const near=(a,b)=>Math.abs(a-b)<1e-10;
  assert.ok(near(Math.hypot(4-r-s,s-r),r+s));
  assert.ok(near((4*h-3*r-4*r)/5,r));
  assert.ok(near((4*h-3*(4-s)-4*s)/5,s));
  assert.equal(answers[23].result,'62');
});

test('every 2026 A diagram advances with the corresponding written solution',()=>{
  global.window={};
  try{
    for(const name of ['motion-ink','motion-handwriting','motion-amc10-2026-a','motion-amc12-2026-a','ink-2023-core']){
      require('../prototypes/'+name+'.js');
    }
    for(const [pack,program] of [[amc10,'AMC10'],[amc12,'AMC12']]){
      const boards=window['GFIELDProcess'+program+'A2026'];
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
