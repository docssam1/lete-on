/* Read-only snapshots. Academy rows use 5세 1월 as month 0 and exclusive
 * end months. GFIELD's separate level examples use inclusive end months. */
(function(g){
'use strict';
const labels={thinking:'사고력',comp:'사고력',school:'교과',deep:'심화',calc:'연산'};
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const covers=(block,month)=>Number.isFinite(block.start)&&Number.isFinite(block.end)&&
 block.end>block.start&&block.start<month+1&&block.end>month;

function books(m,offset){
 const items=[];
 for(const lane of m.lanes||[]){
  if(!labels[lane.id]||m.referenceOnly?.includes(lane.id))continue;
  const active=lane.blocks.filter(b=>!b.completed&&b.title&&covers(b,offset));
  if(!active.length)continue;
  const names=[...new Set(active.map(b=>b.title))].join(' → ');
  items.push(labels[lane.id]+(lane.status==='proposed'?' 제안':'')+' · '+names);
 }
 return items;
}

function titles(tracks,at){
 const names=tracks.flatMap(t=>t.blocks.filter(b=>covers(b,at)).map(b=>
  b.label.replace('초등 팩토 LV.1','초등팩토1')));
 return [...new Set(names)];
}

function schoolExample(id,at){
 const school=g.PLANNER_LEVELS?.find(x=>x.id===id)?.school||[];
 const row=school.find(([,from,to])=>from<=at&&at<=to);
 if(!row)return [];
 return [(id==='L0'?'빠른 합격생 예시':'S1 가정학습 예시')+' · '+row[0].replace(/^진로:\s*/,'')];
}

function somaAt(at,ref){
 const {soma,premier,young,older}=ref;
 const output=[];
 if(soma){
  const group=titles([soma.main,...soma.parallel.filter(t=>['교과','연산','도형'].includes(t.title))],at);
  const five=titles(young?.tracks||[],at);
  if(five.length&&(!older||!group.length))output.push('5세 시작 사례',...five);
  else if(group.length)output.push('A반 사례',...group);
 }
 if(premier){
  const steps=titles([premier.main],at);
  if(steps.length)output.push('프리미어1 · '+steps.join(' · ').replace('6학년 완료','초6 교과 완료'));
  else if(!output.length&&at>=43)output.push(...schoolExample('L0',at));
 }
 return output;
}

function fieldsAt(at,fields){
 const courses=titles([fields.main,...fields.parallel],at);
 return [...courses,...schoolExample('L1',at)];
}

// Sample changes in the source tracks, not the child's completion dates.
function checkpoints(m,ref){
 const now=m.now;
 const events=[];
 if(ref.soma)events.push(10,14,20,22,29,34,38);
 if(ref.fields)events.push(26,37,42,52);
 if(ref.premier)events.push(...ref.premier.main.blocks.map(b=>b.start));
 if(ref.fields||ref.premier)events.push(62,67,70);
 const months=new Set(events.filter(n=>n>now&&n<=now+24));
 if(months.size<3){
  for(const offset of [6,12,18]){
   if(books(m,offset).length||somaAt(now+offset,ref).length||
    (ref.fields&&fieldsAt(now+offset,ref.fields).length))months.add(now+offset);
  }
 }
 return [now,...[...months].sort((a,b)=>a-b).slice(0,5)];
}

// Compare the same future transition only when both sides have a dated start.
function middleEntry(m,ref){
 const lane=m.lanes?.find(l=>l.id==='school');
 if(!lane||m.referenceOnly?.includes('school'))return '';
 const block=lane.blocks.find(b=>/^중(?:등)?\s*1-1/.test(b.stage||b.title||''));
 if(!block||block.current||block.completed||!Number.isFinite(block.start)||block.start<=0)return '';
 const start=m.now+Math.floor(block.start);
 const targets=[];
 const premier=ref.premier?.main.blocks.find(b=>/중등 시작/.test(b.label));
 if(premier)targets.push(['프리미어1 참고표',premier.start]);
 const s1=ref.fields&&g.PLANNER_LEVELS?.find(x=>x.id==='L1')?.school.find(([title])=>/^중1-1/.test(title));
 if(s1)targets.push(['필즈 S1 가정학습 예시',s1[1]]);
 if(!targets.length)return '';
 const differences=targets.map(([name,time])=>name+(start===time?'와 같은 달':'보다 약 '+Math.abs(start-time)+'개월 '+(start<time?'전':'후')));
 const date=g.PlannerTransition.calendarAt(m.now,start-m.now,m.fields);
 return '<p><strong>중1-1 교과 시작 예상</strong> · '+esc((date.year?date.year+'년 ':'')+date.grade+' '+date.month+'월')+'<br>'+differences.join(' · ')+'</p>';
}

function render(m){
 const eligible=m.grade==='pre'?[4,5,6,7].includes(+m.age):['1','2','3'].includes(String(m.grade));
 const calendar=g.PlannerTransition?.calendarAt;
 const source=g.PLANNER_ACADEMY_ROADMAPS;
 if(!eligible||!Number.isInteger(m.now)||m.fields?.internationalCalendar||!calendar||!source)return '';
 const course=id=>m.academyLines?.[id]===false?null:source.courses.find(c=>c.id===id);
 const ref={soma:course('soma'),premier:course('premier'),fields:course('fields'),
  young:g.PLANNER_SOMA_CURRENT,older:Number(m.fields?.year)-Math.floor(m.now/12)<2026};
 const hasSoma=!!(ref.soma||ref.premier);
 if(!hasSoma&&!ref.fields)return '';
 const heads=['시기','우리 아이'];
 if(hasSoma)heads.push('소마 참고');
 if(ref.fields)heads.push('필즈 S 참고');
 const rows=checkpoints(m,ref).map(at=>{
  const offset=at-m.now;
  const date=calendar(m.now,offset,m.fields);
  const grade=at===36||at===37?'예비 초1':date.grade;
  const child=books(m,offset);
  const cells=[child.length?child:[offset?'일정 미정':'기간 확인 전']];
  if(hasSoma)cells.push(somaAt(at,ref));
  if(ref.fields)cells.push(fieldsAt(at,ref.fields));
  const period=(date.year?date.year+'.'+String(date.month).padStart(2,'0'):date.month+'월');
  return '<tr><th scope="row">'+(!offset?'현재 · ':'')+esc(grade)+'<br>'+esc(period)+'</th>'+
   cells.map((items,i)=>'<td data-label="'+heads[i+1]+'">'+
    (items.length?items.map(v=>'<div>'+esc(v)+'</div>').join(''):'—')+'</td>').join('')+'</tr>';
 }).join('');
 const notes=[];
 const limit=m.now>=59?'초2 12월부터는 학원별 수업표가 없어 지필드의 가정학습 사례로 비교합니다.':
  '가정학습 예시는 수업 밖에서 따로 공부한 진도예요.';
 if(ref.soma&&m.now<43)notes.push('소마의 2026년 5세 시작반과 A반은 서로 다른 사례입니다.');
 if(ref.premier){
  notes.push('프리미어1 참고표는 초1 12월에 초6 교과를 마치고 초2 4월경 중등을 시작하는 흐름입니다.');
  if(source.premierCurrent)notes.push('2026년 7세부터 프리미어 교재는 초급 6권 → 중급 8권 → 고급 대수·기하 각 5권으로 이어집니다.');
 }
 if(ref.fields)notes.push('필즈 S 수업 예시는 7세 3월 1과정 → 예비 초1 2월 2과정 → 초2 5월 대수·기하로 이어집니다.');
 if(ref.fields||ref.premier)notes.push('‘'+[ref.premier?'빠른 합격생 예시':'',ref.fields?'S1 가정학습 예시':''].filter(Boolean).join('’와 ‘')+'’는 지필드의 별도 교과·진로 사례입니다.');
 const heading=[hasSoma?'소마':'',ref.fields?'필즈 S':''].filter(Boolean).join('·')+'와 나란히 보는 수학 진도';
 return '<article class="pr-early"><h3>'+heading+'</h3><p>같은 나이·학년의 사례를 아이의 예상 일정에 맞춰 놓았습니다. '+limit+' ‘—’는 비교 자료가 없는 시기입니다.</p>'+
  middleEntry(m,ref)+'<table class="pr-table pr-early-table"><thead><tr>'+heads.map(h=>'<th scope="col">'+h+'</th>').join('')+
  '</tr></thead><tbody>'+rows+'</tbody></table>'+
  '<p><strong>병행할 때는</strong> 수업과 집에서 같은 내용을 다루는 달을 살펴보세요. 아이가 혼자 풀고 설명할 수 있는 유형은 반복을 줄이고, 수업에서 어려웠던 부분을 지금 쓰는 책에서 복습해 주세요.</p><p class="pr-note">'+notes.join(' ')+'</p></article>';
}
g.PlannerReportEarly=Object.freeze({render});
})(window);
