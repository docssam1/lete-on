import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const window={};
for(const name of ['planner-report-bull','planner-study-timeline'])
 runInNewContext(readFileSync(new URL('./'+name+'.js',import.meta.url),'utf8'),{window});
const {render}=window.PlannerStudyTimeline;
function model(){
 return {fields:{year:2026,mon:12},grade:1,preparation:{hwangso:true,course:'elem'},lanes:[
  {id:'thinking',blocks:[{title:'1031 초급',start:0,end:9}]},
  {id:'school',blocks:[{title:'<현재 교재>',stage:'3-1',start:-1,end:3},{title:'다음 교재',start:3,end:27}]}
 ]};
}
test('Timeline aligns actual dates with autumn example and retains math if disabled',()=>{
 const m=model(),copy=structuredClone(m),html=render(m);
 assert.deepEqual(m,copy);
 for(const term of ['앞으로 24개월','2026년 12월 — 2027년 11월','2027년 12월 — 2028년 11월',
  '개념 점검 · 2027년 6월 ~ 2027년 8월','모의고사 · 2027년 9월 ~ 2027년 10월',
  '선발 · 2027년 11월','점검 · 2028년 2월','&lt;현재 교재&gt;','left:25%;width:75%'])assert.ok(html.includes(term),term);
 m.preparation.hwangso=false;
 assert.doesNotMatch(render(m),/황소|모의고사|<현재 교재>/);
 assert.match(render(m),/1031 초급/);
});
test('Picked outcome only, dates from start month; no made-up exam dates',()=>{
 const m=model();
 for(const outcome of ['enrolled','failed','declined']){
  m.preparation.outcome=outcome;
  const html=render(m);
  assert.doesNotMatch(html,/모의고사|가을 선발|개념 점검/);
  for(const b of window.PlannerReportBull.timing(m).events)assert.ok(html.includes(b.title));
  assert.match(html,/2027년 3월/);
 }
 m.preparation.outcome='';
 m.grade='pre';m.age=5;
 assert.match(render(m),/2030년 11월 무렵으로, 그래프에 표시한 기간 이후/);
 m.fields.mon=0;
 assert.doesNotMatch(render(m),/NaN|2030년/);
 assert.match(render(m),/1개월 차/);
});
test('Hide reference and completed books; stack overlaps, including fractional months',()=>{
 const m=model();
 m.referenceOnly=['school'];m.fields.internationalCalendar=true;
 m.lanes[0].blocks.push({title:'마친 책',completed:true,start:0,end:1},{title:'병행',start:1.5,end:3});
 const html=render(m);
 assert.doesNotMatch(html,/마친 책|현재 교재|황소/);
 assert.match(html,/--rows:2/);
 assert.match(html,/병행 · 2027년 1월 ~ 2027년 2월/);
 m.referenceOnly.push('thinking');
 assert.equal(render(m),'');
});

test('Flag the month when a separate depth plan overtakes a known school term',()=>{
 const m=model();
 m.lanes.push({id:'deep',blocks:[{stage:'3-2',title:'심화',start:2,end:3}]});
 assert.match(render(m),/2027년 2월 · 심화 진도 확인/);
 m.lanes[2].blocks[0].stage='3-1';
 assert.doesNotMatch(render(m),/심화 진도 확인/);
});
