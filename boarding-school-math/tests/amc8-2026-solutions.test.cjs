const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('../competition/paper-solutions/amc8-2026.json');
const keys = require('../competition/amc-original-answer-key-reference.js');
const catalog = require('../competition/paper-edition-catalog.js');
const {validateSolutions} = require('../shared/paper-edition-layout.js');
const result = n => data.items[n-1].result;

test('all 25 solutions are complete in three languages and match the 2026 answer key', () => {
 const paper={program:'amc8', year:2026, form:''};
 assert.deepEqual(validateSolutions(data,paper,keys).languages,['en','ko','zh-Hans']);
 assert.equal(catalog.solutionEntryFor('amc8',2026,'').url,'./competition/paper-solutions/amc8-2026.json');
 assert.equal(catalog.entryFor('amc8',2026,''),null);
 for (const item of data.items) for (const version of Object.values(item.versions)) {
  assert.ok(version.steps.length>=2 && version.check && version.title);
  assert.ok(new Set(version.steps).size===version.steps.length);
 }
});

test('independent enumeration of the seating, consecutive sums, stacks and prime factors', () => {
 let seats=0;
 for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=1;c<=4;c++)for(let d=1;d<=4;d++){
  if(new Set([a,b,c,d]).size===4 && [a-b,b-c,c-d].every(v=>Math.abs(v)!==1))seats++;
 }
 assert.equal(result(17),String(seats));
 let runs=0;
 for(let start=1;start<60;start+=2){
  for(let end=start+2;end<60;end+=2) if((end+start)*((end-start)/2+1)/2===60) runs++;
 }
 assert.equal(result(18),String(runs));
 const stacks=n=>n===0?1:n<0?0:stacks(n-1)+stacks(n-3);
 assert.equal(result(20),String(stacks(8)));
 let power=0;
 for(let k=1;k<=51;k++)for(let t=1;t<=k;t++)for(let n=t;n%7===0;n/=7) power++;
 assert.equal(result(24),String(power));
});

test('enumerate side lengths modulo all rotations and reflections of the hexagon', () => {
 const shapes=new Set();
 for(let a=1;a<6;a++)for(let b=1;b<6;b++)for(let c=1;c<6;c++){
  const edges=[a,6-a-b,b,6-b-c,c,6-c-a];
  if(Math.min(...edges)<=0)continue;
  const orders=[];
  for(const loop of [edges,[...edges].reverse()])for(let i=0;i<6;i++)orders.push(loop.slice(i).concat(loop.slice(0,i)).join(','));
  shapes.add(orders.sort()[0]);
 }
 assert.equal(result(25),String(shapes.size));
});
