import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const window={};
runInNewContext(readFileSync(new URL('./planner-report-bull.js',import.meta.url),'utf8'),{window});
const {render,timing}=window.PlannerReportBull;
const example=()=>({fields:{year:2026,mon:12},grade:1,preparation:{hwangso:true,nute:true,course:'elem'},lanes:[
 {id:'thinking',blocks:[{title:'1031 초급',start:0,end:9}]},
 {id:'school',blocks:[{stage:'6-2',title:'<교재>',start:7,end:14}]}
]});
test('Independent switches and foreign calendar. No mutation of teaching schedule.',()=>{
 const m=example(),copy=structuredClone(m);
 render(m);
 assert.deepEqual(m,copy);
 assert.equal(render({...m,preparation:{}}),'');
 assert.equal(render({...m,fields:{internationalCalendar:true}}),'');
 m.preparation.hwangso=false;
 assert.doesNotMatch(render(m),/황소|초2 여름/);
 assert.match(render(m),/누테/);
 m.preparation={hwangso:true};
 assert.doesNotMatch(render(m),/누테/);
});
test('Use plan dates after completing books, distinguish example season from actual exam.',()=>{
 const m=example(),s=render(m);
 for(const word of ['2027년 6월~8월','2027년 11월','2027년 9월','2028년 2월','실제 시험일은 지점','&lt;교재&gt;'])assert.ok(s.includes(word),word);
 m.grade='pre';m.age=5;assert.match(render(m),/2030년 6월~8월/);
 m.grade=1;m.fields.mon=2;assert.match(render(m),/2026년 6월~8월/);
 m.grade=2;m.fields.mon=12;assert.doesNotMatch(render(m),/초2 (여름|가을)/);
});
test('No completion dates from clipped, partial, or academy-only input',()=>{
 const m=example();
 m.lanes[0].blocks[0].endClipped=true;
 m.referenceOnly=['school'];
 assert.ok(Number.isNaN(timing(m).ready));
 assert.doesNotMatch(render(m),/2027년 9월 무렵|&lt;교재/);
 // February is also three months after the autumn example, not a book finish.
 assert.doesNotMatch(render(m).split('누테 ·').at(-1),/2028년 2월/);
 assert.match(render(m),/초6-2를 마친 뒤/);
});
test('Selection based on current course even for a young learner',()=>{
 const m=example();m.preparation.course='mid';
 m.mathScopes={school:{stage:'중등 3-2',status:'done'}};
 assert.match(render(m),/지금 · 고등과정 선발/);
 assert.match(render(m),/초2 여름/);
 assert.match(render(m),/모의고사 2개월/);
 assert.doesNotMatch(render(m),/초5·6/);
 assert.match(render(m),/공통수학1 시작반/);
});
test('Compare admission outcomes first; selection shows one path from the plan month without changing books',()=>{
 const m=example(),initial=structuredClone(m);
 const all=render(m);
 for(const label of ['합격 · 입반','합격 · 미입반','불합격','2027년 12월','2028년 2월','피드백이 없으면'])assert.ok(all.includes(label),label);
 assert.deepEqual(m,initial);
 for(const outcome of ['enrolled','declined','failed']){
  m.preparation.outcome=outcome;
  const one=render(m,true);
  assert.ok(one.includes('value="'+outcome+'" selected'));
  assert.doesNotMatch(one,/초2 가을/);
  assert.match(one,/한 달 뒤/);
  assert.equal((one.match(/<td data-label=/g)||[]).length,3);
 }
 m.preparation.hwangso=false;
 assert.doesNotMatch(render(m,true),/불합격|data-hw-outcome/);
});
test('The graph and advice follow one calendar without assigning an exam date from readiness',()=>{
 const m=example();
 const before=timing(m);
 assert.equal(before.anchor,before.base+11);
 assert.equal(before.ready,before.base+9);
 assert.match(render(m),/서두르지 말고/);
 const first=new Set();
 for(const outcome of ['enrolled','declined','failed']){
  m.preparation.outcome=outcome;
  const t=timing(m);
  first.add(t.events[0].title);
  assert.equal(t.anchor,before.base);
  assert.deepEqual(Array.from(t.events,e=>e.start),[0,1,3]);
  assert.match(render(m),/2027년 3월/);
  assert.doesNotMatch(render(m),/data-hw-outcome|pr-bull-prep/);
 }
 assert.equal(first.size,3);
 m.preparation.hwangso=false;
 assert.equal(timing(m).events.length,0);
});
test('Missing or elapsed example dates stay relative; no forced regression from advanced thinking',()=>{
 const m=example();m.grade=2;
 m.lanes[0].blocks[0].title='필즈 중급';
 assert.ok(Number.isNaN(timing(m).anchor));
 assert.match(render(m),/앞선 교재는 헷갈리는 유형만/);
 m.fields.mon=0;m.preparation.outcome='toString';
 assert.equal(timing(m).picked,'');
 assert.doesNotMatch(render(m),/NaN|undefined|년 \d+월/);
});
test('Repeated books are labelled, and an empty future month does not inherit the books',()=>{
 const m=example();m.preparation.outcome='enrolled';
 m.lanes[0].blocks[0].end=2;
 const s=render(m);
 assert.match(s,/한 달 뒤<small>2027년 1월<\/small><small>같은 교재 계속/);
 assert.match(s,/세 달 뒤<small>2027년 3월<\/small><\/th>/);
});
