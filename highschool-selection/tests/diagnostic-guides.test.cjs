'use strict';
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');

const sandbox = vm.createContext({});
for (const file of [
  'promo/course-navigation.js', 'data/public-exam-profiles.js',
  'data/course-admissions.js', 'shared/self-check-comments.js', 'data/curriculum-paths.js', 'data/diagnostic-guides.js'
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
  assert.equal(current.reference.round,'2027-01');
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
  const reference = build(eden,areas(20,10)).reference;
  assert.equal(reference.minimum,21);
  assert.equal(reference.total,30);
  assert.equal(reference.round,'2026-12');
  assert.match(reference.note,/대수·기하의 균형과 서술 과정/);
  assert.match(reference.note,/21문항 미만도 풀이를 검토한 뒤 입반 여부를 결정/);
  assert.equal(reference.url,'https://blog.naver.com/edenmath/224434054175');
  assert.equal(build(eden,areas(15,15)).reference,null);
  assert.equal(build({...eden,durationMinutes:90},areas(20,10)).reference,null);
  assert.equal(build({...eden,id:'ed-middle1-authored-r04'},areas(20,10)).reference,null);
  const rank=build({id:'sm-pre-middle-common1-r01',programId:'SM',questionCount:30},areas(15,15)).reference;
  assert.match(rank.note,/성적순/);
  assert.equal(rank.round,'2027-01');
  assert.equal(rank.durationMinutes,180);
  assert.match(rank.url,/6b14cda77aef4bf294b10701/);
  assert.equal(rank.minimum,undefined);
});

test('학기와 대단원·소단원을 분리해 문항을 한 번씩 집계한다', () => {
  const result=sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES.curriculum([
    {semester:'중2-1',majorUnit:'일차함수',minorUnit:'직선의 기울기 비교',detailType:'직선의 기울기 비교',state:'correct'},
    {semester:'중2-1',majorUnit:'일차함수',detailType:'두 직선의 교점의 좌표',state:'wrong'},
    {semester:'중3-1',majorUnit:'이차함수',detailType:'꼭짓점 좌표 구하기',state:'review'},
    {state:'blank'}
  ]);
  assert.deepEqual(Array.from(result.semester,row=>[row.label,row.total]),[
    ['중2 1학기',2],['중3 1학기',1],['학년·학기 확인 필요',1]
  ]);
  assert(result.unit.some(row=>row.major==='일차함수'&&row.minor==='일차함수의 그래프와 성질'&&row.correct===1));
  assert(result.unit.some(row=>row.major==='일차함수'&&row.minor==='일차함수와 일차방정식의 관계'&&row.wrong===1));
  assert.equal(result.unit.reduce((sum,row)=>sum+row.total,0),4);
});

test('소단원에 중복 기재된 풀이 유형은 교과 소단원 아래 그대로 표시한다', () => {
  const { pathFor }=sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES;
  const item={gradeBand:'중2·중3 누적',semester:'미분류',majorUnit:'제곱근과 실수',
    minorUnit:'분모의 유리화와 세 수의 대소 비교',detailType:'분모의 유리화와 세 수의 대소 비교'};
  const path=pathFor(item,{id:'dp-common1-r02'});
  assert.deepEqual([path.term,path.major,path.minor,path.type],['중3 1학기','실수와 그 계산',
    '근호를 포함한 식의 계산','분모의 유리화와 세 수의 대소 비교']);
  assert.equal(pathFor({gradeBand:'중등',majorUnit:'기하',detailType:'복합 조건 비교'}).term,'');
  assert.equal(pathFor({gradeBand:'고1',detailType:'두 행렬의 곱'},{}).term,'고1 1학기 · 공통수학1');
  const linked=pathFor({gradeBand:'중2',semester:'1학기',majorUnit:'연립일차방정식 인접 확장',
    detailType:'경우 나누기와 최댓값·최솟값'},{id:'sh-selection-r01'});
  assert.equal(linked.minor,'연립일차방정식');
  const elementary={gradeBand:'초5·초6',semester:'누적'};
  assert.equal(pathFor({...elementary,detailType:'제한 조건을 만족하는 약수의 개수'}).minor,'약수와 배수의 관계');
  assert.equal(pathFor({...elementary,detailType:'조건에 맞는 배열의 경우의 수'}).major,'');
});

