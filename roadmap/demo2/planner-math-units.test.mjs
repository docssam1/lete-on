import test from 'node:test';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {readFileSync} from 'node:fs';
const window={};
for(const name of ['planner-book-catalog.js','planner-math-units.js']){
 runInNewContext(readFileSync(new URL(name,import.meta.url),'utf8'),{window});
}
const {units,stage,guides,render}=window.PlannerMathUnits;
test('Each elementary term and secondary course has complete activities',()=>{
 const keys=['공통수학1','공통수학2','대수','미적분Ⅰ','미적분Ⅱ','기하','확률과 통계'];
 for(let g=1;g<=6;g++)for(let t=1;t<=2;t++){
  const k=g+'-'+t;
  keys.push(k);
  assert.equal(units(k).length,k==='1-1'?5:6);
  if(g<=3)keys.push('중'+k);
 }
 for(const k of keys){
  assert.equal(stage(k),k);
  assert.ok(units(k).length>=3,k);
  for(const row of units(k))assert.ok(Object.values(row).every(Boolean),k);
 }
 assert.equal(stage('고등1-1'),undefined);
 assert.equal(stage('중등 1-2'),'중1-2');
 assert.equal(units('3-2')[2].title,'원');
});
test('Merge current terms but infer unit numbers only for the matching book',()=>{
 const m={fields:{},current:[],lanes:['school','deep'].map(id=>({id,blocks:[{stage:'초4-1'}]})),mathScopes:{
 school:{stage:'초3-2',book:'디딤돌 기본+응용',range:'3/6단원'},
 deep:{stage:'초3-2',book:'최상위',range:'3단원'}
 }};
 const terms=guides(m);
 assert.equal(terms.length,2);
 assert.equal(terms[0].marks[2].join(),'교과');
 assert.match(render(m), /data-term="3-2" open/);
 assert.doesNotMatch(render(m), /data-term="4-1" open/);
 m.mathScopes.deep.range='원';
 assert.equal(guides(m)[0].marks[2].join(),'교과,심화');
});
