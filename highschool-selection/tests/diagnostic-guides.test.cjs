'use strict';
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');

const sandbox = vm.createContext({});
for (const file of [
  'promo/course-navigation.js', 'data/public-exam-profiles.js',
  'data/course-admissions.js', 'shared/self-check-comments.js', 'data/diagnostic-guides.js'
]) {
  vm.runInContext(readFileSync(path.join(__dirname, '..', file), 'utf8'), sandbox, { filename: file });
}
const { build } = sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES;
const exam = { id: 'wm-middle21-basic-mixed-r01', programId: 'WM', questionCount: 50, sectionMinutes: { ALG: 70, GEO: 70 }, breakMinutes: 20 };
const areas = (algebra, geometry) => [{label:'대수',total:algebra},{label:'기하',total:geometry}];

test('the original 40-question form and current 50-question form retain separate public references', () => {
  const current = build(exam, areas(25,25));
  const archive = build({...exam,questionCount:40,sectionMinutes:{ALG:50,GEO:50},breakMinutes:0},areas(20,20));
  assert.deepEqual(Array.from(current.reference.sections, d=>d.minimum),[17,15]);
  assert.equal(current.reference.minimum,35);
  assert.equal(current.reference.round,'2026-10');
  assert.deepEqual(Array.from(archive.reference.sections,d=>d.minimum),[13,12]);
  assert.equal(archive.reference.minimum,28);
  assert.equal(archive.reference.round,'2026-07');
  assert.match(current.books[0].title,/RPM/);
});

test('a changed duration, an unmatched section split or a different branch course cannot inherit the cutoff', () => {
  assert.equal(build({...exam,sectionMinutes:{ALG:90,GEO:90}},areas(25,25)).reference,null);
  assert.equal(build(exam,areas(24,26)).reference,null);
  assert.equal(build({...exam,id:'unknown-course'},areas(25,25)).reference,null);
  assert.equal(build({...exam,programId:'ED'},areas(25,25)).reference,null);
});

test('Eden attaches its 21/30 threshold only to the December common-math basic format; rank selection has no cutoff marker', () => {
  const eden = {id:'ed-common1-basic-r01',programId:'ED',questionCount:30,durationMinutes:100};
  assert.equal(build(eden,areas(20,10)).reference.minimum,21);
  assert.equal(build(eden,areas(15,15)).reference,null);
  assert.equal(build({...eden,id:'ed-middle1-authored-r04'},areas(20,10)).reference,null);
  const rank=build({id:'sm-pre-middle-common1-r01',programId:'SM',questionCount:30},areas(15,15)).reference;
  assert.match(rank.note,/성적순/);
  assert.equal(rank.minimum,undefined);
});

test('the curriculum sheet keeps all saved states and distinguishes identical unit names across terms', () => {
  const result=sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES.curriculum([
    {semester:'중1-2',majorUnit:'도형',state:'wrong'},
    {semester:'중2-2',majorUnit:'도형',state:'correct'},
    {semester:'중2-2',majorUnit:'도형',state:'blank'},
    {semester:'중3-1',majorUnit:'함수',state:'review'},
    {state:'blank'}
  ]);
  assert.deepEqual(Array.from(result.semester, row=>[row.label,row.total]),[
    ['중1-2',1],['중2-2',2],['중3-1',1],['학기 분류 없음',1]
  ]);
  assert.deepEqual(Array.from(result.unit,row=>[row.term,row.label,row.correct,row.wrong,row.blank,row.review]),[
    ['중1-2','도형',0,1,0,0],['중2-2','도형',1,0,1,0],
    ['중3-1','함수',0,0,0,1],['학기 분류 없음','단원 분류 없음',0,0,1,0]
  ]);
});

test('the Hwangso short term label retains the grade, and cross-grade items count once', () => {
  const phases=sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES.curriculum([
    {gradeBand:'중1',semester:'1학기',majorUnit:'함수',state:'correct'},
    {gradeBand:'중2',semester:'1학기',majorUnit:'함수',state:'wrong'},
    {gradeBand:'중2·중3',semester:'1·2학기 연계',majorUnit:'함수',state:'wrong'},
    {gradeBand:'중2·중3 누적',semester:'미분류',majorUnit:'미분류',state:'blank'}
  ]);
  assert(phases.semester.some(row=>row.label==='중1 1학기'&&row.correct===1));
  assert(phases.semester.some(row=>row.label==='중2 1학기'&&row.wrong===1));
  assert(phases.semester.some(row=>row.label==='중2·중3 1·2학기 연계'&&row.total===1));
  assert.equal(phases.semester.at(-1).label,'중2·중3 누적 · 학기 미분류');
  assert.equal(phases.unit.at(-1).label,'단원 분류 없음');
  assert.equal(phases.unit.reduce((sum,row)=>sum+row.total,0),4);
});

test('a Hwangso equation is coached as an equation even when the broad domain includes probability', () => {
  const report={
    exam:{id:'sh-selection-r01'},gradingMethod:'self-reported',total:1,correctCount:0,wrongCount:1,blankCount:0,
    items:[{number:1,state:'wrong',gradeBand:'중1',semester:'1학기',domain:'수와 식·함수·확률통계',
      majorUnit:'문자와 식·일차방정식',detailType:'두 시계의 시간 차와 처음 맞춘 시각'}]
  };
  const [priority] = sandbox.HIGHSELECT_SELF_CHECK_COMMENTS.build(report).priorities;
  assert.equal(priority.evidence.semester,'중1 1학기');
  assert.match(priority.action,/처음 조건에 대입/);
});
