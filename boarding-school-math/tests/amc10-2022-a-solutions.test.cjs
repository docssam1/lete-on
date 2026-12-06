const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc10-2022-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const layout=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const result=number=>pack.items[number-1].result;

test('register all 25 solutions against the MAA answer letters and isolate form A',()=>{
  const identity={program:'amc10',year:2022,form:'A'};
  assert.equal(catalog.solutionEntryFor('amc10',2022,'A').url,'./competition/paper-solutions/amc10-2022-a.json');
  assert.notEqual(catalog.solutionEntryFor('amc10',2022,'B').url,catalog.solutionEntryFor('amc10',2022,'A').url);
  assert.notEqual(catalog.solutionEntryFor('amc12',2022,'A').url,catalog.solutionEntryFor('amc10',2022,'A').url);
  assert.deepEqual(layout.validateSolutions(pack,identity,keys).languages,['en','ko','zh-Hans']);
  assert.equal(pack.items.map(item=>item.answer).join(''),'DBEECABDDECACEDDDACEBDBEB');
});

test('independently count valid pairs, recurring decimals, returns and digit strings',()=>{
  function countPairs(small,large){
    if(small===8)return 1;
    return large.reduce((total,next,i)=>total+(next>=2*small?countPairs(small+1,large.filter((_,j)=>j!==i)):0),0);
  }
  assert.equal(result(14),String(countPairs(1,[8,9,10,11,12,13,14])));
  let digitTriples=0;
  for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)for(let c=1;c<=9;c++)
    digitTriples+=Number(27*(100*a+10*b+c)===999*(a+b+c));
  assert.equal(result(17),String(digitTriples));
  let angle=0, moves=0;
  do {angle=(180-(angle+(++moves)%360)+720)%360;} while(angle!==0&&moves<800);
  assert.equal(result(18),String(moves));
  let strings=0;
  for(let n=0;n<5**5;n++){
    const digits=n.toString(5).padStart(5,'0').split('').map(Number);
    strings+=Number([1,2,3,4].every(limit=>digits.filter(digit=>digit<limit).length>=limit));
  }
  assert.equal(result(24),String(strings));
});

test('check area, distances, positive sequences and the minimal lattice arrangement',()=>{
  const width=5+Math.sqrt(7), height=5-Math.sqrt(7);
  assert.ok(Math.abs(Math.hypot(width,height)-8)<1e-12);
  assert.ok(Math.abs(Math.hypot(width-2,height-2)-4*Math.SQRT2)<1e-12);
  assert.ok(Math.abs(width*height-Number(result(10)))<1e-12);
  assert.equal(result(20),String((50-3*11)+7*3**3));
  const x=-15/8, y=Math.sqrt(1-(x+2)**2);
  const h=y+Math.sqrt(4-(x+2/3)**2);
  for(const [vertex,distance] of [[[-2,0],1],[[-2/3,h],2],[[2/3,h],3],[[2,0],4]]){
    assert.ok(Math.abs(Math.hypot(x-vertex[0],y-vertex[1])-distance)<1e-12);
  }
  let first;
  for(let k=1;k<=50;k++){
    const c=Math.sqrt((13*k*k-2*k)/4);
    if(!Number.isInteger(c))continue;
    for(let left=1;left<=Math.min(2*k,c);left++){
      const right=c+1-left;
      if(left*9===27*right*4&&right<=3*k){
        first??=3*k-1+2*k-1+c-1;
      }
    }
  }
  assert.equal(result(25),String(first));
});
