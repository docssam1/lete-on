const {test}=require('node:test');
const assert=require('node:assert/strict');
const amc10=require('../competition/paper-solutions/amc10-2019-b.json');
const amc12=require('../competition/paper-solutions/amc12-2019-b.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const catalog=require('../competition/paper-edition-catalog');
const {validateSolutions}=require('../shared/paper-edition-layout');

const result=(pack,n)=>pack.items[n-1].result;

test('2019 B links all three languages to the corresponding exam and checked answer',()=>{
  const official=['DEBAECBBAAACACAACCCEBBCCC','DEECBAAABEDDCCEADCBCBCCCC'];
  for(const [index,pack] of [amc10,amc12].entries()){
    const {paper,items}=pack;
    assert.deepEqual(validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
    assert.equal(items.map(item=>item.answer).join(''),official[index]);
    const entry=catalog.solutionEntryFor(paper.program,paper.year,paper.form);
    assert.equal(entry.url,'./competition/paper-solutions/'+paper.program+'-2019-b.json');
    for(const item of items){
      assert.equal(item.sourceUrl,originals.problemRoute(paper.program,2019,'B',item.number));
      for(const [locale,version] of Object.entries(item.versions)){
        const content=[version.title,...version.steps,version.check].join(' ');
        assert.equal(/[가-힣]/u.test(content),locale==='ko',String(item.number));
        assert.equal(/\p{Script=Han}/u.test(content),locale==='zh-Hans',String(item.number));
      }
    }
  }
  const matching=[[1,1],[2,2],[6,4],[7,5],[10,6],[13,7],[17,13],[19,14],[20,15],[22,19],[23,20],[24,22],[25,23]];
  for(const [x,y] of matching){
    assert.deepEqual(amc10.items[x-1].versions,amc12.items[y-1].versions);
    assert.notEqual(amc10.items[x-1].sourceUrl,amc12.items[y-1].sourceUrl);
  }
});

test('road routes, lily-pad survival and binary sequences match independent enumeration',()=>{
  const roads=[];
  for(let i=0;i<12;i++){
    if(i%4!==3)roads.push([i,i+1]);
    if(i<8)roads.push([i,i+4]);
  }
  const adjacency=Array.from({length:12},()=>[]);
  roads.forEach(([a,b],index)=>{
    adjacency[a].push([b,1<<index]);
    adjacency[b].push([a,1<<index]);
  });
  function trails(city,used,depth){
    if(depth===13)return Number(city===11);
    return adjacency[city].reduce((n,[to,edge])=>n+((used&edge)?0:trails(to,used|edge,depth+1)),0);
  }
  assert.equal(String(trails(0,0,0)),result(amc12,10));

  function routesWithWeights(pad,probability){
    if(pad===3||pad===6||pad>10)return 0;
    if(pad===10)return probability;
    return routesWithWeights(pad+1,probability/2)+routesWithWeights(pad+2,probability/2);
  }
  assert.equal(routesWithWeights(0,1),15/256);
  assert.equal(result(amc12,16),'15/256');

  let binary=0;
  for(let i=0;i<2**17;i++){
    const sequence='0'+i.toString(2).padStart(17,'0')+'0';
    if(!sequence.includes('00')&&!sequence.includes('111'))binary++;
  }
  assert.equal(String(binary),result(amc10,25));
  assert.equal(String(binary),result(amc12,23));
});

test('semicircle areas and both endpoint angle calculations agree with the original geometry',()=>{
  const squareRoot=Math.sqrt;
  const width=y=>2*squareRoot(4-(1-y)**2);
  const semicircle=y=>squareRoot(Math.max(0,1-y*y));
  let shadedArea=0;
  const slices=20000;
  for(let i=0;i<slices;i++){
    const y=-1+(i+.5)*4/slices;
    let visible=width(y);
    if(y>=0&&y<=1){
      const radius=semicircle(y),left=-visible/2,right=visible/2;
      visible-=[-2,0,2].reduce((covered,c)=>covered+Math.max(0,Math.min(right,c+radius)-Math.max(left,c-radius)),0);
    }
    shadedArea+=visible*4/slices;
  }
  assert.ok(Math.abs(shadedArea-(7*Math.PI/3-squareRoot(3)+4))<1e-5);
  assert.equal(result(amc10,20),'17');
  assert.equal(result(amc12,15),'17');
  const actualAngle=Math.atan2(1+1/(2*squareRoot(2)),-1+1/(2*squareRoot(2)));
  assert.ok(Math.abs(Math.sin(2*(Math.PI-actualAngle))-7/9)<1e-12);
  assert.equal(result(amc12,12),'7/9');
  const area=angle=>squareRoot(3)/4*(40-24*Math.cos(angle))+6*Math.sin(angle);
  let max=0;
  for(let i=0;i<=180;i++)max=Math.max(max,area(i*Math.PI/180));
  assert.ok(Math.abs(max-(12+10*squareRoot(3)))<1e-12);
  assert.equal(result(amc12,25),'12 + 10√3');
});

test('each 2019 B illustrated solution has a marked diagram throughout its steps',()=>{
  global.window={};
  try{
    for(const name of ['motion-ink','motion-handwriting','motion-amc10-2019-b','motion-amc12-2019-b']){
      require('../prototypes/'+name+'.js');
    }
    for(const [pack,program] of [[amc10,'AMC10'],[amc12,'AMC12']]){
      const boards=window['GFIELDProcess'+program+'B2019'];
      for(const [number,board] of Object.entries(boards)){
        assert.equal(board.prompt.length,3);
        const stages=pack.items[number-1].versions.en.steps.length;
        for(let i=0;i<3;i++){
          let previousMarks=new Set();
          for(let stage=1;stage<=stages;stage++){
            const svg=board(stage,1,i);
            assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
            const currentMarks=new Set([...svg.matchAll(/data-mark="([^"]+)"/g)].map(([,name])=>name));
            assert.ok([...currentMarks].some(mark=>!previousMarks.has(mark)),program+' '+number+' stage '+stage);
            previousMarks=currentMarks;
          }
        }
      }
    }
  }finally{delete global.window;}
});
