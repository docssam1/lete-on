(function(){
 "use strict";
 const courses=window.GFIELDUSStudyCatalog,params=new URLSearchParams(location.search),locale=['ko','en','zh-Hans'].includes(params.get('locale'))?params.get('locale'):'ko';
 const copy={ko:{intro:'과정을 고르고, 준비된 단원부터 공부하세요.',flow:['진단','결과 분석','개념·연습','워크북'],pending:'진단·분석 · 준비 중',lecture:'풀이 강의 · 준비 중',note:'단원 공부를 마치면 완료 표시를 직접 남길 수 있어요.',states:{new:'시작 전',started:'학습 중',complete:'학습 완료'},finish:'학습 마침',undo:'완료 취소',catalog:'교육과정 전체 보기',error:'학습 기록을 저장하지 못했어요.'},en:{intro:'Choose a course and start with the available units.',flow:['Diagnosis','Analysis','Concepts and practice','Workbook'],pending:'Diagnosis and analysis · Coming soon',lecture:'Worked video lessons · Coming soon',note:'Mark a unit complete when you finish studying it.',states:{new:'Not started',started:'In progress',complete:'Completed'},finish:'Mark complete',undo:'Undo completion',catalog:'View the full curriculum',error:'Your study progress could not be saved.'},'zh-Hans':{intro:'选择课程，从已有的单元开始学习。',flow:['诊断','结果分析','概念与练习','练习册'],pending:'诊断与分析 · 准备中',lecture:'解题视频 · 准备中',note:'完成单元学习后，可以自行标记完成。',states:{new:'未开始',started:'学习中',complete:'已完成'},finish:'标记完成',undo:'取消完成',catalog:'查看完整课程',error:'无法保存学习记录。'}}[locale];
 document.documentElement.lang=locale;const $=id=>document.getElementById(id);let course=courses.find(c=>c.id===params.get('course'))||courses[0];
 const key='gfield-us-unit-study-v1',valid=new Set(courses.flatMap(c=>c.units.map(u=>c.id+':'+u.id)));let progress={};
 try{const raw=JSON.parse(localStorage.getItem(key)||'{}');if(raw&&typeof raw==='object'&&!Array.isArray(raw))progress=Object.fromEntries(Object.entries(raw).filter(([id,value])=>valid.has(id)&&['started','complete'].includes(value)));}catch(_){}
 function save(id,state){progress[id]=state;try{localStorage.setItem(key,JSON.stringify(progress));}catch(_){$('us-save-status').textContent=copy.error;}}
 function button(text){const el=document.createElement('button');el.type='button';el.textContent=text;return el;}
 function studyHref(href) {
  const url = new URL(href, location.href);
  if (url.origin === location.origin) url.searchParams.set("locale", locale);
  return url.href;
 }
 function render(){
  const focusedId=document.activeElement&&document.activeElement.id;
  $('us-course-buttons').replaceChildren();courses.forEach(c=>{const el=button(c.title);el.id='us-course-'+c.id;el.dataset.course=c.id;el.setAttribute('aria-pressed',String(c.id===course.id));el.onclick=()=>{course=c;render();};$('us-course-buttons').append(el);});
  $('us-course-title').textContent=course.title;$('us-course-actions').replaceChildren();
  const actions = $("us-course-actions");
  const library = document.createElement("a");
  library.id = "course-library";
  library.href = studyHref("./print-library.html#" + course.id.replace("-", ""));
  library.textContent = {ko:"교재실",en:"Library","zh-Hans":"教材库"}[locale];
  actions.append(library);
  if (course.diagnostics.length) {
   course.diagnostics.forEach(function (diagnostic) {
    const link = document.createElement("a");
    link.dataset.courseDiagnostic = "";
    link.href = studyHref(diagnostic.href);
    link.textContent = diagnostic.title[locale];
    actions.append(link);
   });
  } else {
   const pending = button(copy.pending);
   pending.dataset.courseDiagnostic = "";
   pending.disabled = true;
   actions.append(pending);
  }
  const lecture=button(copy.lecture);lecture.disabled=true;lecture.dataset.courseLecture='';actions.append(lecture);$('us-unit-buttons').replaceChildren();
  course.units.forEach(u=>{const id=course.id+':'+u.id,state=progress[id]||'new',card=document.createElement('article'),link=document.createElement('a'),title=document.createElement('strong'),status=document.createElement('small');card.className='us-unit is-'+state;card.dataset.unit=u.id;card.dataset.studyState=state;title.textContent=u.title[locale];status.textContent=(state==='complete'?'✓ ':'')+copy.states[state];if(state==='complete')status.className='us-complete-badge';link.id='us-unit-link-'+course.id+'-'+u.id;const lesson=new URL(studyHref(u.href));lesson.searchParams.set('view','practice');link.href=lesson.href;link.append(title,status);link.onclick=()=>{if(state==='new'){save(id,'started');card.className='us-unit is-started';card.dataset.studyState='started';status.textContent=copy.states.started;}};card.append(link);if(state!=='new'){const done=button(state==='complete'?copy.undo:copy.finish);done.id='us-unit-toggle-'+course.id+'-'+u.id;done.onclick=()=>{save(id,state==='complete'?'started':'complete');render();};card.append(done);}$('us-unit-buttons').append(card);});
  const url=new URL(location.href);url.searchParams.set('locale',locale);url.searchParams.set('course',course.id);history.replaceState(null,'',url);
  if(focusedId&&/^(?:us-course-|us-unit-)/.test(focusedId)){const focus=document.getElementById(focusedId);if(focus)focus.focus({preventScroll:true});}
 }
 document.querySelector('.skip-link').textContent=locale==='ko'?'본문으로 바로가기':locale==='en'?'Skip to content':'跳至正文';$('us-intro').textContent=copy.intro;$('us-completion-note').textContent=copy.note;$('us-full-catalog').textContent=copy.catalog;$('us-full-catalog').href='./catalog.html?role=student&locale='+locale;
 copy.flow.forEach(text=>{const li=document.createElement('li');li.textContent=text;$('us-learning-flow').append(li);});
 document.querySelectorAll('[data-locale]').forEach(el=>{el.setAttribute('aria-pressed',String(el.dataset.locale===locale));el.onclick=()=>{const url=new URL(location.href);url.searchParams.set('locale',el.dataset.locale);location.href=url;};});window.addEventListener('pageshow',render);render();
})();
