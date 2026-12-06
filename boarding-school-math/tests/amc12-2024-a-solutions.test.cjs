const {test}=require('node:test');
const assert=require('node:assert/strict');
const pack=require('../competition/paper-solutions/amc12-2024-a.json');
const keys=require('../competition/amc-original-answer-key-reference');
const originals=require('../competition/amc-original-paper-library');
const layout=require('../shared/paper-edition-layout');
const catalog=require('../competition/paper-edition-catalog');
const result=number=>pack.items[number-1].result;

test('2024 AMC 12 A solutions follow the administered test order in all three languages',()=>{
  const {paper,items}=pack;
  assert.deepEqual(layout.validateSolutions(pack,paper,keys).languages,['en','ko','zh-Hans']);
  assert.equal(items.map(item=>item.answer).join(''),'ABBDDBDAECDEDCDCDADDBCBDB');
  assert.equal(catalog.solutionEntryFor('amc12',2024,'A').url,'./competition/paper-solutions/amc12-2024-a.json');
  assert.notEqual(catalog.solutionEntryFor('amc12',2024,'B').url,catalog.solutionEntryFor('amc12',2024,'A').url);
  // Several moved items have the same option letter. Check their actual results and source identity.
  assert.deepEqual(items.map(item=>item.result),[
    '2','246','21','23','7','3','2024','0','8','π/2 − 2α','20','21','(0, 1/2)','29',
    '125','389','276','6','39/7','(3/4, 7/8]','338551','146','68','15√7','1292'
  ]);
  for(const item of items)assert.equal(item.sourceUrl,originals.problemRoute(paper.program,paper.year,paper.form,item.number));
});

test('calculate the base divisibility, geometric progression, card orientations, and sequence sum separately',()=>{
  let bases=0;
  for(let b=5;b<2024;b++)bases+=Number((2*b**3+2*b+4)%16===0);
  assert.equal(bases,758);
  let smallest=Infinity;
  for(let a=1;a<720;a++)if((720*720)%a===0)smallest=Math.min(smallest,720*720/a);
  assert.equal(smallest,768);
  const angle=2*Math.atan(1/(2+Math.sqrt(3)));
  let cards=2;
  while(Math.abs(Math.sin((cards*angle)-Math.PI))>1e-12&&cards<12)cards++;
  assert.equal(result(18),String(cards));
  let term=2, squareSum=4;
  for(let n=2;n<=100;n++){
    term=1+(n-1)*(term+1)/n;
    squareSum+=term**2;
  }
  assert.equal(result(21),String(Math.floor(squareSum)));
  const t=[1,3,5,7].map(k=>Math.tan(k*Math.PI/16)**2);
  assert.ok(Math.abs(t[0]*t[1]+t[0]*t[2]+t[1]*t[3]+t[2]*t[3]-Number(result(23)))<1e-11);
});

test('model the grid loops independently as boundaries of selected cells',()=>{
  const columns=Array(8).fill(0), middles=column=>(column>>1)&1;
  function hasOneEdge(left,current,right){
    const mid=middles(current);
    return (mid^middles(left))+(mid^middles(right))+(mid^(current&1))+(mid^((current>>2)&1))===1;
  }
  function oneLoop(){
    const vertices=new Map();
    const connect=(a,b)=>{
      if(!vertices.has(a))vertices.set(a,[]);
      if(!vertices.has(b))vertices.set(b,[]);
      vertices.get(a).push(b);
      vertices.get(b).push(a);
    };
    const vertex=(x,y)=>9*y+x;
    const filled=(x,y)=>x>=0&&x<8&&y>=0&&y<3?(columns[x]>>y)&1:0;
    for(let x=0;x<9;x++)for(let y=0;y<4;y++){
      if(x<8&&filled(x,y-1)!==filled(x,y))connect(vertex(x,y),vertex(x+1,y));
      if(y<3&&filled(x-1,y)!==filled(x,y))connect(vertex(x,y),vertex(x,y+1));
    }
    if(Array.from(vertices.values()).some(neighbours=>neighbours.length!==2))return false;
    const start=vertices.keys().next().value;
    if(start===undefined)return false;
    const seen=new Set([start]), pending=[start];
    while(pending.length)for(const next of vertices.get(pending.pop())){
      if(!seen.has(next)){seen.add(next);pending.push(next);}
    }
    return seen.size===vertices.size;
  }
  function count(col){
    if(col===8)return Number(hasOneEdge(columns[6],columns[7],0)&&oneLoop());
    let total=0;
    for(let state=0;state<8;state++){
      if(col&&!hasOneEdge(columns[col-2]||0,columns[col-1],state))continue;
      columns[col]=state;
      total+=count(col+1);
    }
    return total;
  }
  assert.equal(result(22),String(count(0)));
});

test('enumerate symmetric rational maps using their compositions',()=>{
  let symmetric=0;
  for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++)for(let d=-5;d<=5;d++){
    if(c===0&&d===0)continue;
    let involution=true;
    for(let x=-8;x<=8;x++){
      const denominator=c*x+d;
      if(denominator===0)continue;
      const numerator=a*x+b;
      const reverse=c*numerator+d*denominator;
      if(reverse===0||a*numerator+b*denominator!==x*reverse){involution=false;break;}
    }
    symmetric+=Number(involution);
  }
  assert.equal(result(25),String(symmetric));
});
