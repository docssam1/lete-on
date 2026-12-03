/* Optional parent report overlays. See planner-parent-overview (course milestones),
 * planner-counselling-updates (초2 summer example) and planner-nute-guide.
 * Never add study blocks or infer admission, mastery, or exam dates. */
(function(g){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const term=s=>String(s||'').replace(/\s+/g,'').replace(/^초등?/,'').replace(/^중등/,'중');
function render(m,editable=false){
 const p=m.preparation||{},hw=p.hwangso===true,nt=p.nute===true;
 if((!hw&&!nt)||m.fields?.internationalCalendar||p.course==='foreign')return '';
 const hidden=id=>m.referenceOnly?.includes(id),scope=hidden('school')?{}:m.mathScopes?.school||{};
 const grade=Number(m.grade),age=Number(m.age),pre=m.grade==='pre';
 const stage=term(scope.stage),course=['elem','mid','high'].includes(p.course)?p.course:
   /^중/.test(stage)?'mid':/^[1-6]-[12]$/.test(stage)?'elem':
   /공통수학|미적분|대수|확률|기하/.test(stage)||grade>=10?'high':grade>=7?'mid':'elem';
 const elem=course==='elem',high=course==='high';
 const y=Number(m.fields?.year),mon=Number(m.fields?.mon);
 const base=Number.isInteger(y)&&y>=2020&&y<=2100&&Number.isInteger(mon)&&mon>=1&&mon<=12?y*12+mon-1:NaN;
 const ym=n=>Math.floor(n/12)+'년 '+(n%12+1)+'월';
 const blocks=id=>(hidden(id)?[]:m.lanes?.find(l=>l.id===id)?.blocks||[]).filter(b=>
  b.title&&!b.completed&&!b.sustained&&!b.examFocus&&!b.repeat&&b.instruction!==false&&b.advances!==false&&
  !['exam','review','support','preparation','academy'].includes(b.kind)&&
  !/복습|오답|점검|대비|테스트/.test(b.title)&&Number.isFinite(b.start)&&Number.isFinite(b.end)&&b.end>Math.max(0,b.start));
 function finish(id,match){
  const b=blocks(id).filter(match).sort((a,b)=>b.end-a.end)[0];
  return b&&!b.continues&&!b.endClipped&&!Number.isFinite(b.continuesTo)&&Number.isFinite(base)?base+Math.ceil(b.end):null;
 }
 function books(n){
  const at=n-base;
  return ['school','thinking','deep','calc'].map(id=>blocks(id).find(b=>b.start<=at&&at<b.end)?.title).filter(Boolean).join(' · ');
 }
 const last=elem?'6-2':'중3-2',done=!high&&stage===last&&scope.status==='done';
 const end=high||done?null:finish('school',b=>term(b.stage)===last);
 const review=done?'지금':end!==null?ym(end)+' 무렵':elem?'초6-2를 마친 뒤':'중3-2를 마친 뒤';
 const year2=pre&&age>=4&&age<=7?y+9-age:grade>=1&&grade<=2?y-(mon<3?1:0)+2-grade:NaN;
 const fall=year2*12+10;
 const target=Number.isFinite(base)&&fall>=base;
 const young=pre||grade>=1&&grade<=3;
 const elementarySelection=elem||young;
 const exampleMonth=target?fall:NaN;
 const chapter=(page,label)=>'<a target="_blank" rel="noopener" href="https://hs.gfieldacademy.net/seminar/2026/#'+page+'">'+label+'</a>';
 const video=(seconds,label)=>'<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=6jdIM1jiLPs&amp;t='+seconds+'s">'+label+'</a>';
 let seminar='';

 const names={enrolled:'합격 · 입반',declined:'합격 · 미입반',failed:'불합격'};
 const picked=Object.hasOwn(names,p.outcome)?p.outcome:'';
 function outcomes(){
  const keys=picked?[picked]:Object.keys(names);
  const select=editable?'<label class="pr-bull-select">황소 결과 <select data-hw-outcome><option value="">결과 전 · 모두 비교</option>'+
   Object.entries(names).map(([id,title])=>'<option value="'+id+'"'+(id===picked?' selected':'')+'>'+title+'</option>').join('')+'</select></label>':'';
  // Only the autumn example provides a projection anchor. Never derive an
  // exam month from a textbook completion date.
  const anchor=picked?base:exampleMonth;
  const steps=[
   [picked?'지금':'결과 직후',
    '배정반의 시작 학기를 확인하세요. 이미 배운 범위라면 어려운 문제의 풀이를 스스로 쓰는 데 집중하세요.',
    '지금 책에서 풀던 부분부터 이어가세요. 학원에서 다시 다룰 범위로 돌아갈 필요는 없어요.',
    '준비하면서 아이가 애쓴 점부터 짚어 주세요. 교과·심화는 이어가고, 시험 피드백이 있다면 해당 유형만 표시하세요. 피드백이 없으면 결과만으로 약점을 판단하지 마세요.'],
   ['한 달 뒤',
    young?'필기하느라 개념 설명을 놓치지는 않는지, 배운 내용으로 미션을 혼자 풀 수 있는지 보세요. 필즈 기하를 병행하면 겹치는 심화 숙제부터 줄여 주세요.':
    '수업 과제와 겹치는 심화 문제는 줄이세요. 새 교과를 병행할 여유가 있는지 숙제와 오답 정리에 드는 시간을 보세요.',
    '심화에서 조건이 바뀐 문제를 혼자 풀고 설명할 수 있다면, 기존 속도로 다음 교과를 이어가세요.',
    '표시한 유형은 유사문제로 다시 확인하세요. 별도 피드백이 없었다면 지금 교재에서 혼자 풀기 어려웠던 문제부터 보세요.'],
   ['세 달 뒤',
    '학원에서 배운 내용을 혼자 풀 수 있다면 다음 교과를 병행하세요. 숙제가 밀린다면 집에서 새로 배우는 분량을 줄여 주세요.',
    '교과는 다음 범위로, 심화는 아직 설명하기 어려운 유형 위주로 이어가세요.',
    '보완한 유형을 혼자 풀면 다음 진도로 가세요. 아이가 원할 때만 지점의 다음 선발·편입 기회를 확인하세요.']
  ];
  const rows=steps.map(([time,...notes],i)=>{
   const at=anchor+[0,1,3][i];
   const title=Number.isFinite(at)?'<small>'+ym(at)+' 무렵</small>':'';
   const plan=Number.isFinite(at)?books(at):'';
   return '<tr><th scope="row">'+time+title+(plan?'<small>'+esc(plan)+'</small>':'')+'</th>'+
    keys.map(k=>'<td data-label="'+names[k]+'">'+notes[Object.keys(names).indexOf(k)]+'</td>').join('')+'</tr>';
  }).join('');
  const heading=picked?names[picked]+' 후 학습 계획':'황소 합격·불합격 후의 학습 계획';
  const intro=picked?'현재 로드맵의 시작월부터 살펴봅니다.':Number.isFinite(anchor)?
    '초2 가을에 결과를 받는다고 가정한 일정입니다.':'결과를 받은 때부터 살펴보세요.';
  const current=!Number.isFinite(anchor)&&books(base);
  const next=blocks('school').filter(b=>b.start>0&&Number.isFinite(base)&&(!Number.isFinite(anchor)||base+b.start>=anchor+3)).sort((a,b)=>a.start-b.start)[0];
  const mid=elem&&blocks('school').find(b=>/^중(?:등)?\s*1-1/.test(b.stage||b.title)&&b.start>0);
  const middle=mid&&Number.isFinite(base)?'<p><strong>중등 시작 목표</strong> · '+ym(base+Math.floor(mid.start))+' 무렵 '+esc(mid.title)+'. 중등 진도는 선발 결과를 기다리지 않고 이어갈 수 있어요.</p>':'';
  const decision=elementarySelection&&picked!=='failed'?'<p>'+chapter(25,'합격 후 등록을 고민할 때')+
   ' · 초5 과정부터는 과제에 드는 시간이 늘 수 있어요. 수업과 숙제 때문에 지금의 교과 선행과 심화를 모두 쉬어야 한다면 등록을 권하지 않습니다. 배정반이 기대와 다르다면 그 반에서 아이가 새로 배울 게 무엇인지 살펴보세요.</p>':'';
  const retry=elementarySelection&&picked!=='enrolled'&&picked!=='declined'?
   '<p><strong>재지원·편입을 원한다면</strong> · 지점에 모집 시기와 자격, 편입할 반에서 이미 배운 범위를 확인하세요.</p>'+
   '<p>'+chapter(18,'2월 시험을 준비할 때')+' · 맞힌 문제도 아이에게 왜 그 식을 썼는지 물어보세요. 설명이 막힌 문제는 며칠 뒤 숫자를 바꿔 혼자 풀어 보세요. 여전히 어려운 유형을 다음 주에 연습하세요.</p>'+
   '<p>'+chapter(19,'다음 선발까지 여유가 있을 때')+' · 평소에는 교과 개념과 계산을 다지고, 방학에는 조건을 바꾼 문제를 풀어 보세요. 시험이 가까워지면 시간 안에 풀 순서를 정하고 답을 옮기는 연습을 하세요.</p>':'';
  const transfer=picked==='enrolled'||retry?'':'<p><strong>재지원·편입을 원한다면</strong> 다음 모집 때는 지점에 지원할 수 있는 반과 그 반이 이미 배운 범위를 확인하세요. 준비가 더 필요하면 현재 교재를 이어가며 지원 시기를 늦춰도 됩니다.</p>';
  const follow=next&&next!==mid?'<p><strong>기존 교과 일정</strong> · '+ym(base+Math.floor(next.start))+' 무렵 '+esc(next.title)+' 시작 예정</p>':'';
  const midEnd=finish('school',b=>term(b.stage)==='중1-2');
  const midCheck=midEnd!==null?' 우리 아이는 '+ym(midEnd)+' 무렵 중1 전 범위를 점검할 수 있을 것으로 예상돼요.':'';
  const alternative=young&&picked!=='enrolled'?'<p><strong>중등을 따로 이어간다면</strong> · 소마·필즈 자료집의 아카로드 블루 사파이어반은 중1 과정으로 선발하고 중2-1부터 수업한 사례예요. 초2 10월에 중1-2를 마친 L3는 11월 응시를, 11월에 중1-2를 시작한 L4는 다음 회차를 고려했어요. 아이가 중1 전 범위를 혼자 풀 수 있는지와 해당 회차의 모집 요강을 함께 보세요.'+midCheck+'</p>':'';
  const outlook=young?'<p><strong>중등 이후를 보면</strong> · L3·L4의 예시 경로는 중등 원리해설·에이급 병행 → 중등 대수·기하 심화와 공통수학 1·2 → KMO 입문 또는 이과 상위권 과정입니다.</p>':'';
  return '<div class="pr-bull-outcomes'+(picked?' pr-outcome-picked':'')+'"><h3>'+heading+'</h3>'+select+
   '<p>'+intro+' 교재는 기존 계획대로 공부할 때의 예상 범위입니다. 한 달 뒤와 세 달 뒤는 집에서 점검해 볼 시점입니다.</p>'+
   (current?'<p>현재 교재 · '+esc(current)+'</p>':'')+
   '<table class="pr-table"><thead><tr><th scope="col">시기 · 기존 교재</th>'+keys.map(k=>'<th scope="col">'+names[k]+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>'+follow+middle+decision+retry+transfer+alternative+outlook+'</div>';
 }
 const rows=[];
 if(hw&&!picked){
  if(elem||target){
   const basic=t=>/^1031\s*초급(?:\s|$)/.test(t||'');
   const complete=!hidden('thinking')&&basic(p.thinkingDone);
   const start=complete?null:finish('thinking',b=>basic(b.title));
   const advanced=!hidden('thinking')&&blocks('thinking').some(b=>b.start<=0&&/^1031\s*(중급|고급)/.test(b.title));
   const readiness=advanced?'지금 쓰는 사고력 교재에서':complete?'1031 초급을 마쳤다면':start!==null?'1031 초급을 마칠 예상 시점은 '+ym(start)+' 무렵이에요.':'1031 초급 수준의 문제를 다룰 때는';
   const prepAdvice='<p><strong>어디서 시작할까요?</strong> 초등 대비 강의에서는 여름방학 무렵 초4 교과·연산과 1031 초급 수준을 준비의 한 예로 들었습니다. '+(advanced?
    '지금 푸는 수준에서 조건을 바꿔 보세요. 헷갈리는 유형만 앞선 책에서 찾아보면 됩니다.':
    '지금 책에서 도움 없이 풀고 설명할 수 있는 수준부터 시작하세요.')+
    ' 모의고사는 10문항 안팎으로 시작해 풀이와 복습이 익숙해지면 30문항까지 늘려 보세요.</p>';
   rows.push(['초등 선발 준비',books(base)||'현재 공부하는 범위',readiness+' 조건을 자기 말로 설명하고 숫자가 바뀌어도 혼자 풀 수 있는지 보세요.'+(target&&start>fall?' 초2 가을에 맞추려고 책을 서둘러 끝낼 필요는 없어요.':'')]);
   if(target){
    const summer=fall-3;
    const june=fall-5;
    const partial=start!==null&&start>june;
    seminar='<div class="pr-seminar"><strong>설명회 L3·L4 사례 · 초2</strong>'+
      '<ol><li>6~8월<b>개념 3개월</b></li><li>9~10월<b>모의고사 2개월</b></li><li>11월<b>선발 시험</b></li><li>12월<b>합격 후 입반 선택</b></li></ol>'+
      '<p>사고력은 1031 입문·초급·중급 → 3% 1과정 → 왕수학 응용 4로 이어졌어요. 이 기간에도 중등 원리해설과 에이급을 병행한 사례입니다.</p></div>';
    if(partial)seminar+='<p><strong>우리 아이 일정</strong> · 예시의 6월에는 1031 초급을 공부 중이거나 시작 전이에요. 개념을 충분히 연습할 수 있도록 모의고사를 시작할 시점을 조정하세요.</p>';
    if(summer>=base)rows.push(['초2 여름 · '+ym(summer)+' 무렵',books(summer)||'그때 공부하는 교재',
      '황소 대비에 집중한다면 소마·필즈 수업을 잠시 쉬는 선택도 있어요. 프리미어·필즈 S는 수업을 이어가며 황소를 준비한 사례도 있어요.']);
    if(fall-1>=base)rows.push(['모의고사를 볼 때',books(fall-1)||'사고력·교과 응용',
      '오래 걸리는 문제는 표시하고 넘어가세요. 답을 쓴 뒤 단위와 기호도 살펴보세요. 다음 날은 맞혔어도 설명이 어려웠던 문제와 놓친 조건을 짚고, 숫자를 바꿔 다시 풀어 보세요.']);
    rows.push(['초2 가을 · '+ym(fall)+' 무렵',books(fall)||'그때까지 배운 범위',
      '지원 지점의 모집 학년과 일정을 확인하세요. 시험 뒤에는 배정반에서 다시 배울 범위와 집에서 이어갈 교과를 비교하세요.']);
   }else rows.push(['지원 전','초등 선발 또는 중등 편입','지점의 모집 학년과 시작 범위를 먼저 확인하세요. 중등 편입은 해당 반에서 이미 배운 범위까지 살펴보세요.']);
   seminar+=prepAdvice;
  }
  if(!elem){
   rows.push([high?'고등과정 선발을 생각할 때':'중등 편입을 생각할 때',books(base)||'현재 교과·심화',high?'지점의 선발 범위를 확인하고 중등 대수·함수·기하 중 헷갈리는 유형을 돌아보세요.':'지원할 반이 어디까지 배웠는지 현재 교재와 대조하세요. 빠진 범위의 응용 문제부터 혼자 풀어 보세요.']);
   if(!high)rows.push([review+' · 고등과정 선발 준비','중등 대수·함수·기하','서로 다른 학기의 문제를 섞어 풀어 보세요. 공통수학을 끝낼 때까지 기다릴 필요는 없어요.']);
  }
 }
 const head=['언제 살펴볼까요?','함께 보는 교재·범위','선택할 때 볼 점'];
 const table=hw&&!picked?'<h3>생각하는 황소를 선택한다면</h3><p>교재 일정은 그대로 두고 준비할 시기를 겹쳐 보았습니다. 월 표시는 학습 계획과 상담 사례를 기준으로 한 예상이며, 실제 시험일은 지점 공지에서 확인하세요.</p>'+seminar+'<table class="pr-table"><thead><tr>'+head.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((v,i)=>'<td data-label="'+head[i]+'">'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'';
 const nute=!nt?'':'<h3>누테 · 여러 학기를 함께 점검할 때</h3><p>'+(high?'고등 편입을 생각한다면 지원할 반의 누적 범위부터 확인하세요. 배운 과목의 응용 문제를 섞어 풀며 막히는 부분만 앞선 교재에서 다시 찾아보세요.':
  '<strong>'+review+'</strong> · '+(elem?'중1 시작반을 생각한다면 초5·6 개념과 응용, 연산을 섞어 풀어 보세요.':'공통수학1 시작반을 생각한다면 중등 대수·함수·기하를 섞어 풀어 보세요.')+' 이든·돌파·원수학은 지원할 반마다 범위와 일정이 달라요.'+(end!==null?' 표시한 달은 교과 일정으로 예상한 복습 시작 시점입니다.':''))+'</p>';
 const source=hw&&elementarySelection?'<p class="pr-note">'+chapter(1,'2026 황소 초등 선발 설명회')+' · '+
  chapter(16,'복기 22문항')+' · '+chapter(24,'유형별 모의고사 이용 안내')+
  '<br>2026년 황소 초등 대비 영상 · '+video(2210,'모의고사 분량')+' · '+video(3491,'준비 수준')+' · '+
  video(4088,'등록 판단')+' · '+video(4215,'재도전 복습법')+
  (young?'<br>병행 진도는 2027 소마·필즈 자료집 12쪽을 참고했습니다.':'')+'</p>':'';
 return '<article class="pr-bull">'+table+(hw?outcomes():'')+nute+source+'</article>';
}
g.PlannerReportBull=Object.freeze({render});
})(window);
