const {test}=require('node:test');
const assert=require('node:assert/strict');
const data=require('../competition/paper-solutions/amc8-2019.json');
const keys=require('../competition/amc-original-answer-key-reference');
const layout=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');

const result=(number,value)=>assert.equal(data.items[number-1].result,String(value),'Q'+number);

test('2019 uses the original key and all three study languages, with every question in order',()=>{
  assert.deepEqual(layout.validateSolutions(data,data.paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(catalog.solutionEntryFor('amc8',2019,'').url,'./competition/paper-solutions/amc8-2019.json');
  assert.equal(catalog.entryFor('amc8',2019,''),null);
  for(const question of data.items) {
    assert.equal(new Set(Object.values(question.versions).map(version=>version.steps.length)).size,1);
  }
});

test('recompute the readings, conditional probability and geometric areas',()=>{
  result(2,3*5*(5+5));
  result(4,24*Math.sqrt((52/4)**2-(24/2)**2));
  let symmetry=0;
  for(let r=-4;r<=4;r++)for(let c=-4;c<=4;c++){
    if((r||c)&&(!r||!c||Math.abs(r)===Math.abs(c)))symmetry++;
  }
  result(6,(symmetry/16)+'/'+(80/16));
  result(11,93-54);
  assert.equal(35*2/5,14);
  result(15,(14/2)+'/'+(50/2));
  result(21,(4-(-4))*(5-1)/2);

  // Choose an affine model with area 360. Compute the line intersection directly.
  const A=[0,24],B=[0,0],C=[30,0];
  const D=[(2*A[0]+C[0])/3,(2*A[1]+C[1])/3];
  const E=[(B[0]+D[0])/2,(B[1]+D[1])/2];
  const t=-A[1]/(E[1]-A[1]);
  const F=[A[0]+t*(E[0]-A[0]),0];
  result(24,Math.abs(E[0]*F[1]-E[1]*F[0])/2);
});

test('enumerate the passable coupon schedules, palindromic addends, die rolls and apple shares',()=>{
  const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  assert.deepEqual(weekdays.filter((_,start)=>
    Array.from({length:6},(_,i)=>(start+10*i)%7).every(day=>day!==6)),['Wednesday']);

  const sums=[];
  for(let a=1;a<=9;a++)for(let b=a+1;b<=9;b++)for(let c=b+1;c<=9;c++){
    const n=11*(a+b+c),s=String(n);
    if(n>=100&&s[0]!==s[2])sums.push(n);
  }
  const least=Math.min(...sums);
  result(13,String(least).split('').reduce((sum,digit)=>sum+Number(digit),0));

  let even=0;
  const faces=[1,2,3,5,7,8];
  for(const a of faces)for(const b of faces)if((a+b)%2===0)even++;
  result(18,(even/4)+'/'+(36/4));

  let arrangements=0;
  for(let a=2;a<=20;a++)for(let b=2;b<=20;b++)if(24-a-b>=2)arrangements++;
  result(25,arrangements);
});
