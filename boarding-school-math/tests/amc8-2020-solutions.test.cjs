const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('../competition/paper-solutions/amc8-2020.json');
const keys = require('../competition/amc-original-answer-key-reference');
const layout = require('../shared/paper-edition-layout');
const catalog = require('../competition/paper-edition-catalog');

const result = (number,value) => assert.equal(data.items[number-1].result,String(value),'Q'+number);

test('2020 has a complete solution set in all three languages on the exact original key',()=>{
  assert.deepEqual(layout.validateSolutions(data,data.paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(catalog.solutionEntryFor('amc8',2020,'').url,'./competition/paper-solutions/amc8-2020.json');
  assert.equal(catalog.entryFor('amc8',2020,''),null);
  for(const question of data.items) {
    assert.equal(new Set(Object.values(question.versions).map(version=>version.steps.length)).size,1);
  }
});

test('enumerate the iced cube pieces, chessboard paths, reverse-machine inputs and award allocations',()=>{
  let icedPieces=0;
  for(let x=0;x<4;x++) for(let y=0;y<4;y++) for(let z=0;z<4;z++) {
    const icedFaces=Number(x===0||x===3)+Number(y===0||y===3)+Number(z===3);
    if(icedFaces===2)icedPieces++;
  }
  result(9,icedPieces);

  let paths=0;
  for(let mask=0;mask<128;mask++) {
    let col=5, onBoard=true;
    for(let step=0;step<7;step++) {
      col+=mask&(1<<step)?1:-1;
      onBoard&&=col>=0&&col<8;
    }
    if(onBoard&&col===6)paths++;
  }
  result(21,paths);

  const returns=[];
  for(let n=1;n<=64;n++) {
    let x=n;
    for(let step=0;step<6;step++)x=x%2?3*x+1:x/2;
    if(x===1)returns.push(n);
  }
  assert.deepEqual(returns,[1,8,10,64]);
  result(22,returns.reduce((sum,n)=>sum+n,0));

  let awards=0;
  for(let code=0;code<3**5;code++) {
    const students=new Set(Array.from({length:5},(_,i)=>Math.floor(code/3**i)%3));
    if(students.size===3)awards++;
  }
  result(23,awards);
});

test('recompute the main measures and unit conversions from the original values',()=>{
  result(4,1+[1,2,3].reduce((sum,ring)=>sum+6*ring,0));
  result(11,6*60/10-6*60/30);
  result(18,16*Math.sqrt(17**2-8**2));
  const heights=[22,11,22,44,22];
  result(20,heights.reduce((sum,n)=>sum+n,0)/5);
  const tileSize=25;
  const borderSize=6;
  assert.equal((24*tileSize/(24*tileSize+25*borderSize))**2,.8**2);
  result(24,borderSize+'/'+tileSize);
  result(25,(3322-2020)/2);
});
