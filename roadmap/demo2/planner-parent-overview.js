(function(global){
'use strict';
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const labels={school:'교과 선행',deep:'교과 심화',thinking:'사고력 수학',calc:'연산'};

function projectedStart(standard,fields,start){
 if(!Number.isFinite(start)||!Number.isFinite(standard.now))return '';
 const year=Number(fields.year),month=Number(fields.mon);
 if(!Number.isInteger(year)||year<2020||year>2100||!Number.isInteger(month)||month<1||month>12)return '';
 const position=year*12+month-1+Math.floor(start);
 return `${Math.floor(position/12)}년 ${position%12+1}월`;
}

const schoolSteps=[
 ['1-1','초등 교과 시작','수의 관계와 덧셈·뺄셈'],
 ['5-1','초등 고학년 수학','분수·소수와 비례, 도형의 응용'],
 ['중1-1','중등 수학 시작','문자와 식, 방정식·함수·기하'],
 ['공통수학1','고등 공통수학 시작','다항식과 방정식, 도형·함수'],
 ['대수','고등 선택 과목과 수능 준비','대수·미적분·확률과 통계 등 학교 과목에 맞춰 이어가요.']
];
const courseTitle=title=>title.replace(/^초등팩토 ?1(?: PRE 1031 기본)?$/,'초등팩토1');
const reportedStage=id=>id?.startsWith('m:')?global.Planner.MID[Number(id.slice(2))-14]:/^(?:e|h):/.test(id||'')?id.slice(2):null;
const newTab=()=>global.RoadmapGuest?' target="_blank" rel="noopener"':'';

function renderOutlook(answers,preferences,fields,standard,currentRows){
 if(fields.internationalCalendar||answers.schoolCourse==='foreign')return '';
 const order=[...Array.from({length:12},(_,i)=>global.Planner.SEM(i+1)),...global.Planner.MID,...global.PlannerIntake.highSubjects];
 const school=standard.lanes.find(lane=>lane.id==='school');
 const schoolRow=currentRows.find(row=>row.axis==='school'&&!row.reference);
 const schoolStage=reportedStage(preferences.stages.school)||school?.blocks.find(block=>block.current&&block.stage)?.stage;
 const depth=reportedStage(preferences.stages.deep);
 const depthRow=currentRows.find(row=>row.axis==='deep'&&!row.reference);
 const current=schoolStage&&schoolRow||depth&&depthRow||schoolRow||currentRows.find(row=>!row.reference);
 const stage=schoolRow&&schoolStage||depthRow&&depth;
 const confirmedRank=order.indexOf(stage);
 const grade=Number(global.PlannerIntake.gradeChoice(answers,fields));
 const schoolContextRank=grade>=10?order.indexOf('공통수학1')-1:grade>=7?order.indexOf('중1-1')-1:grade>=5?order.indexOf('5-1')-1:grade>=1?0:-1;
 const rank=confirmedRank>=0?confirmedRank:schoolContextRank;
 const next=current?.next;
 const learner=global.PlannerIntake.learnerChoice(answers,fields);
 const learnerName=global.PlannerIntake.learnerOptions(answers,fields).find(([value])=>value===learner)?.[1];
 const axis=current?.axis==='thinking'?'comp':current?.axis;
 const match=standard.levelMatches?.[axis];
 const axisName=current?.axis==='school'?'교과':labels[current?.axis];
 const position=current?.completedVolume?'마친 권·단계':current?.done?'마친 학습':'현재';
 const cards=[{kind:'current',label:[learnerName,position].filter(Boolean).join(' · '),title:current?.current||(preferences.notStarted?'수학 공부 시작 전':'현재 진도 확인 중'),detail:match?'가까운 '+axisName+' 예시 '+match:'',level:match}];
 if(current?.completedVolume)cards.push({kind:'next',label:'사고력 수학',title:'다음 권·단계 확인',detail:'시리즈의 남은 범위를 확인한 뒤 일정을 잡아요.'});
 else if(next){
  const label=current.axis==='school'?(answers.schoolCourse==='high'&&current.done&&next.stage===schoolStage?'같은 과목 유형 보완':'다음 교과'):labels[current.axis]+' 다음 과정';
  cards.push({kind:'next',label,title:courseTitle(next.title),date:projectedStart(standard,fields,next.start)});
 }
 else if(current?.axis==='thinking'&&preferences.thinkingStage)cards.push({kind:'next',label:'다음 과정',title:'킨더팩토',detail:'언어·수감각 활동이 익숙해지면 시작해요.'});
 for(const [key,title,detail] of schoolSteps){
  if(order.indexOf(key)<=rank||(current?.axis==='school'&&next?.stage===key))continue;
  const scheduled=schoolRow&&school?.blocks.find(block=>block.stage===key&&block.start>=0);
  const reference=schoolRow&&standard.longSchoolStages?.find(block=>block.stage===key&&block.start>=0);
  const date=scheduled?projectedStart(standard,fields,scheduled.start):
   reference&&reference.start>=24?`약 ${Math.round(reference.start/12)}년 뒤 · 참고`:'';
  cards.push({title,detail,date});
 }
 if(rank>=order.indexOf('대수'))cards.push({title:'내신과 수능 준비',detail:'시험 범위를 심화하고, 배운 범위의 기출로 점검해요.'});
 return '<section class="parent-outlook"><h3>앞으로의 수학 로드맵</h3><p>현재 진도에서 이어갈 순서예요. 예상 시점은 과정별 학습 기간을 바탕으로 잡았어요.</p><ol>'+
  cards.map(({kind='',label,date,title,detail,level})=>`<li data-outlook-step="${kind||'later'}"${level?` data-outlook-level="${esc(level)}"`:''}>${label?`<small>${label}</small>`:''}<strong>${esc(title)}</strong>${date?`<small class="parent-outlook-date">${esc(date)}</small>`:''}${detail?`<span>${esc(detail)}</span>`:''}</li>`).join('')+'</ol></section>';
}

function preparationCard(id,title,on,guidance,link,label){
 return `<section class="parent-preparation" data-parent-preparation="${id}"><header><h3>${title}</h3><label class="parent-support-toggle"><input type="checkbox" role="switch" aria-label="${title}" data-parent-support="${id}"${on?' checked':''}><span data-preparation-status>${on?'켜짐':'꺼짐'}</span></label></header><div data-preparation-plan${on?'':' hidden'}><p>${esc(guidance)}</p><a href="planner.html?academy=${link}"${newTab()}>${label}</a></div></section>`;
}

function preparationCourse(answers,fields){
 const course=answers.schoolCourse;
 if(['elem','mid','high'].includes(course))return course;
 const grade=Number(global.PlannerIntake.gradeChoice(answers,fields));
 if(answers.deepCourse==='high'||answers.calc==='high'||grade>=10)return 'high';
 const calc=answers.calc==='advanced'?global.Planner.CALC[Number(answers.calcExact)]?.[0]:answers.calc;
 return answers.deepCourse==='mid'||/중학(?:연산|도형)/.test(calc||'')||grade>=7?'mid':'elem';
}

function renderPreparation(answers,preferences,fields,standard){
 if(fields.internationalCalendar||answers.schoolCourse==='foreign')return '';
 const course=preparationCourse(answers,fields),middle=course!=='elem',high=course==='high';
 const thinking=standard.lanes.find(lane=>lane.id==='thinking'&&lane.status==='known'&&!preferences.academyReports.thinking);
 const beginner=!middle&&thinking?.blocks.find(block=>/^1031 초급/.test(block.title)&&!block.continues&&!block.endClipped);
 const date=beginner&&projectedStart(standard,fields,Math.ceil(beginner.end));
 const guidance=middle?'배운 중등 대수·함수·기하를 낯선 문제에도 써 볼 수 있는지 확인해요.':date?
  '1031 초급을 마치는 예상 시점은 '+date+'입니다. 지금 배운 범위부터 조건을 바꿔 혼자 풀어 보세요.':
  '지금 교재에서 조건이 조금 달라져도 혼자 풀고 설명할 수 있는 유형부터 준비해요.';
 const school=standard.lanes.find(lane=>lane.id==='school'&&lane.status==='known'&&!preferences.academyReports.school);
 const reviewStage=middle?'중3-2':'6-2';
 const review=!high&&school?.blocks.find(block=>block.stage===reviewStage&&!block.continues&&!block.endClipped);
 const reviewDate=review&&projectedStart(standard,fields,review.end);
 const reviewComplete=!preferences.academyReports.school&&answers.schoolStatus==='done'&&(
  answers.schoolCourse==='elem'&&answers.school==='6-2'||
  answers.schoolCourse==='mid'&&global.Planner.MID[Number(answers.schoolExact)-14]==='중3-2'
 );
 const nuteScope=high?'고등 과정의 누적 점검을 준비한다면, 현재 과목의 대표 유형을 풀어 보고 막히는 부분은 연결된 중등 개념부터 짚어 봐요.':
  middle?'공통수학 시작을 앞두고 중등 대수·함수·기하에서 배운 내용을 고르게 풀어 봐요.':
  '중등 수학 시작을 앞두고 초5·6 교과의 개념과 응용, 연산을 고르게 풀어 봐요.';
 const nuteGuidance=reviewComplete?'지금까지 배운 범위부터 점검해 볼 수 있어요. '+nuteScope:
  reviewDate?reviewDate+'쯤 '+reviewStage+' 과정을 마친 뒤 점검해 봐요. '+nuteScope:nuteScope;
 return '<div class="parent-preparation-options">'+
  preparationCard('hwangso','황소 대비',preferences.enabled.hwangso,({
   enrolled:'합격 · 입반을 선택했어요. 첫 달에는 배정반 과제와 겹치는 심화 분량을 조절하세요.',
   declined:'합격 · 미입반을 선택했어요. 현재 교과와 심화를 이어가며 다음 학기로 넘어갈 시점을 확인하세요.',
   failed:'불합격 후에도 현재 진도를 이어갑니다. 피드백이 있다면 해당 유형만 보완하고 한 달 뒤 다시 점검하세요.'
  }[preferences.hwOutcome]||guidance)+' 로드맵을 열면 결과별 학습 계획을 비교할 수 있어요.','academy-hwangso','생각하는 황소 준비 안내')+
  preparationCard('nute','누테 대비',preferences.enabled.nute,nuteGuidance,middle?'cumulative-middle':'nute','누테 준비 안내')+'</div>';
}

function renderMonths(order,currentRows,preferences,fields,standard){
 const lanes=order.flatMap(axis=>{
  const lane=standard.lanes.find(entry=>entry.id===axis);
  const current=currentRows.find(row=>row.axis===axis);
  if(!lane||current?.completedVolume||preferences.academyReports[axis]||!['known','proposed'].includes(lane.status))return [];
  return [{axis,startsNow:current?.done,proposed:lane.status==='proposed',blocks:lane.blocks.filter(block=>block.title&&Number.isFinite(block.start)&&Number.isFinite(block.end)&&block.end>block.start)}];
 });
 const end=Math.min(12,Math.ceil(Math.max(0,...lanes.flatMap(lane=>lane.blocks.map(block=>block.end)))));
 if(!end||!projectedStart(standard,fields,0))return '';
 const monthCards=Array.from({length:end},(_,index)=>{
  const date=projectedStart(standard,fields,index);
  const rows=lanes.flatMap(({axis,blocks,startsNow,proposed})=>{
   const active=blocks.filter(block=>block.start<index+1&&block.end>index);
   if(!active.length)return [];
   const courses=active.map(block=>{
    const starts=(block.start>0||startsNow)&&block.start>=index;
    const ends=block.end<=index+1&&!block.continues&&!block.endClipped&&!block.sustained;
    const note=starts&&ends?'시작·마무리':starts?'시작':ends?'마무리':'';
    const title=courseTitle(block.title);
    return '<span>'+esc(title)+(note?' <small>'+note+'</small>':'')+'</span>';
   }).join('');
   return '<div data-month-axis="'+axis+'"><dt>'+labels[axis]+(proposed?' · 제안':'')+'</dt><dd>'+courses+'</dd></div>';
  }).join('');
  return '<li><strong class="parent-month-date">'+esc(date)+(index===0?' <small>계획 시작</small>':'')+'</strong>'+(rows?'<dl>'+rows+'</dl>':'<p>이달에 잡힌 일정이 없어요.</p>')+'</li>';
 });
 return '<section class="parent-months"><h4>월별 교재 계획</h4><p>현재 공부와 진도를 바탕으로 잡은 예상 일정이에요.</p><ol>'+monthCards.slice(0,3).join('')+'</ol>'+
  (end>3?'<details><summary>이후 '+(end-3)+'개월 보기</summary><ol start="4">'+monthCards.slice(3).join('')+'</ol></details>':'')+'</section>';
}

function render(answers,fields,standard,{studyAction=false,studyPlan=null}={}){
 const parent=global.PlannerParentFlow,preferences=parent.preferences(answers.parentFlow);
 const stageLabels=new Map(parent.stages().filter(([id])=>!['none','unknown'].includes(id)));
 const order=parent.ageCopy(preferences.currentAge,answers.grade).order;
 const currentRows=order.flatMap(axis=>{
  const lane=standard.lanes.find(entry=>entry.id===axis);
  const reference=preferences.academyReports[axis];
  const stage=axis==='thinking'?preferences.thinkingStage:stageLabels.get(preferences.stages[axis]);
  const book=reference?.book||preferences.actualBooks[axis];
  const scope=[stage,book,reference?.level||preferences.bookLevels[axis],reference?.range||preferences.ranges[axis]].filter(Boolean).join(' · ');
  const current=scope||(lane?.status==='known'?lane.current:'');
  if(!current)return [];
  const done=(reference?.status||preferences.statuses[axis]||answers[axis+'Status'])==='done';
  // A completed volume may still be part of the ongoing series.
  const completedVolume=axis==='thinking'&&done&&!!preferences.bookLevels.thinking;
  const next=!reference&&!completedVolume&&lane?.status==='known'&&lane.blocks.find(block=>block.title&&!block.sustained&&(done||block.start>0));
  return [{axis,reference,current,done,completedVolume,next}];
 });
 const rows=currentRows.map(({axis,reference,current,done,completedVolume,next})=>{
  const date=next&&projectedStart(standard,fields,next.start);
  const foundation=axis==='thinking'&&!!preferences.thinkingStage;
  return `<div class="parent-plan-row" data-plan-axis="${axis}"><dt>${labels[axis]}</dt><dd><div class="parent-plan-current"><small>${reference?'학원 수업 참고':completedVolume?'마친 권·단계':done?'마친 학습':'현재 진도'}</small><strong>${esc(current)}</strong>${preferences.independentRanges[axis]?`<span>혼자 푸는 범위 · ${esc(preferences.independentRanges[axis])}</span>`:''}</div><div class="parent-plan-next"><small>다음 학습</small>${next?`<strong>${esc(courseTitle(next.title))}</strong>${date?`<span>예상 시작 · ${esc(date)}</span>`:''}`:completedVolume?'<span>같은 시리즈에서 이어갈 권·단계를 확인해 주세요.</span>':foundation?'<strong>킨더팩토</strong><span>언어·수감각 활동이 익숙해지면 시작해요.</span>':`<span>${reference?'현재 학습 범위를 확인하면 이어갈 내용을 볼 수 있어요.':'다음 교재를 정하려면 현재 진도를 조금 더 알려 주세요.'}</span>`}</div></dd></div>`;
 });
 const outlook=renderOutlook(answers,preferences,fields,standard,currentRows);
 let preview;
 if(studyAction&&studyPlan){
  const controls=studyPlan.preparation?'<div class="parent-live-options pr-support">'+
   [['hwangso','황소 대비'],['nute','누테 대비']].map(([id,label])=>
    `<label data-parent-preparation="${id}"><input type="checkbox" role="switch" data-parent-support="${id}"${preferences.enabled[id]?' checked':''}>${label}</label>`).join('')+'</div>':'';
  const early=global.PlannerReportEarly.render(studyPlan);
  const bull=global.PlannerReportBull.render(studyPlan,true);
  preview=`<div class="parent-live-plan pr-document">${controls}${global.PlannerStudyTimeline.render(studyPlan)}${preferences.enabled.hwangso?bull+early:early+bull}</div>${outlook}`;
 }else preview=outlook+renderPreparation(answers,preferences,fields,standard);
 return `<section class="parent-plan-overview">${studyAction?'<header><button type="button" data-parent-study class="parent-primary">학습하기</button></header>':''}${preview}<h3 class="parent-course-summary-title">현재 진도와 다음 학습</h3>${rows.length?`<dl>${rows.join('')}</dl>`:`<p>${preferences.notStarted?'아직 수학 공부를 시작하기 전이에요.':'현재 교재나 학습 활동을 알려주시면 다음 과정을 이어서 볼 수 있어요.'}</p>`}${renderMonths(order,currentRows,preferences,fields,standard)}</section>`;
}

function references(answers,fields={}, {hwangsoLink=true}={}){
 const intake=global.PlannerIntake;
 const selected=intake.learnerChoice(answers,fields);
 const learner=/^[1-9]$/.test(selected)?'grade:'+selected:/^pre:[3-8]$/.test(selected)?selected:'';
 const month=Number(fields.mon)||Number(global.RoadmapParentBoot?.currentMonth().mon)||new Date().getMonth()+1;
 const link=(href,label)=>`<a href="${esc(href)}"${href.includes('guest=1')?' target="_blank" rel="noopener"':newTab()}>${esc(label)}</a>`;
 return `<div class="parent-plan-options"><details class="parent-plan-routes"><summary>목표별 로드맵 보기</summary><ul><li>${link('planner.html?senior=premier-cohort','프리미어·필즈 S 합격생 사례')}</li>${hwangsoLink&&global.PlannerParentFlow.preferences(answers.parentFlow).enabled.hwangso?`<li>${link('planner.html?academy=academy-hwangso','생각하는 황소 준비')}</li>`:''}<li><strong>이과 최상위권</strong><div>${link('planner.html?guest=1&goal=contest','KMO')}${link('planner.html?guest=1&goal=giftedSchool','영재학교')}${link('planner.html?guest=1&goal=scienceHigh','과학고')}${link('planner.html?admissions=private','자사고')}</div></li></ul></details><details id="levelGuide" class="level-guide" data-level-guide-load><summary>유아·초등·중등 레벨 비교</summary><div data-planner-level-guide-content data-learner="${esc(learner)}" data-month="${esc(month)}"></div></details></div>`;
}

global.PlannerParentOverview=Object.freeze({render,references});
})(typeof window==='undefined'?globalThis:window);
