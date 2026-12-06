/* Standard first: source curriculum shifted to the learner's actual course.
 * Coordinates exposed by this module are relative months, end-exclusive.
 * Source rows stay untouched; unknown learning is never filled from school grade.
 */
(function(global){
'use strict';
const I=global.PlannerIntake,G=global.PlannerProgression,P=global.Planner,D=global.DemoContent;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LIMIT=24;
const rounded=n=>Math.round(n*1000)/1000;
const label=id=>({school:'교과',thinking:'사고력',deep:'심화',calc:'연산'}[id]);
function monthAt(fields,index){const n=(Number(fields.year)||2026)*12+(Number(fields.mon)||1)-1+index,year=Math.floor(n/12),month=n%12+1;return{index,year,month,quarter:Math.floor((month-1)/3)+1,label:year+'년 '+month+'월'};}
function known(title,axis){return!!G.stage(title,axis)||axis==='comp'&&/프리미어 학습 집중/.test(title)||axis==='school'&&/수학 문장 이해|지문 이해|조건 이해|계통/.test(title)||axis==='calc'&&/소마셈/.test(title);}
function status(a,axis,c){
 const value=axis==='thinking'?a.thinkingExperience:axis==='school'?a.schoolBook:axis==='deep'?a.deepBook:a.calc;
 if(value==='none')return'none';if(value==='unknown')return'unknown';
 const ref=c.axes.find(x=>x.id===(axis==='thinking'?'comp':axis));
 return ref?.ready?'known':'pending';
}
function lane(id,a,c){const axis=c.axes.find(x=>x.id===(id==='thinking'?'comp':id));return{id,label:label(id),current:axis?.current||'현재 학습 확인 전',status:status(a,id,c),blocks:[],source:null,anchor:null,note:''};}
function clipped(title,start,end,id,kind,extra={},horizon=LIMIT){
 const s=Math.max(0,start),e=Math.min(horizon,end);
 if(!Number.isFinite(s)||!Number.isFinite(e)||e<=s)return null;
 return{...(end>horizon?{endClipped:true}:{}),id,title:D.shortText(title),start:rounded(s),end:rounded(e),kind,current:start<=0&&end>0,...extra};
}
function fromSource(rows,anchor,id,axis,options={}){
 return rows.flatMap((b,index)=>{
  const title=b.title??b[0],start=b.start??b[1],end=b.end??b[2];
  const transitionReview=axis==='school'&&/^여유.*초등 대수 심화.*선택/.test(title);
  if(!options.all&&!known(title,axis)&&!transitionReview)return[];
  const preparation=axis==='comp'&&/프리미어 학습 집중/.test(title);
  const block=clipped(transitionReview?'중등 진입 전 점검 · 다음 과정 선택':preparation?'풀이 설명·복습':title,start-anchor,end+1-anchor,b.id||id+'-'+index,id,{source:'level-table',stage:b.stage||G.stage(title,axis),sourceStart:start,sourceEnd:end,...(transitionReview?{phase:'transition-review',instruction:false,method:'중등 시작 전, 배운 초등 교과의 취약 단원과 현재 심화·연산을 점검하는 여유 기간입니다. 초등 계통 대수심화를 추가하려면 별도의 공부 기간이 필요합니다. 현재 풀이와 다른 과목의 부담을 보고 선택해 주세요.'}:{}),...(preparation?{phase:'thinking-review',stage:'풀이 설명·복습',method:'아이가 어렵게 풀었던 문제를 골라 첫 단서를 어떻게 찾았는지 들어 보세요. 교과·심화·연산은 각자의 진도로 이어갑니다.'}:{})},options.horizon??LIMIT);
  return block?[block]:[];
 });
}
function sourceAnchor(rows,axis,stage,done,progress=null){
 const same=stage&&rows.find(b=>G.stage(b[0],axis)===stage);
 return same?same[1]+(same[2]-same[1]+1)*(done?1:progress?progress.done/progress.total:.5):null;
}
function profileBlocks(profile,id){
 const row=profile?.rows?.find(r=>r.key===(id==='thinking'?'thinking1':id));
 return(row?.remaining||row?.blocks||[]).flatMap((b,index)=>{
  const title=b.shortText||b.text;
  if(!title||!Number.isFinite(b.s)||!Number.isFinite(b.e))return[];
  const block=clipped(title,Math.max(b.s,b.remainingStart??b.s)-profile.now,b.e+1-profile.now,id+'-profile-'+index,id,{source:'current-profile',stage:G.stage(title,id==='thinking'?'comp':id==='deep'?'school':id)});
  return block?[block]:[];
 });
}
function fillIndependent(row,a,c,source,profile){
 if(row.status!=='known'){row.note=row.status==='none'?'아직 시작하지 않은 영역입니다. 시작 교재는 조정 단계에서 선택할 수 있습니다.':row.status==='unknown'?'현재 교재와 범위를 확인한 뒤 연결합니다.':'현재 학습 선택을 마치면 과정이 연결됩니다.';return;}
 const axis=row.id==='thinking'?'comp':row.id,actual=c.axes.find(x=>x.id===axis),rows=source?.[axis]||[];
 const anchor=sourceAnchor(rows,axis,actual?.stage,actual?.done,I.progressValue(a,({school:'schoolStatus',thinking:'thinkingStatus',calc:'calcStatus'})[row.id]));
 if(anchor!==null){row.blocks=fromSource(rows,anchor,row.id,axis);row.source='level-table';row.anchor=anchor;}
 else{row.blocks=profileBlocks(profile,row.id);row.source='current-profile';}
 if(!row.blocks.length)row.note='확인된 자료의 다음 과정이 없습니다. 새로운 교재는 조정 단계에서 선택합니다.';
}
// Choose a thinking reference from that area's actual course, independently of school.
function thinkingSource(c){return(global.PLANNER_LEVELS||[]).find(level=>level.id===G.referenceForAxis(c,'comp'))||null;}
function calculationPlan(answers={},fields={},days=5){
 const a=I.effective(answers),c=G.comparison(a,fields),actual=c.axes.find(x=>x.id==='calc');
 const daysPerWeek=[3,5].includes(+days)?+days:5,fullWeeks=50/daysPerWeek,weeksPerMonth=365.2425/12/7;
 const sequence=[...Array.from({length:12},(_,i)=>({title:'기적의 계산법 '+(i+1)+'권',stage:'기적의 계산법 '+(i+1),rank:i+1,days:50})),...Array.from({length:3},(_,i)=>[{title:'기적의 중학연산 '+(i+1)+'AB',stage:'기적의 중학연산 '+(i+1)+'AB',rank:13+i*2,months:2},{title:'기적의 중학도형 '+(i+1)+'권',stage:'기적의 중학도형 '+(i+1)+'권',rank:14+i*2,months:2}]).flat()];
 const index=sequence.findIndex(b=>b.stage===actual?.stage),supported=!!actual?.ready&&index>=0;
 const result={daysPerWeek,fullWeeks,blocks:[],supported,hasElementary:supported&&index<12,current:actual?.current||'현재 연산 확인 전',source:'https://school.gilbut.co.kr/book/view?bookcode=BN003280',note:''};
 if(!supported){result.note='현재 연산 교재의 하루 분량과 남은 범위를 확인한 뒤 기간을 연결합니다.';return result;}
 let cursor=0;for(let i=index+(actual.done?1:0);i<sequence.length;i++){
  const book=sequence[i],current=i===index&&!actual.done,fraction=current?1-(actual.fraction??.5):1,studyDays=book.days?book.days*fraction:null,weeks=studyDays?studyDays/daysPerWeek:null,duration=book.months?book.months*fraction:weeks/weeksPerMonth,end=cursor+duration;
  const b=clipped(book.title,cursor,end,'calc-practice-'+book.rank,'calc',{source:book.months?'user-middle-alternation':'publisher-workload',stage:book.stage,rank:book.rank,current,studyDays,weeks,fullMonths:book.months||null,remainingAssumption:current&&!I.progressValue(a,'calcStatus'),completedFraction:current?actual.fraction??.5:0,continues:end>LIMIT,progressEnd:book.rank+(current?actual.fraction??.5:0)+(current?1-(actual.fraction??.5):1)*Math.min(1,(LIMIT-cursor)/duration)});if(b)result.blocks.push(b);cursor=end;
 }
 result.note=(result.hasElementary?'초등 기적의 계산법 2021판 기준 계획 예시 · 주 '+daysPerWeek+'일 · 하루 1장 · 한 권 50일분(약 '+Number(fullWeeks.toFixed(1))+'주). ':'')+'중등은 중학연산 1AB → 중학도형 1권 → 연산 2AB → 도형 2권 → 연산 3AB → 도형 3권을 각각 2개월씩 이어갑니다. '+(I.progressValue(a,'calcStatus')?'현재 과정은 입력한 완료 분량을 반영했습니다.':'분량을 입력하지 않은 이전 계획은 절반이 남은 가정입니다.')+' 재복습·휴일은 별도입니다. 다음 과정은 정확도와 풀이를 확인한 뒤 조정합니다.';
 return result;
}
function renderCalculationChoices(plan){return`<section class="calculation-routine" aria-label="연산 연습 빈도"><strong>연산·도형의 독립 과정</strong>${plan.hasElementary?`<div role="group" aria-label="초등 연산 주당 연습 일수">${[5,3].map(days=>`<button type="button" data-calc-days="${days}" aria-pressed="${plan.daysPerWeek===days}">초등 연산 주 ${days}일 · 하루 1장</button>`).join('')}</div>`:''}<p>${esc(plan.note)}</p>${plan.hasElementary?`<a href="${plan.source}" target="_blank" rel="noopener">초등 교재 분량 근거</a>`:''}</section>`;}
function renderCalculationGraph(plan){
 const axes='<div class="transition-axis-buttons" role="group" aria-label="그래프의 영역">'+[['school','교과'],['comp','사고력'],['calc','연산']].map(([id,title])=>`<button type="button" data-transition-kind="axis" data-transition-value="${id}" aria-pressed="${id==='calc'}">${title}</button>`).join('')+'</div>';
 if(!plan.supported||!plan.blocks.length)return`<section class="calculation-routine"><h3>연산 학습 계획</h3>${axes}<p>${esc(plan.note)}</p></section>`;
 const blocks=plan.blocks,first=blocks[0].rank,last=blocks.at(-1).rank+1,min=first,max=Math.max(first+1,last),x=n=>70+n/24*900,y=n=>330-(n-min)/(max-min)*270;
 const points=[[0,first+(blocks[0].completedFraction||0)],...blocks.map(b=>[b.end,b.progressEnd])];
 return`<section class="calculation-routine calculation-graph"><h3>연산·도형 과정별 계획</h3>${axes}${renderCalculationChoices(plan)}<div class="calculation-chart" tabindex="0" role="region" aria-label="연산 분량에 따른 계획 그래프"><svg viewBox="0 0 1000 390" role="img" aria-label="선택한 연습 일수에 따른 연산 권별 참고 일정">${[0,6,12,18,24].map(n=>`<path d="M${x(n)} 50V330" stroke="#dbe3ee"/><text x="${x(n)}" y="360" text-anchor="middle">${n}개월</text>`).join('')}${Array.from({length:max-min+1},(_,i)=>min+i).map(n=>`<path d="M70 ${y(n)}H970" stroke="#dbe3ee"/><text x="58" y="${y(n)+5}" text-anchor="end">${n<=12?n+'권':n===19?'다음 확인':'중'+Math.ceil((n-12)/2)+' '+(n%2?'연산':'도형')}</text>`).join('')}<polyline points="${points.map(([a,b])=>x(a)+','+y(b)).join(' ')}" fill="none" stroke="#486b94" stroke-width="4"/></svg></div><p>교재 분량에 따른 일정 비교입니다. 권을 마쳤다고 숙달이나 상위 레벨 도달을 뜻하지 않습니다.</p></section>`;
}
function withoutDepthSlots(blocks,gaps,anchor,horizon=LIMIT){
 const removedBefore=point=>gaps.filter(g=>g.coveredByDepth).reduce((n,g)=>n+Math.max(0,Math.min(point,g.end+1-anchor)-Math.max(0,g.start-anchor)),0);
 return blocks.map(b=>({...b,start:rounded(Math.max(0,b.start-removedBefore(b.start))),end:rounded(Math.min(horizon,b.end-removedBefore(b.end))),cadence:'parallel'})).filter(b=>b.end>b.start);
}
const SUPPLEMENT_CHOICES=[['covered','현재 수업·부교재에서 이미 배워요'],['needed','현재 수업 외에 보완이 필요해요'],['review','아직 확인이 필요해요']];
function chooseSupplement(answers,fields,choice){
 return{version:1,signature:G.context(answers,fields).signature,choice:SUPPLEMENT_CHOICES.some(([id])=>id===choice)?choice:null};
}
function renderSupplementChoices(m){
 if(!m.supplementEligible)return'';
 const message=m.supplementChoice==='covered'?'현재 수업·부교재에서 배우는 문장제·도형을 이어갑니다. 같은 내용을 별도 보충으로 더하지 않습니다.':m.supplementEnabled?'현재 수준에 맞는 문제해결의 길잡이·소마 도형을 꾸준히 병행합니다. 소마 수업과 겹치는 부분은 제외하고 부족한 내용부터 살펴봅니다.':m.supplementChoice==='review'?'현재 수업에서 배우는 범위와 혼자 해결하는 모습을 먼저 확인합니다. 확인 전에는 별도 보충을 추가하지 않습니다.':'현재 수업에서 이미 배우는 내용인지 먼저 확인합니다. 현재 수업·부교재와 겹치는 내용은 중복으로 배정하지 않습니다.';
 return`<section class="supplement-choice" aria-label="초1·2 문장제·도형 학습 확인"><strong>문장제·도형은 지금 어떻게 배우고 있나요?</strong><div role="group" aria-label="현재 수업과 보충 필요">${SUPPLEMENT_CHOICES.map(([id,title])=>`<button type="button" data-supplement="${id}" aria-pressed="${m.supplementChoice===id}">${title}</button>`).join('')}</div><p aria-live="polite">${message}</p></section>`;
}
// 중등 심화 줄 (원장님 2026-11-11): 낮은 레벨은 쎈 또는 RPM, 중간 레벨은 쎈과 일품, 그 위 레벨은 쎈과 에이급.
// 레벨을 낮음·중간·위로 나누는 선은 새로 만들지 않고 2026-10-20 표준 세 묶음(planner.js BAND)을 그대로 쓴다:
// C 천천히형 L10~L13 = 낮음, B 예시형 L4~L9 = 중간, A 선행형 L0~L3 = 위. 영과고형(D)은 기존 심화서가 에이급이라 위로 본다.
// 세 묶음과 낮음·중간·위의 짝은 원장이 2026-11-11에 확인했다.
// 교재 이름은 교재 난이도 지도(planner-math-books-data.js)의 표기와 같게 둔다.
const MIDDLE_DEPTH=Object.freeze({
 C:Object.freeze({tier:'low',levels:'L10~L13',books:Object.freeze(['쎈 중등','RPM 중학']),join:' 또는 '}),
 B:Object.freeze({tier:'middle',levels:'L4~L9',books:Object.freeze(['쎈 중등','일품 중등']),join:' + '}),
 A:Object.freeze({tier:'high',levels:'L0~L3',books:Object.freeze(['쎈 중등','에이급수학']),join:' + '})
});
function middleDepth(band){const rule=MIDDLE_DEPTH[band==='D'?'A':band]||MIDDLE_DEPTH.B;return{...rule,title:rule.books.join(rule.join)};}
const MIDDLE_DEPTH_SOURCE='level-depth-rule';
const middleDepthExtra=(rule,stage)=>({source:MIDDLE_DEPTH_SOURCE,stage,proposed:true,books:[...rule.books],depthTier:rule.tier});
// 24개월 끝에서 잘려 한 달 남짓만 보이는 마지막 칸은 긴 교재 이름이 줄 전체를 높이지 않게 글자를 숨긴다(이름과 기간은 aria-label·상세 표·팝업에 남는다).
const compactTail=b=>b&&b.endClipped&&b.end-b.start<1.5?{...b,compact:true}:b;
// 초등 심화를 마친 다음의 중등 심화. 앞 심화가 끝난 뒤, 그리고 교과가 그 학기를 시작한 뒤에만 놓는다(심화가 교과를 앞서지 않는다).
// 한 학기 길이는 같은 레벨표의 중등 교과 한 학기와 같다. 교과 일정을 모르는 학기부터는 만들지 않는다.
function middleDepthChain({band,after,schoolBlocks,sourceRows,passed}){
 const rule=middleDepth(band),out=[];let cursor=Math.max(0,after);
 for(const [n,stage] of P.MID.entries()){
  const lesson=schoolBlocks.find(b=>b.stage===stage&&!b.highPhase);
  if(!lesson&&!passed(14+n))break;
  const row=sourceRows.find(r=>G.stage(r[0],'school')===stage),full=row?row[2]-row[1]+1:(P.BAND[band]||P.BAND.B).midLen;
  const start=Math.max(cursor,lesson?lesson.start:0),block=clipped(stage+' '+rule.title,start,start+full,'deep-middle-'+(14+n),'deep',middleDepthExtra(rule,stage));
  if(!block)break;
  out.push(compactTail(block));cursor=start+full;
 }
 return out;
}
function model(answers={},fields={},options={}){
 const a=I.effective(answers),c=G.comparison(a,fields),source=(global.PLANNER_LEVELS||[]).find(l=>l.id===c.best),detail=global.PLANNER_STANDARD_DETAILS?.[c.best],levelNumber=source?Number(source.id.slice(1)):null;
 const defaultPattern=a.thinkingExperience==='yes'?'thinking':levelNumber!==null&&levelNumber>=10?'deep':'thinking';
 const pattern=['thinking','deep'].includes(options.pattern)?options.pattern:defaultPattern;
 const band=levelNumber===null?(fields.band||'B'):levelNumber<=3?'A':levelNumber<=9?'B':'C';
 const school=lane('school',a,c),thinking=lane('thinking',a,c),deep=lane('deep',a,c),calc=lane('calc',a,c);
 // Reported depth is already an independent course; a suggested pattern cannot replace it.
 const independentDepth=deep.status==='known';
 const schoolParallel=pattern==='thinking'||independentDepth||deep.status==='unknown';
 let profile=null;try{profile=I.profile(a,{...fields,band:fields.band||'B'});}catch{}
 fillIndependent(school,a,c,source,profile);

 const calcPlan=calculationPlan(a,fields,options.calcDaysPerWeek);calc.blocks=calcPlan.blocks;calc.source=calcPlan.supported?'publisher-workload':null;calc.anchor=calcPlan.blocks[0]?.stage;calc.note=calcPlan.note;if(calcPlan.supported&&calcPlan.hasElementary)calc.current='기적의 계산법 · '+calc.current;
 if(schoolParallel&&detail?.elementaryMode?.id==='application-then-depth'&&school.anchor!==null)school.blocks=withoutDepthSlots(fromSource(source.school,school.anchor,'school','school',{horizon:Infinity}),detail.schoolGaps||[],school.anchor);
 const thinkingVolumeDone=a.parentFlow?.statuses?.thinking==='done'&&a.parentFlow?.bookLevels?.thinking;
 if(thinkingVolumeDone)thinking.note='마친 권·단계 다음에 공부할 범위를 확인한 뒤 일정을 잡아요.';
 else fillIndependent(thinking,a,c,thinkingSource(c),profile);
 // The same school calendar without the 24-month cut, for depth and science anchors.
 let fullSchool=[];
 if(source&&school.anchor!==null){
  fullSchool=fromSource(source.school,school.anchor,'school-reference','school',{horizon:Infinity});
  if(schoolParallel&&detail?.elementaryMode?.id==='application-then-depth')fullSchool=withoutDepthSlots(fullSchool,detail.schoolGaps||[],school.anchor,Infinity);
 }
 const actualSchoolAxis=c.axes.find(x=>x.id==='school'),schoolIndex=P.MID.indexOf(actualSchoolAxis?.stage);
 const schoolPassed=n=>!!actualSchoolAxis?.ready&&(I.highBook(a.schoolBook)||schoolIndex>=0&&(14+schoolIndex>n||14+schoolIndex===n&&actualSchoolAxis.done));
 if(independentDepth){
  deep.blocks=profileBlocks(profile,'deep');deep.source='current-profile';deep.anchor=deep.blocks[0]?.stage||null;
  // A reported elementary depth book ends at 6-2. The middle-school part follows the level rule;
  // a reported middle or high depth book keeps its own reported course untouched.
  // 맞춤 계획(I.buildPlan)이 붙이는 6-2 뒤 중등 칸은 여기서 레벨 규칙으로 다시 만든다(중복 방지).
  if(a.deepCourse==='elem'&&!I.middleBook(a.deepBook)&&!I.highBook(a.deepBook))deep.blocks=deep.blocks.filter(b=>/^[1-6]-[12]$/.test(b.stage||''));
  if(a.deepCourse==='elem'&&!I.middleBook(a.deepBook)&&!I.highBook(a.deepBook)&&school.blocks.length&&!deep.blocks.some(b=>b.endClipped)){
   deep.blocks.push(...middleDepthChain({band,after:Math.max(0,...deep.blocks.map(b=>b.end)),schoolBlocks:fullSchool.length?fullSchool:school.blocks,sourceRows:source?.school||[],passed:schoolPassed}));
  }
  deep.note=deep.blocks.length?'현재 심화 교재·범위에서 별도로 이어가는 과정입니다. 교과와 사고력의 진도는 유지합니다.':'현재 심화 과정 이후 교재·범위는 풀이를 확인한 뒤 연결합니다.';
 }else if(pattern==='deep'&&deep.status!=='unknown'&&school.blocks.length&&source&&school.anchor!==null){
  // This is a proposed standard only when no independent depth course is reported.
  const elementary=(detail?.school2||[]).filter(b=>/^[1-6]-[12]$/.test(b.stage||'')||!/중|공통|고등/.test(b.title)&&/최상위/.test(b.title));
  deep.blocks=fromSource(elementary,school.anchor,'deep','school',{all:true});deep.source='standard-depth';deep.anchor=school.anchor;
  const rule=middleDepth(band);
  for(const block of school.blocks){if(!/^중[1-3]-[12]$/.test(block.stage||''))continue;
   deep.blocks.push(compactTail({...block,id:'deep-current-policy-'+block.id,title:block.stage+' '+rule.title,kind:'deep',...middleDepthExtra(rule,block.stage)}));
  }
  if(deep.blocks.length)deep.status='proposed';
  deep.note=deep.blocks.length?'아직 별도로 공부 중인 심화가 없을 때 비교하는 표준 심화 과정입니다.':'이 범위의 심화 교재는 현재 학습과 풀이를 확인한 뒤 연결합니다.';
 }else deep.note=deep.status==='unknown'?'현재 심화 교재와 범위를 확인한 뒤 연결합니다.':deep.status==='none'?'아직 시작하지 않은 영역입니다. 시작 교재는 조정 단계에서 선택할 수 있습니다.':'현재 심화 학습을 선택하면 과정이 연결됩니다.';
 if(band==='C')school.blocks=school.blocks.map(block=>/^중/.test(block.stage||'')&&block.source==='level-table'?{...block,title:block.stage+' '+I.standardBook('C','mid','school'),source:'current-engine-C'}:block);
 let scienceAnchor=null;
 if(source&&school.anchor!==null){
  const middle=fullSchool.find(b=>b.stage==='중2-1');
  if(middle)scienceAnchor=middle.end;
  else{const raw=source.school.find(b=>G.stage(b[0],'school')==='중2-1');if(raw&&raw[2]+1<=school.anchor)scienceAnchor=raw[2]+1-school.anchor;}
 }
 const lastSchoolEnd=Math.max(0,...school.blocks.map(b=>b.end));
 if(school.blocks.length&&lastSchoolEnd<LIMIT)school.note='표준 자료에 있는 교과 일정은 '+monthAt(fields,Math.max(0,Math.ceil(lastSchoolEnd)-1)).label+'까지입니다. 이후 교재와 기간은 맞춤 조정에서 선택합니다. 공통수학 등 다음 과정은 그때의 이해도와 학습량에 맞춰 이어갑니다.';
 const actualSchool=c.axes.find(x=>x.id==='school');
 // Keep the reported current book visible, even when its name differs from the standard example.
 if(actualSchool?.ready&&!actualSchool.done&&a.schoolBook&&!I.special(a.schoolBook))school.blocks=school.blocks.map(block=>block.current&&block.stage===actualSchool.stage?{...block,title:actualSchool.stage+' '+I.bookName(a.schoolBook),reported:true}:block);
 let highReadyAt={},highWarnings=[];
 if(!fields.internationalCalendar&&global.PlannerHighStudy&&global.PlannerCurriculum){
  const actual=global.PlannerCurriculum.actual(a,'school',fields),actualDeep=global.PlannerCurriculum.actual(a,'deep',fields),middle=school.blocks.find(b=>b.stage==='중3-2'&&!b.continues&&!b.endClipped);
  const highStart=actual&&(I.highSubjects.includes(actual.stage)||actual.stage==='중3-2'&&actual.done)?0:middle?.end??null;
  const h=global.PlannerHighStudy.apply({schoolLane:school,deepLane:deep,actualSchool:actual,actualDeep,actualAdditionalDeep:I.additionalDeep(a,fields),subjects:I.highSubjects,highStart,months:options.highMonths||6,state:options.highStudy,limit:LIMIT});
  Object.assign(school,h.schoolLane);Object.assign(deep,h.deepLane);highReadyAt=h.readyAt;highWarnings=h.warnings;
  if(school.blocks.some(b=>b.highPhase)){school.note='고등은 같은 과목의 개념과 쎈을 함께 공부한 뒤, 다음 과목의 선행과 앞 과목의 심화를 병행합니다. 유형 수행은 개념 교재와 따로 기록하며 기간은 조정할 수 있습니다.';school.status='known';}
  if(deep.blocks.some(b=>b.highPhase)&&deep.status!=='known')deep.status='proposed';
 }
 const lanes=[school,thinking,deep,calc];for(const row of lanes)row.blocks.sort((x,y)=>x.start-y.start||x.end-y.end);
 const ready=!!I.gradeChoice(a,fields)&&school.blocks.length>0,months=ready?Array.from({length:LIMIT},(_,i)=>({...monthAt(fields,i),grade:Number.isFinite(c.now)?I.labelMonth(c.now+i).replace(/\s+\d+월$/,''):''})):[];
 // L is a curriculum reference, not evidence of Soma attendance or topic coverage.
 // Ignore the former boolean/threshold policy; a choice must match this child's current learning.
 const supplementEligible=!fields.internationalCalendar&&['1','2'].includes(String(I.gradeChoice(a,fields)));
 const decision=options.supplement,supplementChoice=supplementEligible&&decision?.version===1&&decision.signature===c.signature&&SUPPLEMENT_CHOICES.some(([id])=>id===decision.choice)?decision.choice:null;
 const supplementEnabled=supplementChoice==='needed';
 const supplements=[];
 if(supplementEnabled){
  const beyond=months.findIndex(d=>!/^초[12]$/.test(d.grade)),end=beyond<0?LIMIT:beyond;
  for(const item of [{id:'supportWords',label:'문장제 보충',title:'문제해결의 길잡이',method:'문제를 읽고 조건·그림·식을 연결하며 부족한 유형을 보완합니다.'},{id:'supportGeometry',label:'도형 보충',title:'소마 도형',method:'도형을 관찰하고 비교하며 설명하는 연습을 꾸준히 병행합니다.'}]){
   const row={...item,current:'수업과 겹치지 않는 내용 · 지속 병행',status:'proposed',note:'초1·2에서 현재 수업 외 보완이 필요하다는 선택입니다. 수업·부교재와 겹치는 부분은 제외하고, 단계와 권별 이수 기간은 따로 확인합니다.',blocks:end>0?[{id:item.id+'-steady',title:item.title+' · 꾸준히 병행',kind:item.id,start:0,end,current:false,source:'user-supplement-policy',sustained:true}]:[]};
   supplements.push(row);lanes.push(row);
  }
 }
 const sequential=!schoolParallel&&detail?.elementaryMode?.id==='application-then-depth';
 const stages=(sequential?[...school.blocks,...deep.blocks.filter(b=>/^[1-6]-[12]$/.test(b.stage||''))]:school.blocks).sort((x,y)=>x.start-y.start||x.end-y.end).slice(0,3);
 const assumptions=[
  '현재 교재와 완료 분량을 출발점으로 잡은 24개월 계획입니다. 완료한 교재는 다음 과정부터 연결합니다.',
  '입력한 단원·회차·쪽수 비율로 남은 기간을 계산합니다. 분량을 모르면 전체 과정을 우선 잡습니다. 이전 저장에 분량 입력이 없으면 절반 진행 가정이 남아 있으니 현재 진도를 다시 확인해 주세요.',
  '교과·사고력·심화·연산은 각각 선택한 현재 교재에서 시작합니다. 한 영역의 진도를 바꾸어도 다른 영역의 교재·기간을 자동으로 바꾸지 않습니다.',
  '아직 정하지 않은 과정은 현재 교재와 남은 분량을 확인한 뒤 이어서 설계합니다.',
  '매달 혼자 풀고 설명하는 모습을 확인하고, 어려운 단원에 필요한 시간을 더해 주세요.'
 ];
 if(sequential)assumptions.push('응용 3개월 다음에 같은 학기의 심화 2개월을 공부합니다. 교과선이 평평한 두 달은 심화에 집중하는 기간입니다.');
 else if(detail?.elementaryMode?.id==='application-then-depth')assumptions.push(independentDepth?'이미 별도로 진행 중인 심화가 있어 교과 뒤에 표준 심화 2개월을 추가하지 않습니다. 현재 심화의 범위·기간과 사고력·연산은 각각 별도로 이어갑니다.':deep.status==='unknown'?'현재 교과 일정부터 이어갑니다. 심화 교재와 범위를 확인하면 함께 계획할 수 있습니다.':'교과·사고력 중심 구성에서는 교과 뒤의 별도 심화 2개월을 배정하지 않고 다음 교과를 잇습니다. 다른 영역의 현재 출발점은 그대로 유지합니다.');
 if(band==='C')assumptions.push('중등 교과는 개념원리로 개념을 배우고, 쎈 또는 RPM으로 유형을 다집니다. 에이급 등 더 어려운 심화서는 현재 풀이를 보고 따로 선택합니다.');
 const depthRule=deep.blocks.some(b=>b.source===MIDDLE_DEPTH_SOURCE)?middleDepth(band):null;
 const depthRuleNote=depthRule?'중등 심화 교재는 학습 레벨에 따라 달라집니다. '+MIDDLE_DEPTH.C.levels+'은 쎈 또는 RPM, '+MIDDLE_DEPTH.B.levels+'는 쎈과 일품, '+MIDDLE_DEPTH.A.levels+'은 쎈과 에이급입니다. 이 계획은 '+(c.best?c.best+' 기준이라 ':'')+depthRule.title+'으로 잡았습니다. 실제 풀이를 보고 교재를 바꿀 수 있습니다.':'';
 if(depthRuleNote)assumptions.push(depthRuleNote,independentDepth?'중등 심화는 지금 하는 초등 심화를 마친 뒤, 교과에서 그 학기를 시작한 다음에 이어갑니다. 한 학기 길이는 중등 교과 한 학기와 같게 잡았습니다.':'중등 심화는 교과와 같은 학기를 함께 공부하는 일정으로 잡았습니다.');
 if(Object.keys(highReadyAt).length)assumptions.push('고등 개념·쎈 병행 → 다음 과목 선행 + 앞 과목 심화. 기본정석의 완료를 쎈 완료로 간주하지 않습니다.',...highWarnings);
 assumptions.push(calcPlan.note);
 if(supplementEligible)assumptions.push('초1·2 문장제·도형 보충은 현재 수업에서 부족한 부분이 있을 때 추가합니다. 문제해결의 길잡이·소마 도형 중 수업과 겹치지 않는 내용을 골라 주세요.');
 if(supplementEnabled)assumptions.push('문제해결의 길잡이와 소마 도형 중 수업과 겹치지 않는 내용을 꾸준히 병행합니다. 표시 범위는 병행할 시기이며 한 권의 이수 기간이 아닙니다. 현재 단계와 풀이를 보고 조정합니다.');
 // The long view uses the anchored reference sequence beyond the editable calendar.
 const longSchoolStages=fullSchool.filter(block=>block.stage).map(({stage,start})=>({stage,start}));
 const levelMatches={};
 const commonMath=/^공통수학[12]$/.test(a.schoolHigh||'')&&I.highBook(a.schoolBook);
 for(const axis of c.axes){
  const highStage=axis.id==='school'&&commonMath?a.schoolHigh:null;
  const stage=axis.ready&&(axis.stage||highStage);
  if(!stage)continue;
  let distance=Infinity;
  for(const level of c.levels){
   const comparison=level.axes.find(item=>item.id===axis.id);
   if(comparison?.referenceStage!==stage)continue;
   const sourceRows=highStage?(global.PLANNER_LEVELS||[]).find(row=>row.id===level.id)?.school:null;
   const block=sourceRows?.find(row=>G.stage(row[0],'school')===highStage&&row[1]<=c.now&&c.now<=row[2]);
   const anchor=block?block[1]+(block[2]-block[1])*axis.fraction:comparison.anchor;
   const gap=anchor==null?Infinity:Math.abs(c.now-anchor);
   if(gap>=distance)continue;
   distance=gap;levelMatches[axis.id]=level.id;
  }
 }
 const composition=['교과',...(thinking.status==='known'||pattern==='thinking'?['사고력']:[]),...(independentDepth||pattern==='deep'||deep.blocks.some(b=>b.highPhase)?['심화']:[]),'연산'].join(' · ');
 return{ready,pattern,composition,highReadyAt,highWarnings,independentDepth,depthRule:depthRule?{tier:depthRule.tier,books:[...depthRule.books],title:depthRule.title}:null,depthRuleNote,scienceAnchor,level:c.best||null,levelLabel:c.best?G.levelLabel(c,c.best):'현재 학습에서 시작',band,lanes,months,stages,longSchoolStages,levelMatches,now:c.now,horizon:LIMIT,sequential,calcPlan,supplementEligible,supplementChoice,supplementEnabled,supplements,assumptions,partial:lanes.some(l=>!l.blocks.length),reason:ready?'':school.note||'현재 교과와 진도를 선택하면 표준 계획을 먼저 보여드립니다.'};
}
function period(m,b){const start=monthAt({year:m.months[0]?.year,mon:m.months[0]?.month},Math.floor(b.start)),end=monthAt({year:m.months[0]?.year,mon:m.months[0]?.month},Math.max(0,Math.ceil(b.end)-1));return start.label+(start.label===end.label?'':' – '+(start.year===end.year?end.month+'월':end.label));}
function renderSummary(m){return`<div class="standard-summary"><div><small>현재 공부에서 이어지는 표준 계획</small><strong>${esc(m.composition)}</strong></div><span>${esc(m.levelLabel)}</span>${Object.keys(m.highReadyAt||{}).length?'<button type="button" data-high-study-open>고등 개념·쎈·심화</button>':''}</div>`;}
function supplementFaq(m){return (m.supplementEligible?[m.supplementEnabled?{question:'보충학습은 소마 수업과 어떻게 나누면 좋을까요?',answer:'소마 등 현재 수업에서 이미 다루는 내용은 반복해서 배정하지 않고, 부족한 문장제·도형부터 골라 꾸준히 보완합니다. 문제해결의 길잡이는 조건을 그림·식으로 연결하는지, 소마 도형은 관찰하고 비교하며 설명하는지 살펴봅니다. 가로 막대는 병행할 시기이며 한 권의 이수 기간이 아닙니다.'}:m.supplementChoice==='covered'?{question:'수업·부교재에서 이미 배우는데 보충 교재를 더 해야 하나요?',answer:'현재 수업·부교재에서 문장제·도형을 이미 배우므로 같은 내용을 별도 보충으로 더하지 않습니다. 수업 내용을 혼자 해결하고 풀이를 설명하는지 살펴보세요. 특정 내용이 계속 어렵다면 그 부분만 담당 선생님과 확인한 뒤 보완합니다.'}:{question:'문장제·도형 보충이 필요한지는 어떻게 확인하나요?',answer:'현재 수업이 있다면 다루는 범위와 혼자 해결하는 모습을 먼저 확인합니다. 현재 수업·부교재에서 이미 배우는 내용은 중복 배정하지 않습니다. 초1·2에서 수업 외 보완이 필요한 경우 문제해결의 길잡이·소마 도형 중 부족한 내용을 꾸준히 이어갑니다.'}]:[]);}
function faq(m){return[
 ...supplementFaq(m),
 {question:'응용 다음에 같은 학기 심화를 공부하는 이유는 무엇인가요?',answer:m.sequential?'이 표준은 초등 한 학기를 응용 3개월과 심화 2개월로 구성합니다. 새 학기로 넘어가기 전에 같은 개념을 낯선 조건에 적용하고 풀이를 설명하는 시간을 둡니다. 이미 진행 중인 응용 과정은 남은 부분부터 이어갑니다.':'현재 공부하는 교과·사고력·심화·연산은 각자의 출발점에서 나란히 이어집니다. 별도로 공부 중인 심화가 있다면 교과 뒤에 같은 학기의 표준 심화를 추가로 배정하지 않습니다.'},
 {question:'교과·사고력·심화·연산 진도가 서로 달라도 괜찮나요?',answer:'네 영역은 서로 다른 출발점으로 기록했습니다. 각 영역은 선택한 현재 교재에서 이어지고, 교과 학년만으로 다른 영역의 더 높은 권을 배정하지 않습니다. 아직 시작하지 않은 영역과 잘 모르는 영역도 구분해 두었습니다.'},
 {question:'지금 하는 심화 교재가 표준 계획과 다르면 어떻게 하나요?',answer:'현재 심화가 확인되면 그 교재와 학기에서 별도로 이어갑니다. 예를 들어 교과 5-2·심화 4-1을 공부하면 두 범위를 각각 유지하며, 사고력과 연산도 따로 이어집니다. 아직 시작하지 않은 심화의 표준 제안과 실제 진행 중인 심화는 구분합니다.'}
 ];}
function renderQuestionList(items){return items.length?`<div class="standard-faq pathway-parent-questions">${items.map(x=>`<details><summary>${esc(x.question)}</summary><p>${esc(x.answer)}</p></details>`).join('')}</div>`:'';}
function renderFAQ(m){return renderQuestionList(faq(m));}
function renderSupplementQuestions(m){return renderQuestionList(supplementFaq(m));}
function render(m,options={}){
 const tone=b=>Math.max(0,m.lanes.find(row=>row.blocks.some(x=>x.id===b.id))?.blocks.findIndex(x=>x.id===b.id)??0)%2;
 const routine=m.calcPlan?.supported?renderCalculationChoices(m.calcPlan):'';
 const supplements=renderSupplementChoices(m);
 const summary=options.summary===false?'':renderSummary(m);
 const tail=row=>{const end=Math.max(0,...row.blocks.map(b=>b.end));return row.id==='school'&&row.blocks.length&&end<LIMIT?`<span class="standard-lane-tail" style="position:absolute;left:${end/LIMIT*100}%;width:${(LIMIT-end)/LIMIT*100}%" title="${esc(row.note)}" aria-label="이후 교재·기간 선택 전">${LIMIT-end<1?'…':LIMIT-end<2?'다음 과정 선택 전':'이후 교재·기간 선택 전'}</span>`:'';};
 if(!m.ready)return`<section class="standard-roadmap standard-pending">${summary}<p>${esc(m.reason)}</p></section>`;
 const groups=[];m.months.forEach((d,i)=>{const name=d.year+'년 '+d.quarter+'분기';if(groups.at(-1)?.name===name)groups.at(-1).count++;else groups.push({name,start:i,count:1});});
 const endNote=m.lanes.find(row=>row.id==='school')?.note;
 const pendingNote=endNote?`<p class="standard-source-end">${esc(endNote)}</p>`:'';
 // 월별 표 바로 아래에만 보인다. 지도 보기에서는 달력이 접혀 있어 '기간과 연결 기준' 안에만 둔다.
 const depthRuleNote=m.depthRuleNote?`<p class="standard-source-end standard-depth-rule">${esc(m.depthRuleNote)}</p>`:'';
 const assumptions=`<details class="standard-assumptions"><summary>표준 계획의 기간과 연결 기준</summary><ul>${m.assumptions.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></details>`;
 const displayRows=m.lanes.flatMap(row=>{const extra=row.blocks.filter(b=>b.additional);return extra.length?[{...row,blocks:row.blocks.filter(b=>!b.additional)},...extra.map(b=>({...row,label:row.label+' · 추가 현재 심화',current:b.title,blocks:[b],note:''}))]:[row];});
 const calendar=`<div class="standard-calendar" tabindex="0" aria-label="24개월 영역별 학습 일정"><div class="standard-calendar-inner"><div class="standard-quarter-axis" style="display:grid;grid-template-columns:repeat(24,minmax(0,1fr))">${groups.map(g=>`<span style="grid-column:${g.start+1}/span ${g.count}">${esc(g.name)}</span>`).join('')}</div><div class="standard-month-axis" style="display:grid;grid-template-columns:repeat(24,minmax(0,1fr))">${m.months.map(d=>`<span><small>${esc(d.grade)}</small>${d.month}월</span>`).join('')}</div><div class="standard-lanes">${displayRows.map(row=>`<section class="standard-lane" data-lane="${row.id}" data-study-area="${row.id}"><header><strong>${esc(row.label)}</strong><span>${esc(row.current)}</span></header><div class="standard-lane-track">${row.blocks.map(b=>`<button type="button" class="standard-block ${b.current?'is-current':''}${b.end-b.start<.75||b.compact?' is-sliver':''}" data-course-tone="${tone(b)}" data-standard-block="${esc(b.id)}" style="left:${b.start/LIMIT*100}%;width:${(b.end-b.start)/LIMIT*100}%" aria-label="${esc(row.label+' · '+b.title+' · '+period(m,b))}"><strong>${esc(row.id==='calc'?b.title.replace('기적의 계산법 ' ,''):b.title)}</strong><small>${b.weeks?'약 '+Number(b.weeks.toFixed(1))+'주 · ':b.fullMonths?'과정 '+b.fullMonths+'개월 · ':''}${esc(period(m,b))}${b.continues?' · 이후 계속':''}</small></button>`).join('')||`<p class="standard-lane-empty">${esc(row.note)}</p>`}${tail(row)}</div></section>`).join('')}</div></div></div>`;
 if(options.view==='table')return`<section class="standard-roadmap">${summary}<h3 class="horizontal-plan-title">월별 세부 로드맵</h3>${calendar.replace('class="standard-calendar"','class="standard-calendar horizontal-course-grid"')}${pendingNote}${depthRuleNote}${routine}${supplements}<details class="horizontal-plan-details"><summary>교재별 기간 상세</summary><div class="standard-table-wrap"><table class="standard-table"><caption>표준 교재와 월별 과정</caption><thead><tr><th>영역</th><th>기간</th><th>공부할 교재·과정</th></tr></thead><tbody>${m.lanes.map(row=>row.blocks.length?row.blocks.map(b=>`<tr data-study-area="${row.id}" data-course-tone="${tone(b)}"><th scope="row">${esc(row.label)}</th><td>${esc(period(m,b))}</td><td>${esc(b.title)}${b.reported?' · 현재 교재':''}</td></tr>`).join(''):`<tr data-study-area="${row.id}"><th scope="row">${esc(row.label)}</th><td>연결 전</td><td>${esc(row.current)}<small>${esc(row.note)}</small></td></tr>`).join('')}</tbody></table></div></details>${assumptions}</section>`;
 return`<section class="standard-roadmap">${summary}<div class="standard-landscape" style="background-image:url('assets/learning-landscape-20261023.png')"><div class="standard-stage-cards">${m.stages.map((b,i)=>`<button type="button" class="standard-stage" data-study-area="${b.kind}" data-course-tone="${tone(b)}" data-standard-block="${esc(b.id)}"><small>${i===0?'현재부터':i===1?'다음 과정':'그다음 과정'} · ${esc(label(b.kind))}</small><strong>${esc(b.title)}</strong><span>${esc(period(m,b))}</span></button>`).join('')}</div></div>${calendar}${pendingNote}${routine}${supplements}${assumptions}</section>`;
}
global.PlannerStandard=Object.freeze({model,render,renderSummary,faq,renderFAQ,renderQuestions:renderFAQ,calculationPlan,renderCalculationGraph,chooseSupplement,renderSupplementChoices,renderSupplementQuestions});
})(window);
