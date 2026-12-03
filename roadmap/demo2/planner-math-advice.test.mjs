import test from 'node:test';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {readFileSync} from 'node:fs';
const window={};
runInNewContext(readFileSync(new URL('planner-math-advice.js',import.meta.url),'utf8'),{window});
const note=(id,stage,m={})=>window.PlannerMathAdvice({id},{stage},m);
test('Each course has short, distinct concept and depth advice',()=>{
 const keys=['공통수학1','공통수학2','대수','미적분Ⅰ','미적분Ⅱ','기하','확률과 통계'];
 for(let g=1;g<=6;g++)for(let t=1;t<=2;t++){
  keys.push('초등 '+g+'-'+t);
  if(g<=3)keys.push('중등 '+g+'-'+t);
 }
 for(const key of keys){
  const a=note('school',key),b=note('deep',key);
  assert.ok(a&&b&&a!==b&&a.length<90&&b.length<90,key);
 }
});
test('Never infer advice from age, unknown courses or reference lanes',()=>{
 assert.equal(note('school','',{grade:3}),'');
 assert.equal(note('deep','3-1',{referenceOnly:['deep']}),'');
 assert.equal(note('thinking','3-1'),'');
 assert.equal(note('school','고등1-1'),'');
});
