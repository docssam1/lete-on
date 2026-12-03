/* Optional parent report overlays. See planner-parent-overview (course milestones),
 * planner-counselling-updates (초2 summer example) and planner-nute-guide.
 * Never add study blocks or infer admission, mastery, or exam dates. */
(function(g){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const term=s=>String(s||'').replace(/\s+/g,'').replace(/^초등?/,'').replace(/^중등/,'중');
function render(m){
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
  return ['school','thinking','deep'].map(id=>blocks(id).find(b=>b.start<=at&&at<b.end)?.title).filter(Boolean).join(' · ');
 }
 const last=elem?'6-2':'중3-2',done=!high&&stage===last&&scope.status==='done';
 const end=high||done?null:finish('school',b=>term(b.stage)===last);
 const review=done?'지금':end!==null?ym(end)+' 무렵':elem?'초6-2를 마친 뒤':'중3-2를 마친 뒤';
 const rows=[];
 if(hw){
  if(elem){
   const basic=t=>/^1031\s*초급(?:\s|$)/.test(t||'');
   const complete=!hidden('thinking')&&basic(p.thinkingDone);
   const start=complete?null:finish('thinking',b=>basic(b.title));
   const year2=pre&&age>=4&&age<=8?y+9-age:grade>=1&&grade<=2?y-(mon<3?1:0)+2-grade:NaN;
   const summer=year2*12+7,fall=year2*12+10;
   const target=fall>=base;
   const advanced=!hidden('thinking')&&blocks('thinking').some(b=>b.start<=0&&/^1031\s*(중급|고급)/.test(b.title));
   const readiness=advanced?'지금 쓰는 사고력 교재에서':complete?'1031 초급을 마쳤다면':start!==null?'1031 초급을 마칠 예상 시점은 '+ym(start)+' 무렵이에요.':'1031 초급 수준의 문제를 다룰 때는';
   rows.push(['초등 선발 준비',books(base)||'현재 공부하는 범위',readiness+' 처음 보는 문제에서 조건을 정리하고 첫 풀이를 혼자 시작하는지 보세요.'+(target&&start>fall?' 초2 가을에 맞추려고 책을 서둘러 끝낼 필요는 없어요.':'')]);
   if(target){
    if(summer>=base)rows.push(['초2 여름 · '+ym(summer)+' 무렵',books(summer)||'교과·심화·연산 유지','가을 선발을 생각한다면, 사고력 수업 과제와 대비 시간이 겹치는지 살펴보세요. 소마·필즈를 다닌다면 필요한 기간만 수업량을 조절해도 좋아요.']);
    rows.push(['초2 가을 · '+ym(fall)+' 무렵',books(fall)||'그때까지 배운 범위','지원할 지점의 모집 대상과 시험 범위를 확인하세요. 여러 유형을 섞어 풀며 오래 걸리는 문제를 다시 살펴보세요.']);
   }else rows.push(['지원 전','초등 선발 또는 중등 편입','지점의 모집 학년과 시작 범위를 먼저 확인하세요. 중등 편입은 해당 반에서 이미 배운 범위까지 살펴보세요.']);
  }else{
   rows.push([high?'고등과정 선발을 생각할 때':'중등 편입을 생각할 때',books(base)||'현재 교과·심화',high?'지점의 선발 범위를 확인하고 중등 대수·함수·기하 중 헷갈리는 유형을 돌아보세요.':'지원할 반이 어디까지 배웠는지 현재 교재와 대조하세요. 빠진 범위의 응용 문제부터 혼자 풀어 보세요.']);
   if(!high)rows.push([review+' · 고등과정 선발 준비','중등 대수·함수·기하','서로 다른 학기의 문제를 섞어 풀어 보세요. 공통수학을 끝낼 때까지 기다릴 필요는 없어요.']);
  }
  rows.push(['결과를 받은 뒤','입반 또는 현재 교재 계속','배치된 반에서 다시 배울 범위, 숙제와 오답 정리에 드는 시간을 비교하세요. 입반하지 않아도 지금의 교과·심화 일정을 이어갈 수 있어요.']);
 }
 const head=['언제 살펴볼까요?','함께 보는 교재·범위','선택할 때 볼 점'];
 const table=hw?'<h3>생각하는 황소를 선택한다면</h3><p>교재 일정은 그대로 두고 준비할 시기를 겹쳐 보았습니다. 월 표시는 학습 계획과 상담 사례를 기준으로 한 예상이며, 실제 시험일은 지점 공지에서 확인하세요.</p><table class="pr-table"><thead><tr>'+head.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((v,i)=>'<td data-label="'+head[i]+'">'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'';
 const nute=!nt?'':'<h3>누테 · 여러 학기를 함께 점검할 때</h3><p>'+(high?'고등 편입을 생각한다면 지원할 반의 누적 범위부터 확인하세요. 배운 과목의 응용 문제를 섞어 풀며 막히는 부분만 앞선 교재에서 다시 찾아보세요.':
  '<strong>'+review+'</strong> · '+(elem?'중1 시작반을 생각한다면 초5·6 개념과 응용, 연산을 섞어 풀어 보세요.':'공통수학1 시작반을 생각한다면 중등 대수·함수·기하를 섞어 풀어 보세요.')+' 이든·돌파·원수학은 지원할 반마다 범위와 일정이 달라요.'+(end!==null?' 표시한 달은 교과 일정으로 예상한 복습 시작 시점입니다.':''))+'</p>';
 return '<article class="pr-bull">'+table+nute+'</article>';
}
g.PlannerReportBull=Object.freeze({render});
})(window);
