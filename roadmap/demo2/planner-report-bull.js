/* Optional parent report overlays. See planner-parent-overview (course milestones),
 * planner-counselling-updates (초2 summer example) and planner-nute-guide.
 * Never add study blocks or infer admission, mastery, or exam dates. */
(function(g){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const term=s=>String(s||'').replace(/\s+/g,'').replace(/^초등?/,'').replace(/^중등/,'중');
const names={enrolled:'합격 · 입반',declined:'합격 · 미입반',failed:'불합격'};
const checkpoints={
 enrolled:['배정반 진도 확인','과제 적응 점검','선행 분량 조절'],
 declined:['교재 이어가기','심화 풀이 점검','다음 교과로'],
 failed:['현재 진도 유지','유사문제 점검','다음 진도 결정']
};
const offsets=[0,1,3];
const ym=n=>Math.floor(n/12)+'년 '+(n%12+1)+'월';
function context(m){
 const p=m.preparation||{},hw=p.hwangso===true,nt=p.nute===true;
 if((!hw&&!nt)||m.fields?.internationalCalendar||p.course==='foreign')return {hw:false,nt:false,events:[]};
 const hidden=id=>m.referenceOnly?.includes(id),scope=hidden('school')?{}:m.mathScopes?.school||{};
 const grade=Number(m.grade),age=Number(m.age),pre=m.grade==='pre';
 const stage=term(scope.stage),course=['elem','mid','high'].includes(p.course)?p.course:
   /^중/.test(stage)?'mid':/^[1-6]-[12]$/.test(stage)?'elem':
   /공통수학|미적분|대수|확률|기하/.test(stage)||grade>=10?'high':grade>=7?'mid':'elem';
 const elem=course==='elem',high=course==='high';
 const y=Number(m.fields?.year),mon=Number(m.fields?.mon);
 const base=Number.isInteger(y)&&y>=2020&&y<=2100&&Number.isInteger(mon)&&mon>=1&&mon<=12?y*12+mon-1:NaN;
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
 const basic=t=>/^1031\s*초급(?:\s|$)/.test(t||'');
 const complete=!hidden('thinking')&&basic(p.thinkingDone);
 const advancedBook=t=>/^(1031|필즈)\s*(중급|고급)/.test(t||'');
 const advanced=!hidden('thinking')&&(advancedBook(p.thinkingDone)||blocks('thinking').some(b=>b.start<=0&&advancedBook(b.title)));
 const ready=complete||advanced?NaN:finish('thinking',b=>basic(b.title))??NaN;
 const picked=hw&&typeof p.outcome==='string'&&Object.hasOwn(names,p.outcome)?p.outcome:'';
 // Offsets are relative to the planner's first month. Fall is a comparison
 // point from the seminar, never an inferred examination or admission date.
 const anchor=picked?base:target?fall:NaN;
 const events=picked?checkpoints[picked].map((title,i)=>({title,start:offsets[i],end:offsets[i]+1})):[];
 return {base,fall,target,anchor,picked,hw,nt,ready,events,elem,high,books,blocks,review,end,pre,young,
  elementarySelection,complete,advanced,finish};
}
function timing(m){
 const {base,fall,target,anchor,picked,hw,nt,ready,events}=context(m);
 return {base,fall,target,anchor,picked,hw,nt,ready,events};
}
const chapter=(page,label)=>'<a target="_blank" rel="noopener" href="https://hs.gfieldacademy.net/seminar/2026/#'+page+'">'+label+'</a>';
const video=(seconds,label)=>'<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=6jdIM1jiLPs&amp;t='+seconds+'s">'+label+'</a>';
const comment=note=>'<p class="pr-bull-comment">'+esc(note)+'</p>';
const small=v=>v?'<small>'+esc(v)+'</small>':'';
function table(cls,label,head,rows){
 return '<table class="pr-table '+cls+'" aria-label="'+label+'"><thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+
 '</tr></thead><tbody>'+rows.map(([title,...cells])=>'<tr><th scope="row">'+title+'</th>'+
 cells.map((v,i)=>'<td data-label="'+head[i+1]+'">'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function list(items){
 return items.length?'<dl class="pr-bull-next">'+items.map(([label,note])=>'<div><dt>'+label+'</dt><dd>'+esc(note)+'</dd></div>').join('')+'</dl>':'';
}
function prepare(c){
 const {base,books,elem,target,fall,pre,advanced,complete,ready,high,review}=c;
 const rows=[];
 let tip='';
 if(elem||target){
  const now=books(base);
  const thisWeek=pre&&!advanced&&!complete?'그림 속 물건을 크기별로 세고, 빠뜨린 것이 없는지 아이와 함께 살펴보세요.':
    '아이에게 문제에서 구하는 것을 말해 달라고 해 보세요. 숫자를 바꿔도 같은 방법으로 풀 수 있나요?';
  rows.push(['지금'+small(Number.isFinite(base)?ym(base):''),now||'지금까지 배운 범위',thisWeek]);
  if(advanced||complete)tip='지금 책에서 조건을 바꿔 풀어 보세요. 앞선 교재는 헷갈리는 유형만 다시 보면 돼요.';
  else if(Number.isFinite(ready))tip='현재 계획에선 '+ym(ready)+' 무렵 1031 초급을 마쳐요. '+
    (target&&ready>fall-5?'예시 일정에 맞춰 서두르지 말고, 풀이를 설명할 수 있을 때 모의고사를 시작하세요.':'풀이가 익숙한 유형부터 시간을 재며 풀어 보세요.');
  else if(pre)tip='지금은 아이가 보고 센 것을 자기 말로 설명하도록 도와주세요. 아래 선발 준비는 초등학교에 들어간 뒤 참고하세요.';
  const dates=(a,b)=>target?small(ym(fall+a)+'~'+(11+b)+'월 예시'):'';
  if(!target||base<=fall-3)rows.push([(target?'초2 여름 · ':'')+'개념 3개월'+dates(-5,-3),'초4 교과·연산, 1031 초급 수준',
    '도형은 크기별로 묶어 세고, 문장제는 조건을 그림이나 식으로 옮겨 보세요.']);
  if(!target||base<=fall-1)rows.push(['모의고사 2개월'+dates(-2,-1),'10문항부터 익숙해지면 30문항까지',
    '오래 걸리는 문제는 표시하고 넘어가세요. 다음 날에는 맞혔어도 설명이 어려웠던 문제를 다시 풀어 보세요.']);
  rows.push([(target?'초2 가을 · ':'')+'선발 전'+small(target?ym(fall)+' 예시':''),'모집 학년 · 시험일 · 반별 시작 범위',
    '답을 옮길 때 단위와 기호를 확인하세요.']);
 }
 if(!elem){
  rows.push([high?'고등과정 선발':'중등 편입',books(base)||'현재 교과·심화',high?
   '지원 지점의 선발 범위를 확인하고 중등 대수·함수·기하를 섞어 풀어 보세요.':
   '지원할 반이 어디까지 배웠는지 확인하고, 빠진 범위의 응용 문제를 풀어 보세요.']);
  if(!high)rows.push([review+' · 고등과정 선발 준비','중등 대수·함수·기하','서로 다른 학기의 응용 문제를 섞어 풀어 보세요.']);
 }
 return '<h3>생각하는 황소를 선택한다면</h3>'+(tip?comment(tip):'')+
 (elem||target?'<p class="pr-note">초등 선발 준비 기간과 수준은 설명회 사례예요. 실제 시험일은 지점 공지에서 확인하세요.</p>':'')+
 table('pr-bull-prep','황소 준비 예시',['시기','교재·범위','살펴볼 점'],rows)+
 (target?list([['소마·필즈 병행','프리미어·필즈 S를 다니면서 준비한 사례도 있어요. 복습할 시간이 부족하면 겹치는 과제부터 줄여 주세요.'],
 ['L3·L4 사례','1031 입문~중급 → 3% 1과정 → 왕수학 응용 4. 중등 교과는 원리해설과 에이급으로 이어갔어요.']]):'');
}
function outcomes(c,editable){
 const {base,anchor,picked,young,books,blocks,elementarySelection,finish}=c;
 const keys=picked?[picked]:Object.keys(names);
 const select=editable?'<label class="pr-bull-select">황소 결과 <select data-hw-outcome><option value="">결과 전 · 모두 비교</option>'+
  Object.entries(names).map(([id,title])=>'<option value="'+id+'"'+(id===picked?' selected':'')+'>'+title+'</option>').join('')+'</select></label>':'';
 const notes={
  enrolled:['배정반의 첫 학기와 지금 책에서 겹치는 범위를 표시하세요.',
   young?'필기하면서 설명을 따라가는지, 수업 후 미션을 혼자 푸는지 보세요.':'과제와 오답 정리에 걸리는 시간을 살펴보세요.',
   '과제가 익숙해지면 다음 교과를 병행하세요. 숙제가 밀리면 집에서 배우는 분량을 줄이세요.'],
  declined:['지금 책에서 풀던 부분부터 이어가세요.',
   '심화 한 문제의 조건을 바꿔서 아이가 풀이를 설명할 수 있는지 보세요.',
   '교과는 다음 범위로 넘어가고, 심화는 헷갈리는 유형만 다시 풀어 보세요.'],
  failed:['애쓴 점을 먼저 짚어 주세요. 교과와 심화는 그대로 이어가세요.',
   '시험에서 어려웠던 유형을 다시 풀어 보세요. 피드백이 없으면 지금 책의 오답부터 보세요.',
   '비슷한 문제를 혼자 풀면 다음 진도로 가세요. 재도전은 아이가 원할 때 함께 정하세요.']
 };
 let prior='';
 const rows=[picked?'시작월':'결과 직후','한 달 뒤','세 달 뒤'].map((time,i)=>{
  const at=anchor+offsets[i],plan=books(at);
  const date=Number.isFinite(at)?ym(at):'';
  const title=time+small(date)+small(plan&&plan===prior?'같은 교재 계속':plan);
  prior=plan;
  return [title,...keys.map(k=>notes[k][i])];
 });
 const heading=picked?names[picked]+' 후 학습 계획':'황소 합격·불합격 후의 학습 계획';
 const intro=picked?'로드맵 시작월을 기준으로 집에서 점검할 시기예요.':Number.isFinite(anchor)?
   '초2 11월에 결과를 받는 경우의 예시예요.':'결과를 받은 달부터 살펴보세요.';
 const dated=Number.isFinite(anchor);
 const actions=[];
 if(elementarySelection&&(!picked||picked==='declined'))actions.push([chapter(25,'등록을 고민한다면'),'초5 과정부터는 과제량을 살펴보세요. 교과와 심화를 모두 쉬어야 한다면 현재 공부를 이어가는 편을 권해요.']);
 if(young&&picked==='enrolled')actions.push(['필즈 기하를 병행한다면','황소 미션과 겹치는 심화 숙제부터 줄여 보세요.']);
 if(!picked||picked==='failed'){
  actions.push(['재지원·편입을 원한다면','지원 자격과 다음 모집 시기, 편입할 반의 진도를 지점에 확인하세요.']);
  if(elementarySelection)actions.push([chapter(18,'겨울 선발')+' · '+chapter(19,'다음 선발'),'며칠 뒤 숫자를 바꿔 다시 풀고, 여전히 어려운 유형만 다음 주에 연습하세요.']);
 }
 const school=blocks('school').filter(b=>b.start>0&&Number.isFinite(base)).sort((a,b)=>a.start-b.start);
 const next=school.find(b=>!dated||base+b.start>=anchor+3);
 const mid=school.find(b=>/^중(?:등)?\s*1-1/.test(b.stage||b.title));
 const planned=b=>ym(base+Math.floor(b.start))+' 무렵 · '+b.title;
 if(next&&next!==mid)actions.push(['이후 교과 일정',planned(next)]);
 if(mid)actions.push(['중등 시작 예정',planned(mid)]);
 const end=finish('school',b=>term(b.stage)==='중1-2');
 if(young&&picked!=='enrolled')actions.push(['중등 편입 사례',
  (end!==null?ym(end)+' 무렵 중1 전 범위를 점검해 보세요. ':'')+'아카로드 블루 사파이어반은 중1 전 범위로 선발해 중2-1부터 배운 사례예요.']);
 if(young)actions.push(['L3·L4의 다음 과정','중등 대수·기하 심화와 공통수학 1·2 → KMO 입문 또는 이과 상위권 과정']);
 return '<div class="pr-bull-outcomes'+(picked?' pr-outcome-picked':'')+'"><h3>'+heading+'</h3>'+select+
  comment(intro+' 결과를 선택해도 기존 교재 일정은 그대로예요.')+
  table('pr-bull-results',heading,[dated?'점검 시기 · 예정 교재':'점검 시기',...keys.map(k=>names[k])],rows)+list(actions)+'</div>';
}
function render(m,editable=false){
 const c=context(m),{hw,nt,high,elem,review,end,elementarySelection,young,picked}=c;
 if(!hw&&!nt)return '';
 const nute=!nt?'':'<h3>누테 · 여러 학기를 함께 점검할 때</h3>'+list([[high?'고등 편입 전':review+(end!==null?' (예상)':''),
  high?'지원할 반의 누적 범위를 확인하고 배운 과목의 응용 문제를 섞어 풀어 보세요.':elem?
   '중1 시작반을 생각한다면 초5·6 개념과 응용, 연산을 섞어 풀어 보세요.':'공통수학1 시작반을 생각한다면 중등 대수·함수·기하를 섞어 풀어 보세요.']])+
  '<p class="pr-note">이든·돌파·원수학은 지원할 반마다 범위와 일정이 달라요.</p>';
 const source=hw&&elementarySelection?'<p class="pr-note">'+chapter(1,'2026 황소 초등 선발 설명회')+' · '+
  chapter(16,'복기 22문항')+' · '+chapter(24,'유형별 모의고사')+
  '<br>2026년 대비 영상 · '+video(2210,'모의고사 분량')+' · '+video(3491,'준비 수준')+' · '+
  video(4088,'등록 판단')+' · '+video(4215,'재도전 복습법')+
  (young?'<br>병행 사례 · 2027 소마·필즈 자료집 12쪽':'')+'</p>':'';
 return '<article class="pr-bull">'+(hw&&!picked?prepare(c):'')+(hw?outcomes(c,editable):'')+nute+source+'</article>';
}
g.PlannerReportBull=Object.freeze({render,timing});
})(window);
