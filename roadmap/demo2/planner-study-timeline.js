/* Views of the same half-open month intervals used in the report tables. */
(function(g){
'use strict';
const labels={thinking:'사고력',school:'교과 선행',deep:'교과 심화',comp:'사고력',calc:'연산'};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ym=n=>Math.floor(n/12)+'년 '+(n%12+1)+'월';
const valid=b=>b.title&&!b.completed&&Number.isFinite(b.start)&&Number.isFinite(b.end)&&b.end>Math.max(0,b.start);
const overlaps=(b,from,to)=>b.start<to&&b.end>from;
const width=s=>Array.from(s).reduce((n,c)=>n+(c===' '?.32:/[0-9.-]/.test(c)?.64:1),0);

function row(lane,from,to,size,when){
 const ends=[],keys=[],compact=[];
 const blocks=lane.blocks.filter(b=>overlaps(b,from,to)).sort((a,b)=>a.start-b.start);
 if(!blocks.length)return '';
 const bars=blocks.map(b=>{
  const start=Math.max(from,b.start),end=Math.min(to,b.end);
  let slot=ends.findIndex(last=>last<=start);
  if(slot<0)slot=ends.length;
  ends[slot]=end;
  const title=String(b.title).replace(/^초등팩토 ?1(?: PRE 1031 기본)?$/,'초등팩토1');
  const period=when(Math.floor(start))+(Math.floor(start)!==Math.ceil(end)-1?' ~ '+when(Math.ceil(end)-1):'');
  const open=b.end>to||b.endClipped||b.continues||Number.isFinite(b.continuesTo);
  const full=title+' · '+period+(open?' 이후에도 계속':'');
  const capacity=((end-start)*540/size-7)/12;
  let short=title;
  if(width(title)>capacity){
   // Keep long labels legible in print and on touch screens, without relying on hover.
   short=[b.short,b.stage,title.includes('점검')?'점검':null,title.match(/\d+권$/)?.[0]].find(s=>s&&width(String(s))<=capacity)||String(keys.length+1);
   if(capacity<1){short='';}
   const detail=short&&title.startsWith(short+' ')?title.slice(String(short).length+1):title;
   keys.push('<span><b>'+esc(short||period)+'</b> '+esc(detail)+'</span>');
  }
  const id=compact.length+1;
  compact.push('<span><b>'+id+'</b> '+esc(title)+((end-start)/size<.07?' ('+esc(period)+')':'')+'</span>');
  return '<span data-step="'+id+'" class="st-bar'+(b.start<from?' st-left':'')+(open?' st-right':'')+'" style="--row:'+slot+';left:'+((start-from)*100/size)+'%;width:'+((end-start)*100/size)+'%" role="img" aria-label="'+esc(full)+'" title="'+esc(full)+'">'+esc(short)+'</span>';
 }).join('');
 return '<div class="st-row study-timeline-'+lane.id+'"><div class="st-name">'+esc(lane.name)+(lane.tag?'<small>'+esc(lane.tag)+'</small>':'')+'</div>'+
  '<div class="st-body"><div class="st-track" style="--rows:'+ends.length+'">'+bars+'</div>'+
  (keys.length?'<div class="st-keys">'+keys.join('')+'</div>':'')+'<div class="st-compact">'+compact.join('')+'</div></div></div>';
}

function render(m){
 const months=24;
 const lanes=(m.lanes||[]).filter(l=>Object.hasOwn(labels,l.id)&&!m.referenceOnly?.includes(l.id)&&!(l.id==='comp'&&m.referenceOnly?.includes('thinking'))).map(l=>({
  id:l.id,name:labels[l.id],tag:l.status==='proposed'?'제안':'',
  blocks:(l.blocks||[]).filter(b=>valid(b)&&b.start<months&&b.kind!=='academy')
 })).filter(l=>l.blocks.length);
 if(!lanes.length)return '';
 const t=g.PlannerReportBull?.timing?.(m)||{};
 const year=Number(m.fields?.year),month=Number(m.fields?.mon);
 const base=Number.isInteger(year)&&year>=2020&&year<=2100&&Number.isInteger(month)&&month>=1&&month<=12?year*12+month-1:NaN;
 const when=n=>Number.isFinite(base)?ym(base+n):(n+1)+'개월 차';
 const before=t.fall-t.base;
 const shortNames={enrolled:['진도','과제','분량'],declined:['교재','심화','교과'],failed:['유지','점검','진도']};
 const proposed=t.picked?t.events.map((b,i)=>({...b,short:shortNames[t.picked][i]})):t.target?[
  {title:'개념 점검',start:before-5,end:before-2,short:'개념'},
  {title:'모의고사',start:before-2,end:before,short:'모의'},
  {title:'선발',start:before,end:before+1},
  {title:'점검',start:before+1,end:before+2},
  {title:'점검',start:before+3,end:before+4}
 ]:[];
 const events=t.hw?proposed.filter(b=>valid(b)&&b.start<months):[];
 const span=Math.min(months,Math.ceil(Math.max(...lanes.flatMap(l=>l.blocks.map(b=>b.end)),...events.map(b=>b.end))));
 let note='';
 if(t.hw){
  const names={enrolled:'합격 · 입반',declined:'합격 · 미입반',failed:'불합격'};
  if(events.length)lanes.push({id:'hw',name:'황소',tag:names[t.picked]||'예시',blocks:events});
  note=t.picked?'황소 결과를 바탕으로 로드맵 시작월과 한 달 뒤, 세 달 뒤에 점검할 내용을 제안했어요.':
   t.target?'초2 가을 선발 예시는 '+ym(t.fall)+' 무렵'+(t.fall>=base+span?'으로, 그래프에 표시한 기간 이후예요.':'이에요.')+' 실제 응시 시기는 지점 공지를 확인하세요.':
   '황소 응시 시기는 지점 공지를 확인하세요.';
 }
 // Compare only identifiable school terms. Module numbers and book levels aren't terms.
 const rank=b=>{
  const term=String(b.stage||'').match(/^(초등?|중등?)?\s*([1-6])-([12])$/);
  return term?(term[1]?.startsWith('중')?12:0)+2*Number(term[2])+Number(term[3]):NaN;
 };
 const school=lanes.find(l=>l.id==='school')?.blocks||[];
 const ahead=(lanes.find(l=>l.id==='deep')?.blocks||[]).find(d=>school.some(b=>
  b.start<=Math.max(0,d.start)&&b.end>Math.max(0,d.start)&&rank(d)>rank(b)));
 const caution=ahead?'<p class="st-note"><strong>'+when(Math.max(0,Math.floor(ahead.start)))+' · 심화 진도 확인</strong> 이때는 심화가 교과보다 빨라져요. '+esc(ahead.stage)+' 개념을 익힐 때까지는 이미 배운 범위의 심화 문제를 풀어 보세요.</p>':'';
 let panels='';
 for(let from=0;from<span;from+=12){
  const to=Math.min(span,from+12);
  // Preserve the month scale across both rows, even for a partial final year.
  const size=Math.min(span,12);
  const ticks=Array.from({length:to-from},(_,i)=>{
   const n=from+i;
   return '<span'+(n===0?' class="st-now"':'')+' title="'+when(n)+'">'+(Number.isFinite(base)?((base+n)%12+1)+'<i>월</i>':n+1)+'</span>';
  }).join('');
  const period=when(from)+(to-from>1?' — '+when(to-1):'');
  panels+='<div class="st-panel"><div class="st-period">'+period+'</div><div class="st-scroll" role="region" tabindex="0" aria-label="'+period+' 월별 진도"><div class="st-grid" style="--n:'+size+'">'+
   '<div class="st-row st-head"><div class="st-name">'+(Number.isFinite(base)?'과정':'개월 차')+'</div><div class="st-ticks">'+ticks+'</div></div>'+
   lanes.map(l=>row(l,from,to,size,when)).join('')+'</div></div></div>';
 }
 return '<div class="study-timeline"><h3>앞으로 '+span+'개월의 수학 진도</h3>'+
  '<p>막대의 길이는 예상 학습 기간이에요. 같은 달에 병행할 과정을 세로로 보세요. 빈칸은 해당 과정의 일정이 없는 달이에요.<span class="st-hint"> 막대 아래에서 같은 번호의 교재와 점검 내용을 확인하세요.</span></p>'+
  caution+panels+(note?'<p class="st-note">'+note+'</p>':'')+'</div>';
}
g.PlannerStudyTimeline={render};
})(typeof window==='object'?window:globalThis);
