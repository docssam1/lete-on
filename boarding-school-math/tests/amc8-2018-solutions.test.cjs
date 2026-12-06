const {test}=require('node:test');
const assert=require('node:assert/strict');
const data=require('../competition/paper-solutions/amc8-2018.json');
const keys=require('../competition/amc-original-answer-key-reference');
const layout=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const originals=require('../competition/amc-original-paper-library');

const result=(number,value)=>assert.equal(data.items[number-1].result,String(value),'Q'+number);

test('all eight AMC 8 papers have 25 validated solutions in all three languages',()=>{
  const years=originals.studyYearsFor('amc8');
  assert.equal(years.length,8);
  for(const year of years){
    const entry=catalog.solutionEntryFor('amc8',year,'');
    assert.equal(entry.url,'./competition/paper-solutions/amc8-'+year+'.json');
    const solutions=require('../competition/paper-solutions/amc8-'+year+'.json');
    assert.deepEqual(layout.validateSolutions(solutions,{program:'amc8',year,form:''},keys).languages,['en','ko','zh-Hans']);
    assert.equal(solutions.items.length,25);
  }
  assert.equal(catalog.entryFor('amc8',2018,''),null);
});

test('independently simulate the circle, seating pairs and sign pyramid',()=>{
  const ring=['Arn','Bob','Cyd','Dan','Eve','Fon'];
  let current=0;
  for(let number=1;ring.length>1;number++){
    if(number%7===0||String(number).includes('7'))ring.splice(current,1);
    else current++;
    current%=ring.length;
  }
  result(3,ring[0]);
  const seats=Array.from({length:6},(_,i)=>[Math.floor(i/3),i%3]);
  let adjacent=0,total=0;
  for(let i=0;i<seats.length;i++)for(let j=i+1;j<seats.length;j++){
    total++;
    const distance=Math.abs(seats[i][0]-seats[j][0])+Math.abs(seats[i][1]-seats[j][1]);
    adjacent+=Number(distance===1);
  }
  result(11,adjacent+'/'+total);
  let positive=0;
  for(let mask=0;mask<16;mask++){
    let row=Array.from({length:4},(_,i)=>!!(mask&(1<<i)));
    while(row.length>1)row=row.slice(1).map((bit,i)=>bit===row[i]);
    positive+=Number(row[0]);
  }
  result(19,positive);
});

test('check the possible test scores, digit product, area ratios and powers',()=>{
  const scores=Array.from({length:101},(_,i)=>i).map(n=>410-4*n).filter((last,n)=>last>n&&last<=100);
  result(13,scores.length);
  let largest=99999;
  while(String(largest).split('').reduce((product,digit)=>product*Number(digit),1)!==120)largest--;
  result(14,String(largest).split('').reduce((sum,digit)=>sum+Number(digit),0));
  let divisors=0;
  for(let i=1;i<=23232;i++)divisors+=Number(23232%i===0);
  result(18,divisors);
  let matches=0;
  for(let n=100;n<=999;n++)matches+=Number(n%6===2&&n%9===5&&n%11===7);
  result(21,matches);
  result(22,45*12/5);
  let triangles=0,favourable=0;
  for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)for(let c=b+1;c<8;c++){
    triangles++;
    favourable+=Number(b-a===1||c-b===1||c-a===7);
  }
  result(23,(favourable/8)+'/'+(triangles/8));
  let cubes=0;
  for(let n=1;n**3<=2**18+1;n++)cubes+=Number(n**3>=2**8+1);
  result(25,cubes);
});