test('원문에서 확인한 단원과 유형은 같은 시험 판본의 문항에만 적용한다', () => {
  const { pathFor, curriculum } = sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES;
  const sh = { id:'sh-selection-r03', version:'sh-selection-r03-reviewed-ox-20261105-3f3bb5142a16' };
  const item = { number:25, state:'wrong', gradeBand:'중2', majorUnit:'삼각형의 성질',
    detailType:'중선·내심·무게중심과 넓이' };
  const path = pathFor(item,sh);
  assert.deepEqual([path.term,path.major,path.minor,path.status], [
    '중2 2학기','도형의 닮음과 피타고라스 정리','삼각형의 무게중심','mapped'
  ]);
  assert.equal(curriculum([item],sh).unit[0].minor,'삼각형의 무게중심');
  assert.equal(pathFor(item,{...sh,version:'other-edition'}).major,'');
  assert.equal(pathFor(item,{...sh,id:'another-exam'}).major,'');
  assert.equal(pathFor({...item,number:24},sh).major,'');

  const dg = { id:'dg-pre-high1-r03', version:'dg-pre-high1-r03-release1-b91b7d466c02-ed9c26f1afda' };
  assert.equal(pathFor({number:1,detailType:'다항식의 연산'},dg).type,'곱셈공식으로 식을 정리한 뒤 대입하기');
  const circle = pathFor({number:20,detailType:'원의 방정식'},dg);
  assert.deepEqual([circle.term,circle.major,circle.minor,circle.type], [
    '고1 2학기 · 공통수학2','도형의 방정식','원의 방정식','세 점을 지나는 원의 중심과 반지름 구하기'
  ]);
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

test('the evidence keeps pending marks separate and distinguishes repeated misses from one question', () => {
  const { evidence } = sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES;
  const base = { gradeBand:'중2', semester:'1학기', majorUnit:'식의 계산', domain:'대수' };
  const items = [
    { ...base, number:1, state:'wrong', difficulty:'standard', detailType:'동류항 정리와 분배법칙' },
    { ...base, number:2, state:'wrong', difficulty:'lowered', detailType:'동류항 정리와 분배법칙' },
    { ...base, number:3, state:'blank', difficulty:'raised', detailType:'동류항 정리와 분배법칙' },
    { ...base, number:4, state:'wrong', difficulty:'분류 확인 중', detailType:'복합식 정리' },
    { ...base, number:5, state:'correct', difficulty:'중하', detailType:'동류항 정리' },
    { ...base, number:6, state:'correct', difficulty:'중상', detailType:'동류항 정리' }
  ];
  const result = evidence(items);
  assert.equal(result.repeated[0].label,'동류항 정리와 분배법칙');
  assert.equal(result.repeated[0].wrong.length,2);
  assert.equal(result.repeated[0].items.length,3);
  assert.equal(result.check[0].label,'복합식 정리');
  assert.equal(result.strengths[0].label,'동류항 정리');
  assert.deepEqual(Array.from(result.recovery, row=>row.number),[2,1,4]);
  assert.equal(result.difficulty.find(row=>row.label==='미분류').total,1);
});

test('a cutline practice plan meets section minima even if they require more questions than the total gap', () => {
  const { cutoffPlan } = sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES;
  const reference = { minimum:35, total:50, sections:[{label:'대수',minimum:17},{label:'기하',minimum:15}] };
  const report = { total:50, correctCount:35, blankCount:0, reviewCount:0,
    domains:[{label:'대수',correct:22},{label:'기하',correct:13}] };
  const candidates = [{ number:1, domain:'대수' }, { number:34, domain:'기하' }, { number:39, domain:'기하' }];
  const plan = cutoffPlan(report,reference,candidates);
  assert.deepEqual(Array.from(plan.picks, i=>i.number),[34,39]);
  assert.equal(plan.after,37);
  assert.equal(cutoffPlan({...report,blankCount:1},reference,candidates),null);
  assert.equal(cutoffPlan(report,null,candidates),null);
});

test('only the first result of each matching form enters the trend, with A and S kept apart', () => {
  const { comparableAttempts } = sandbox.HIGHSELECT_DIAGNOSTIC_GUIDES;
  const items = [{number:1, state:'wrong',domain:'통합',semester:'초6-1',majorUnit:'비와 비율',detailType:'두 기준량에서 비율 비교'}];
  const attempt = (id,exam,day) => ({ id, created_at:`2026-12-${day}T10:00:00Z`,
    report:{ exam:{ id:exam,programId:'DP', durationMinutes:150 }, total:30,
      gradingMethod:'self-reported', items, domains:[{label:'통합',total:30}] } });
  const first = attempt('first','dp-11-a-entry-r01','01');
  const retry = attempt('retry','dp-11-a-entry-r01','02');
  const otherEdition = attempt('s','dp-11-s-entry-r01','02');
  const current = attempt('current','dp-11-a-entry-r02','03');
  const result = comparableAttempts([retry,otherEdition,first,current],current);
  assert.deepEqual(Array.from(result.rows,a=>a.id),['first','current']);
  assert.deepEqual(Array.from(result.repeated,row=>row.label),['두 기준량에서 비율 비교']);
  assert.equal(comparableAttempts([first,retry,otherEdition,current],retry).practice,true);
});
