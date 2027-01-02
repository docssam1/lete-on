(()=>{'use strict';
 const BASE='https://fgahqumaldheqettmvqg.supabase.co',ENDPOINT=BASE+'/functions/v1/highselect-exams',KEY='sb_publishable_OsjJG92BLMaZrc2jTClt0g_ecdTtf_I';
 const $=id=>document.getElementById(id),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let requestedExam=new URLSearchParams(location.search).get('exam');
 let requestedResult=new URLSearchParams(location.hash.slice(1)).get('result');
 let assetKind='paper',readingPositions={},readingRestoring=false,mountedVersion='',reportAttemptId='';
 const examTitle=exam=>String(exam?.title??'').replace(/(?:지필드\s*)?자체\s*제작\s*/g,'').trim();
 const savedMarks=new Map();let saving=false;
 let answerCache=new Map(),markMode='O',loadingKeys=false;
 let pageIndex=0,pagePositions={},pageGeneration=0,documentRequest=0,examRequest=0,reportExamId='',activePages=[],versionValid=true;
 let token=sessionStorage.getItem('highselectExamToken')||'',staff=sessionStorage.getItem('highselectExamStaff')||'',current=null,expires=0,refreshTimer=null;
 const errors={login_failed:'이름과 승인번호를 확인해 주세요.',try_later:'로그인 시도가 많습니다. 15분 후 다시 입장해 주세요.',login_required:'입장 시간이 지났습니다. 다시 로그인해 주세요.',exam_not_approved:'이 시험의 응시 승인이 필요합니다.',admin_required:'선생님 계정을 확인해 주세요.',storage_unavailable:'저장하지 못했습니다. 잠시 후 다시 시도해 주세요.',exam_version_changed:'시험지가 변경되었습니다. 시험 목록에서 다시 열어 주세요.',response_invalid:'O/X 표시를 확인해 주세요.',self_check_required:'화면을 새로고침한 뒤 O/X로 표시해 주세요.'};
 const message=text=>{$('message').textContent=text||'';};
 function show(id,{record=true,replace=false}={}){if(document.body.dataset.view==='exam-view'&&id!=='exam-view')rememberReading();for(const v of ['login-view','library-view','exam-view','report-view','admin-view'])$(v).hidden=v!==id;document.body.dataset.view=id;$('logout').hidden=id==='login-view';message('');if(id!=='exam-view')clearTimeout(refreshTimer);window.scrollTo({top:0,behavior:'instant'});const heading=$(id).querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}if(record)recordRoute(id,replace);}
 const transferEndpoint=BASE+'/functions/v1/highselect-pages-dpm22-r31116-a';
 const isNewTransfer=id=>/^dp-11-[as]-(?:transfer|entry)-(?:r04|final)$/.test(id||'');
 const hasNewTransfers=(globalThis.HIGHSELECT_AVAILABLE_MOCKS||[]).some(e=>isNewTransfer(e.id));
 async function api(action,{method='GET',body,query={},teacher=false}={}){
  const request=async(endpoint,route=action,signal)=>{
   const q=new URLSearchParams({action:route,...query}),headers={apikey:KEY};if(teacher?staff:token)headers.Authorization='Bearer '+(teacher?staff:token);if(body)headers['Content-Type']='application/json';
   const response=await fetch(endpoint+'?'+q,{method,headers,body:body?JSON.stringify(body):undefined,cache:'no-store',signal});const data=await response.json();if(!response.ok)throw Object.assign(new Error(errors[data.error]||'연결하지 못했습니다. 잠시 후 다시 시도해 주세요.'),{code:data.error,status:response.status});return data;
  };
  if(isNewTransfer(query.exam)||(action==='admin-grant'&&body?.exams?.some(isNewTransfer)))return request(transferEndpoint);
  if(hasNewTransfers&&(action==='exams'||action==='admin-list')){
   const [primary,additional]=await Promise.all([request(ENDPOINT),request(transferEndpoint,action==='admin-list'?'status':action,AbortSignal.timeout(5000)).catch(()=>null)]);
   if(!Array.isArray(additional?.exams))return primary;
   const existing=new Set(primary.exams.map(e=>e.id));
   return {...primary,exams:[...primary.exams,...additional.exams.filter(e=>isNewTransfer(e.id)&&!existing.has(e.id))]};
  }
  return request(ENDPOINT);
 }
 function run(fn){return async event=>{event?.preventDefault();const button=event?.submitter||(event?.type==='click'?event.target.closest?.('button'):null);try{if(button){button.disabled=true;button.setAttribute('aria-busy','true');}message('');await fn(event);}catch(error){if(error.code==='login_required')logout(false);if(error.code==='exam_version_changed')versionChanged();message(error.message||'연결을 확인해 주세요.');if($('save-confirm').open)$('save-error').textContent=error.message;}finally{if(button){button.disabled=(!versionValid&&['submit-responses','confirm-save'].includes(button.id))||($('exam-view').getAttribute('aria-busy')==='true'&&['view-paper','view-answers','view-analysis'].includes(button.id));button.removeAttribute('aria-busy');}}};}
 function logout(server=true){inkTools.reset();if(server&&token)api('logout',{method:'POST'}).catch(()=>{});token='';staff='';sessionStorage.removeItem('highselectExamToken');sessionStorage.removeItem('highselectExamStaff');for(const key of Object.keys(sessionStorage))if(key.startsWith('highselectDraft:')||key.startsWith('highselectReading:'))sessionStorage.removeItem(key);requestedExam=(document.body.dataset.view==='report-view'&&reportExamId)||current?.exam?.id||requestedExam||new URLSearchParams(location.search).get('exam');current=null;reportExamId='';reportAttemptId='';savedMarks.clear();answerCache.clear();mountedVersion='';documentRequest++;examRequest++;pageGeneration++;pagePositions={};$('paper-pages').replaceChildren();$('response-fields').replaceChildren();$('report-content').replaceChildren();$('exam-list').replaceChildren();$('past-results').replaceChildren();$('save-confirm').close();if(requestedExam){const url=new URL(location.href);url.searchParams.set('exam',requestedExam);history.replaceState(null,'',url.pathname+url.search);}show('login-view',{replace:true});document.title='모의고사 | LETE-ON';renderEntrySelection();}
 $('logout').onclick=()=>logout();
 function tab(teacher){$('student-login').hidden=teacher;$('teacher-login').hidden=!teacher;$('student-tab').setAttribute('aria-pressed',String(!teacher));$('teacher-tab').setAttribute('aria-pressed',String(teacher));message('');}
 $('student-tab').onclick=()=>tab(false);$('teacher-tab').onclick=()=>tab(true);
 $('student-login').onsubmit=run(async()=>{const result=await api('login',{method:'POST',body:{name:$('student-name').value,code:$('student-code').value}});token=result.token;staff='';sessionStorage.setItem('highselectExamToken',token);sessionStorage.removeItem('highselectExamStaff');$('student-code').value='';if(requestedResult){const attemptId=requestedResult;requestedResult=null;await restoreRoute({highselectView:'report-view',attemptId});return;}await library();});
 function teacherIdentity(value){const id=value.trim();return id.includes('@')?id:id.toLowerCase()+'@auth.gfield.invalid';}
 $('teacher-login').onsubmit=run(async()=>{const response=await fetch(BASE+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({email:teacherIdentity($('teacher-email').value),password:$('teacher-password').value})});const result=await response.json();if(!response.ok||!result.access_token)throw Error('아이디 또는 이메일과 비밀번호를 확인해 주세요.');staff=result.access_token;await api('admin-list',{teacher:true});token='';sessionStorage.setItem('highselectExamStaff',staff);sessionStorage.removeItem('highselectExamToken');$('teacher-password').value='';await admin();});
 async function library({record=true,preferRequested=true}={}){
  const request=++examRequest;documentRequest++;const wanted=preferRequested?requestedExam:null;requestedExam=null;const data=await api('exams');if(request!==examRequest)return;
  show('library-view',{record,replace:document.body.dataset.view==='login-view'});document.title='내 모의고사 | LETE-ON';$('welcome').textContent=data.name+' · 내 모의고사';
  $('exam-list').innerHTML=groupedLibrary(data.exams,e=>e,examCard,'아직 배정된 시험이 없습니다. 담당 선생님께 응시 승인을 요청해 주세요.');
  $('past-results').textContent='응시 기록을 불러오는 중…';
  await pastResults(request);if(request!==examRequest)return;if(wanted){if(data.exams.some(e=>e.id===wanted))await openExam(wanted,{record});else message('선택한 시험의 응시 승인이 필요합니다. 배정된 시험을 선택해 주세요.');}
 }
 function examCard(e){
  const title=esc(examTitle(e));
  let resume=false;
  try{
   // Some exam lists omit the version. Only the label uses a prefix match.
   // Opening a paper always checks the manifest version before restoring any work.
   resume=['highselectDraft','highselectReading'].some(kind=>{
    const prefix=kind+':'+token.slice(0,16)+':'+e.id+':';
    return e.version?sessionStorage.getItem(prefix+e.version)!==null:Object.keys(sessionStorage).some(key=>key.startsWith(prefix));
   });
  }catch{}
  return `<article class="exam-library-card">
   <h4>${title}</h4><p class="round-format">${e.questionCount}문항${e.durationMinutes?' · '+timeLabel(e):''}${e.mode==='pilot'?' · 시범':''}</p>
   <div class="round-actions">
    <button type="button" class="exam-link" data-exam="${esc(e.id)}" aria-label="${title} ${resume?'이어서 풀기':'시험지 열기'}">${resume?'이어서 풀기':'시험지 열기'}</button>
    <a class="exam-study-entry" href="./study/#exam=${encodeURIComponent(e.id)}" aria-label="${title} 바로 학습">바로 학습</a>
   </div>
   <div class="round-records" data-records="${esc(e.id)}" hidden></div>
  </article>`;
 }
 function groupedLibrary(rows,getExam,card,empty){
  if(!rows.length)return `<p>${empty}</p>`;
  const programs=globalThis.HIGHSELECT_ACADEMY_ENGAGEMENT?.programs||[];
  const sections=new Map();
  for(const row of rows){
   const exam=getExam(row);
   const academy=programs.find(program=>program.code===exam.programId);
   const selection=globalThis.HIGHSELECT_PROMO_NAV?.selectionForExam(exam.id);
   const course=selection?.program===exam.programId?academy?.courses.find(item=>item.id===selection.course):null;
   const key=exam.programId||'other';
   if(!sections.has(key))sections.set(key,{academy,courses:new Map(),count:0});
   const section=sections.get(key);
   const label=course?.label||(academy?'기타 과정':'기타 시험');
   if(!section.courses.has(label))section.courses.set(label,[]);
   section.courses.get(label).push(row);
   section.count++;
  }
  return [...sections].sort(([a],[b])=>programs.findIndex(p=>p.code===a)-programs.findIndex(p=>p.code===b)).map(([code,section])=>`
   <details class="library-academy" data-academy="${esc(code)}"${sections.size===1?' open':''}><summary><span><strong>${esc(section.academy?.publicName||'기타 학원')}</strong><small>${section.count}개</small></span><span aria-hidden="true" class="library-chevron"></span></summary>
    <div class="library-courses">${[...section.courses].map(([label,exams])=>`<section><h3>${esc(label)}</h3><div class="library-papers">${exams.map(card).join('')}</div></section>`).join('')}</div>
   </details>`).join('');
 }
 $('exam-list').onclick=event=>{
  const button=event.target.closest('[data-exam]');
  if(button)return run(()=>openExam(button.dataset.exam))(event);
  return openRecord(event);
 };
 function recordDate(value){
  const stamp=Date.parse(value);
  return Number.isFinite(stamp)?new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(stamp):'';
 }
 function attemptActions(attempt,archive=false){
  const {id,report}=attempt;
  const link='./study/#attempt='+encodeURIComponent(id);
  const date=recordDate(attempt.created_at),label=esc([examTitle(report.exam),date].filter(Boolean).join(' '));
  const wrong=scoreCount(report.wrongCount);
  return `<div class="record-facts">
   ${date?`<time datetime="${esc(attempt.created_at)}">${esc(date)}</time>`:''}
   <span>${report.gradingMethod==='self-reported'?'맞힌 문항':'정답'} <b>${scoreCount(report.correctCount)}/${scoreCount(report.total)}</b>${report.blankCount?' · '+(report.gradingMethod==='self-reported'?'미확인 ':'미응시 ')+scoreCount(report.blankCount):''}${report.reviewCount?' · 검토 필요 '+scoreCount(report.reviewCount):''}</span>
  </div><div class="record-actions">
   <button type="button" ${archive?'data-result':'data-round-result'}="${esc(id)}" aria-label="${label} 진단지 보기">진단지 보기</button>
   ${wrong?`<a class="${archive?'exam-study-entry':'round-review'}" href="${link}" aria-label="${label} 오답 ${wrong}개 복습">오답 ${wrong}개 복습</a>
   <a href="${link}&amp;kind=twin" aria-label="${label} 유사문제 풀기">유사문제 풀기</a>
   <a href="${link}&amp;print=1" aria-label="${label} 오답·유사문제 인쇄">오답·유사문제 인쇄</a>`:''}
  </div>`;
 }
 async function pastResults(request=examRequest){
  const data=await api('attempts');if(request!==examRequest)return;
  if(!data.attempts.length){$('past-results').innerHTML='<p>아직 응시 결과가 없습니다.</p>';return;}
  const attempts=[...data.attempts].sort((a,b)=>(Date.parse(b.created_at)||0)-(Date.parse(a.created_at)||0));
  const byExam=new Map();
  for(const attempt of attempts){
   const id=attempt.report.exam.id;
   if(!byExam.has(id))byExam.set(id,[]);
   byExam.get(id).push(attempt);
  }
  // Update the records in place so a student can open an academy while history loads.
  for(const node of $('exam-list').querySelectorAll('[data-records]')){
   const rows=byExam.get(node.dataset.records);
   if(!rows)continue;
   node.hidden=false;
   node.innerHTML=`<strong class="record-label">최근 응시</strong>${attemptActions(rows[0])}${rows.length>1?`<details class="other-records"><summary>이전 기록 ${rows.length-1}건</summary>${rows.slice(1).map(row=>`<div>${attemptActions(row)}</div>`).join('')}</details>`:''}`;
  }
  const card=a=>`<article class="history-card" data-academy="${esc(a.report.exam.programId)}"><h3>${esc(examTitle(a.report.exam))}</h3>${attemptActions(a,true)}</article>`;
  $('past-results').innerHTML=attempts.slice(0,3).map(card).join('')+(attempts.length>3?`<details class="other-records"><summary>이전 기록 ${attempts.length-3}건</summary>${attempts.slice(3).map(card).join('')}</details>`:'');
 }
 function openRecord(event){
  const button=event.target.closest('[data-result],[data-round-result]');
  if(button)return run(async()=>{
   const request=++examRequest,id=button.dataset.result||button.dataset.roundResult;
   const data=await api('attempt',{query:{id}});
   if(request!==examRequest)return;
   displayReport(data.report,data.id||id,{createdAt:data.created_at});
  })(event);
 }
 $('past-results').onclick=openRecord;
 $('library-history').onclick=()=>$('history-title').focus();
 $('library-papers').onclick=()=>$('papers-title').focus();
 const assetLabels={paper:'시험지',answers:'정답·풀이',analysis:'학습분석지'};
 const assetAction=kind=>kind==='paper'?'manifest':kind;
 function timeLabel(e){return e.pauseLabel?`총 ${e.totalWindowMinutes}분 · 대수 ${e.sectionMinutes.ALG}분 · 기하 ${e.sectionMinutes.GEO}분 · ${e.pauseLabel} ${e.breakMinutes}분`:e.sectionMinutes?`대수 ${e.sectionMinutes.ALG}분 · 기하 ${e.sectionMinutes.GEO}분${e.breakMinutes?' · 휴식 '+e.breakMinutes+'분 별도':''}`:(e.durationMinutes?e.durationMinutes+'분':'');}
 const draftKey=()=>`highselectDraft:${token.slice(0,16)}:${current.exam.id}:${current.exam.version}`;
 const readingKey=()=>`highselectReading:${token.slice(0,16)}:${current.exam.id}:${current.exam.version}`;
 function rememberReading(){
  if(!current||readingRestoring||mountedVersion!==current.exam.id+':'+current.exam.version||document.body.dataset.view!=='exam-view')return;
  const viewport=$('paper-viewport');if(viewport.getClientRects().length)readingPositions[assetKind]={page:pageIndex,zoom:$('page-zoom').value,top:viewport.scrollTop,left:viewport.scrollLeft};
  try{sessionStorage.setItem(readingKey(),JSON.stringify({kind:assetKind,positions:readingPositions}));}catch{}
 }
 function loadReading(){
  try{const v=JSON.parse(sessionStorage.getItem(readingKey())||'null');if(!v||!v.positions)return null;const positions={};for(const kind of ['paper','answers','analysis']){const p=v.positions[kind];if(p&&Number.isInteger(p.page)&&p.page>=0&&['100','150','200','300'].includes(p.zoom)&&Number.isFinite(p.top)&&p.top>=0&&Number.isFinite(p.left)&&p.left>=0)positions[kind]={page:p.page,zoom:p.zoom,top:p.top,left:p.left};}return {kind:['paper','answers','analysis'].includes(v.kind)?v.kind:'paper',positions};}catch{return null;}
 }
 function restoreReadingPosition(){const p=readingPositions[assetKind],v=$('paper-viewport');if(!p||!v.getClientRects().length)return;v.scrollTop=p.top;v.scrollLeft=p.left;updatePan();}
 function recordRoute(id,replace=false){
  const state={highselectView:id,...(id==='exam-view'?{examId:current.exam.id}:{}),...(id==='report-view'?{attemptId:reportAttemptId}:{})};
  const hash=id==='exam-view'?'#exam='+encodeURIComponent(current.exam.id):id==='library-view'?'#library':id==='report-view'?'#result='+encodeURIComponent(reportAttemptId):id==='admin-view'?'#teacher':'';
  const previous=history.state;
  if(replace||!previous||previous.highselectView===id&&previous.examId===state.examId&&previous.attemptId===state.attemptId)history.replaceState(state,'',location.pathname+location.search+hash);else history.pushState(state,'',location.pathname+location.search+hash);
 }
 function renderEntrySelection(){
  const e=(globalThis.HIGHSELECT_AVAILABLE_MOCKS||[]).find(x=>x.id===requestedExam);$('entry-selection').hidden=!e;if(!e)return;
  $('entry-exam-title').textContent=examTitle(e);$('entry-exam-spec').textContent=e.scope+' · '+e.questionCount+'문항 · '+timeLabel(e);
  const selection=globalThis.HIGHSELECT_PROMO_NAV?.selectionForExam(e.id);$('entry-course-back').href='./promo/'+(selection?'#academy='+encodeURIComponent(selection.program)+'&course='+encodeURIComponent(selection.course):'');
 }
 function displayReport(report,id,{saved=false,record=true,createdAt}={}){reportAttemptId=id||'';renderReport(report,createdAt);loadDiagnosticHistory(report,id,createdAt);$('saved-result-status').hidden=!saved;$('saved-result-status').textContent=saved?'O/X 결과를 저장했습니다.':'';show('report-view',{record});document.title='학습 진단지 | LETE-ON';}
 async function restoreRoute(state){
  $('save-confirm').close();const request=++examRequest;documentRequest++;
  if(!token&&!staff){show('login-view',{record:false});renderEntrySelection();return;}
  if(state?.highselectView==='exam-view'&&state.examId&&token){await openExam(state.examId,{record:false});return;}
  if(state?.highselectView==='report-view'&&state.attemptId&&token){const data=await api('attempt',{query:{id:state.attemptId}});if(request!==examRequest)return;displayReport(data.report,data.id||state.attemptId,{record:false,createdAt:data.created_at});return;}
  if(staff){await admin();return;}await library({record:false,preferRequested:false});
 }
 window.addEventListener('popstate',event=>run(()=>restoreRoute(event.state))());

 function responses(){return current.questions.map(q=>document.querySelector(`input[name="ox-${q.number}"]:checked`)?.value||'');}
 function specLabel(e){const count={paper:e.pageCount,answers:e.answerPageCount,analysis:e.analysisPageCount}[assetKind];return `${e.questionCount}문항${e.durationMinutes?' · '+timeLabel(e):''} · ${assetLabels[assetKind]} ${count}쪽`;}
 function showPage(index,{scroll=true,focusReader=false}={}){
  if(!activePages.length)return;
  pageIndex=Math.max(0,Math.min(activePages.length-1,index));pagePositions[assetKind]=pageIndex;
  [...$('paper-pages').children].forEach((p,i)=>p.classList.toggle('is-current',i===pageIndex));
  const paperInk=$('paper-ink');
  paperInk.replaceChildren();
  $('print-key').hidden=assetKind!=='paper';$('pen-toggle').hidden=assetKind!=='paper';
  if(assetKind!=='paper'){paperInk.hidden=true;$('pen-toggle').setAttribute('aria-expanded','false');}
  const page=$('paper-pages').children[pageIndex];
  if(page&&assetKind==='paper'){
   if(!page.querySelector('.ink-wrap')){
    inkTools.mount(page,mountedVersion+':'+pageIndex,'img');
    page.inkControl=page.previousElementSibling;
    page.inkControl.remove();
   }
   paperInk.append(page.inkControl);
   if(paperInk.hidden)paperInk.querySelector('[data-ink=move]')?.click();
  }
  $('page-select').value=String(pageIndex);$('page-position').textContent=`${pageIndex+1} / ${activePages.length}쪽`;
  $('previous-page').disabled=pageIndex===0;$('next-page').disabled=pageIndex===activePages.length-1;
  if(scroll)$('paper-viewport').scrollTo({top:0,left:0,behavior:'instant'});
  updatePan();rememberReading();
  if(focusReader&&matchMedia('(max-width:800px)').matches)focusReadingArea();
 }
 function updatePan(){
  const viewport=$('paper-viewport'),zoom=Number($('page-zoom').value),max=viewport.scrollWidth-viewport.clientWidth;
  $('reader-pan').hidden=zoom<=100;$('pan-center').hidden=zoom<300;
  const ratio=max>0?viewport.scrollLeft/max:0;
  for(const [id,position] of [['pan-left',0],['pan-center',.5],['pan-right',1]])$(id).setAttribute('aria-pressed',String(Math.abs(ratio-position)<.025));
 }
 function setZoom(value){
  const viewport=$('paper-viewport'),max=viewport.scrollWidth-viewport.clientWidth,ratio=max>0?viewport.scrollLeft/max:0;
  $('page-zoom').value=value;viewport.dataset.zoom=value;
  viewport.scrollLeft=ratio*Math.max(0,viewport.scrollWidth-viewport.clientWidth);updatePan();fitViewport();rememberReading();
 }
 function panTo(ratio){const viewport=$('paper-viewport');viewport.scrollTo({left:ratio*Math.max(0,viewport.scrollWidth-viewport.clientWidth),top:viewport.scrollTop,behavior:'instant'});updatePan();rememberReading();}
 function focusReadingArea(){
  const workspace=document.querySelector('.exam-workspace'),viewport=$('paper-viewport');
  const offset=viewport.getBoundingClientRect().top-workspace.getBoundingClientRect().top;
  viewport.style.height=Math.max(160,innerHeight-68-offset-144)+'px';
  workspace.scrollIntoView({block:'start',behavior:'instant'});fitViewport();
 }
 function mountPages(data,{preserveScroll=false}={}){
  readingRestoring=true;mountedVersion=current.exam.id+':'+current.exam.version;const reading=readingPositions[assetKind];if(reading&&!preserveScroll)$('page-zoom').value=reading.zoom;
  const generation=++pageGeneration,viewport=$('paper-viewport'),top=viewport.scrollTop,left=viewport.scrollLeft;
  viewport.dataset.zoom=$('page-zoom').value;const pages=$('paper-pages');activePages=data.pages;$('print-paper').disabled=true;$('retry-pages').hidden=true;
  let loaded=0,failed=0;pages.replaceChildren();
  const status=()=>{if(generation!==pageGeneration)return;$('paper-status').textContent=failed?'불러오지 못한 쪽이 있습니다.':loaded===activePages.length?'':`페이지 불러오는 중 ${loaded} / ${activePages.length}`;$('retry-pages').hidden=!failed;$('print-paper').disabled=failed>0||loaded!==activePages.length;};
  for(const [i,p] of data.pages.entries()){
   const section=document.createElement('section');section.className='exam-page';
   const img=document.createElement('img');img.alt=`${assetLabels[assetKind]} ${p.number}쪽`;
   img.onload=()=>{loaded++;status();};img.onerror=()=>{failed++;status();};img.src=p.url;
   section.append(img);pages.append(section);
  }
  $('print-layout').hidden=assetKind!=='paper';
  status();expires=Date.parse(data.expiresAt);$('print-paper').textContent=assetKind==='paper'?'원본 인쇄':assetLabels[assetKind]+' 전체 인쇄';
  $('view-answers').hidden=!current.exam.answerPageCount;$('view-analysis').hidden=!current.exam.analysisPageCount;
  pages.setAttribute('aria-label',assetLabels[assetKind]);viewport.setAttribute('aria-label',assetLabels[assetKind]+' 페이지, 확대 시 가로로 이동할 수 있습니다');
  $('page-select').innerHTML=data.pages.map((p,i)=>`<option value="${i}">${p.number}쪽</option>`).join('');
  $('exam-spec').textContent=specLabel(current.exam);showPage(reading?.page??pagePositions[assetKind]??0,{scroll:!preserveScroll});
  if(preserveScroll){viewport.scrollTop=top;viewport.scrollLeft=left;}else restoreReadingPosition();updatePan();readingRestoring=false;
 }
 function scheduleRenew(){clearTimeout(refreshTimer);refreshTimer=setTimeout(renewPages,8*60000);}
 function versionChanged(){versionValid=false;message('시험지가 변경되었습니다. 내 시험 목록에서 다시 열어 주세요.');$('submit-responses').disabled=true;$('confirm-save').disabled=true;}
 async function renewPages(){
  if(!current||$('exam-view').hidden)return;
  const kind=assetKind,id=current.exam.id,request=documentRequest;
  try{const renewed=await api(assetAction(kind),{query:{exam:id}});if(!current||current.exam.id!==id||assetKind!==kind||request!==documentRequest||$('exam-view').hidden)return;if(renewed.exam.version!==current.exam.version){versionChanged();return;}mountPages(renewed,{preserveScroll:true});scheduleRenew();}catch(error){if(error.code==='login_required'){logout(false);message(error.message);return;}message(error.message);$('retry-pages').hidden=false;}
 }
 function setPane(pane,{focus=false}={}){
  rememberReading();
  document.querySelector('.exam-workspace').dataset.mobilePane=pane;
  const step=pane==='answers'?'flow-marks':'view-'+assetKind;
  for(const button of document.querySelectorAll('.exam-flow button'))button.setAttribute('aria-pressed',String(button.id===step));
  $('mobile-paper').setAttribute('aria-pressed',String(pane==='paper'));$('mobile-answers').setAttribute('aria-pressed',String(pane==='answers'));
  if(focus){const target=pane==='answers'?$('response-title'):$('paper-viewport');target.focus({preventScroll:true});if(pane==='paper'&&matchMedia('(max-width:800px)').matches)focusReadingArea();else target.scrollIntoView({block:'start',behavior:'instant'});}
  fitViewport();
  if(pane==='paper')restoreReadingPosition();
  else prepareAnswers();
  updatePan();
 }
 function fitViewport(){
  const viewport=$('paper-viewport'),panel=document.querySelector('.response-panel'),mobile=matchMedia('(max-width:800px)').matches;
  if(viewport.getClientRects().length)viewport.style.height=Math.max(mobile?160:320,innerHeight-Math.max(mobile?72:16,viewport.getBoundingClientRect().top)-(mobile?144:80))+'px';
  if(panel.getClientRects().length)panel.style.height=Math.max(360,innerHeight-Math.max(mobile?68:16,panel.getBoundingClientRect().top)-(mobile?96:24))+'px';
 }
 function fitAnswerCards(){
  if(!current||markMode==='manual'||!$('response-fields').clientWidth)return;
  const panels=[...$('response-fields').querySelectorAll('.row-answer[data-loaded]')];
  for(const panel of panels)panel.closest('.ox-row').removeAttribute('data-span');
  for(const panel of panels){
   const row=panel.closest('.ox-row');
   if(panel.scrollWidth>panel.clientWidth+1)row.dataset.span='2';
   if(panel.scrollWidth>panel.clientWidth+1)row.dataset.span='3';
  }
 }
 window.addEventListener('resize',()=>{fitViewport();updatePan();fitAnswerCards();});
 document.fonts?.ready.then(fitViewport);
 function updateCheck(){
  const marks=responses(),marked=marks.filter(Boolean).length,missing=marks.length-marked;
  const manual=markMode==='manual';
  const correct=marks.filter(value=>value==='O').length+(markMode==='X'?missing:0);
  const wrong=marks.filter(value=>value==='X').length+(markMode==='O'?missing:0);
  $('check-count').textContent=manual?`표시 ${marked} / ${marks.length} · 미확인 ${missing}`:`정답 ${correct} · 오답 ${wrong}`;
  $('mobile-count').textContent=manual?`${marked}/${marks.length}`:`${correct}/${marks.length}`;
  $('first-unmarked').hidden=!manual;
  $('first-unmarked').disabled=!missing;
  $('reset-marks').hidden=manual;
  $('reset-marks').disabled=saving||!marked;
  $('response-form').dataset.grading=markMode;
  $('mark-help').textContent=manual?'문항마다 O 또는 X를 고르세요.':markMode==='O'?'맞은 문제를 누르세요. 나머지는 오답입니다.':'틀린 문제를 누르세요. 나머지는 정답입니다.';
  for(const button of document.querySelectorAll('[data-mode]')){
   button.setAttribute('aria-pressed',String(button.dataset.mode===markMode));
   button.disabled=saving;
  }
  [...$('response-fields').children].forEach((row,i)=>{
   const chosen=marks[i]===markMode;
   row.querySelector('[data-key]').disabled=manual;
   row.querySelector('[data-key]').setAttribute('aria-pressed',String(chosen));
   row.querySelector('[data-clear]').disabled=!marks[i];
  });
 }
 async function loadSavedMarks(data,request){
  const e=data.exam,key=`highselectDraft:${token.slice(0,16)}:${e.id}:${e.version}`;
  try{if(sessionStorage.getItem(key)!==null||savedMarks.has(key))return false;}catch{}
  try{
   const history=await api('attempts');if(request!==examRequest)return false;
   const latest=history.attempts.find(a=>a.report?.exam?.id===e.id&&a.report.exam.version===e.version&&a.report.gradingMethod==='self-reported');
   const rows=latest?.report?.items;
   if(Array.isArray(rows)&&rows.length===e.questionCount&&rows.every((row,i)=>row.number===i+1&&['correct','wrong','blank'].includes(row.state)))savedMarks.set(key,rows.map(row=>row.state==='correct'?'O':row.state==='wrong'?'X':''));
   return false;
  }catch(error){if(error.code==='login_required')throw error;return true;}
 }
 function setExamLoading(loading){
  $('exam-view').setAttribute('aria-busy',String(loading));for(const kind of ['paper','answers','analysis'])$('view-'+kind).disabled=loading;
 }
 async function openExam(id,{record=true}={}){
  rememberReading();const request=++examRequest;setExamLoading(true);try{
  const data=await api('manifest',{query:{exam:id}});if(request!==examRequest)return;
  const savedLoadFailed=await loadSavedMarks(data,request);if(request!==examRequest)return;
  current=data;assetKind='paper';pagePositions={};readingPositions={};const reading=loadReading();readingPositions=reading?.positions||{};mountedVersion='';versionValid=true;documentRequest++;show('exam-view',{record});const e=current.exam;
  $('exam-title').textContent=examTitle(e);document.title=examTitle(e)+' | LETE-ON';setPane('paper');
  $('exam-mode').textContent=e.mode==='pilot'?'시범 모의고사 · O/X 자가채점':'모의고사 · O/X 자가채점';$('pilot-note').hidden=e.mode!=='pilot';
  setZoom(matchMedia('(max-width:800px)').matches?'200':'100');mountPages(current);
  answerCache=new Map();loadingKeys=false;markMode='O';
  $('print-layout').href='./study/#exam='+encodeURIComponent(e.id)+'&version='+encodeURIComponent(e.version)+'&paper=1';
  $('response-fields').innerHTML=current.questions.map(q=>`<fieldset class="ox-row" data-number="${q.number}">
   <legend><button type="button" class="show-key" data-key="${q.number}" aria-pressed="false">
    <span>${q.number}번</span>
    <span class="row-answer" id="key-${q.number}">…</span>
   </button></legend>
   <label><input type="radio" name="ox-${q.number}" value="O" aria-label="${q.number}번 O"><span>O</span></label>
   <label><input type="radio" name="ox-${q.number}" value="X" aria-label="${q.number}번 X"><span>X</span></label>
   <button type="button" class="ox-clear" data-clear="${q.number}" aria-label="${q.number}번 표시 지우기">지우기</button>
  </fieldset>`).join('');
  let restored=false,restoredSaved=false;
  try{
   const saved=sessionStorage.getItem(draftKey());
   const draft=JSON.parse(saved||'null')||savedMarks.get(draftKey());
   const marks=Array.isArray(draft)?draft:draft?.marks;
   if(Array.isArray(marks)&&marks.length===e.questionCount){
    restoredSaved=!saved;
    markMode=['O','X','manual'].includes(draft.mode)?draft.mode:marks.includes('')?'manual':'O';
    current.questions.forEach((q,i)=>{
     if(['O','X'].includes(marks[i]))document.querySelector(`input[name="ox-${q.number}"][value="${marks[i]}"]`).checked=true;
    });
    restored=true;
   }
  }catch{}
  $('draft-status').textContent=savedLoadFailed?'저장한 O/X를 불러오지 못했습니다. 결과 목록에서 다시 확인해 주세요.':restoredSaved?'저장한 O/X 결과입니다. 표시를 바꾸면 다시 저장해 주세요.':restored?'이 탭의 임시 표시를 불러왔습니다.':'표시한 내용은 이 탭에 임시 저장됩니다.';
  $('submit-responses').disabled=false;$('confirm-save').disabled=false;updateCheck();fitViewport();
  if(!matchMedia('(max-width:800px)').matches)prepareAnswers();
  if(matchMedia('(max-width:800px)').matches&&innerHeight-$('paper-viewport').getBoundingClientRect().top-144<200)focusReadingArea();
  scheduleRenew();if(reading&&reading.kind!=='paper'&&current.exam[{answers:'answerPageCount',analysis:'analysisPageCount'}[reading.kind]])await showDocument(reading.kind,{capture:false});
  }finally{if(request===examRequest)setExamLoading(false);}
 }
 function saveDraft(){updateCheck();try{sessionStorage.setItem(draftKey(),JSON.stringify({mode:markMode,marks:responses()}));$('draft-status').textContent='이 탭에 임시 저장됨 · 결과 저장 전';}catch{$('draft-status').textContent='임시 저장을 사용할 수 없습니다. 결과 저장을 눌러 주세요.';}}
 $('pen-toggle').onclick=()=>{
  const panel=$('paper-ink');
  panel.hidden=!panel.hidden;
  $('pen-toggle').setAttribute('aria-expanded',String(!panel.hidden));
  panel.querySelector(panel.hidden?'[data-ink="move"]':'[data-ink="pen"]')?.click();
  fitViewport();
 };
 for(const button of document.querySelectorAll('[data-mode]')){
  button.onclick=()=>{
   if(saving||markMode===button.dataset.mode)return;
   const next=button.dataset.mode;
   if(next!=='manual'){
    for(const row of $('response-fields').children){
     const checked=row.querySelector('input:checked');
     if(checked&&checked.value!==next)checked.checked=false;
    }
   }
   markMode=next;
   saveDraft();
   prepareAnswers();
  };
 }
 $('reset-marks').onclick=()=>{
  for(const input of $('response-fields').querySelectorAll('input:checked'))input.checked=false;
  saveDraft();
 };
 async function answerFor(exam, number, cache){
  if(!cache.has(number)){
   const request=globalThis.LETE_STUDY_SOURCE('',{examId:exam.id,original:{number}}).then(({family})=>{
    const answer=String(family?.original?.answer??'').trim();
    if(family?.examId!==exam.id||family.version!==exam.version||family.original?.number!==number||!answer)throw Error('missing answer');
    return answer;
   }).catch(error=>{cache.delete(number);throw error;});
   cache.set(number,request);
  }
  return cache.get(number);
 }
 async function prepareAnswers(){
  if(loadingKeys||!current||markMode==='manual')return;
  const exam=current.exam,cache=answerCache;
  loadingKeys=true;
  const rows=[...$('response-fields').children];
  for(let i=0;i<rows.length;i+=4){
   await Promise.all(rows.slice(i,i+4).map(async row=>{
    const number=Number(row.dataset.number),panel=row.querySelector('.row-answer');
    if(panel.dataset.loaded)return;
    try{
     const answer=await answerFor(exam,number,cache);
     if(panel.isConnected){
      panel.innerHTML=globalThis.LETE_STUDY_MATH_MARKUP.mathText(answer);
      panel.dataset.loaded='true';
     }
    }catch{
     if(panel.isConnected)panel.textContent='정답·풀이 확인';
    }
   }));
   if(cache!==answerCache||!current)return;
  }
  loadingKeys=false;
  fitAnswerCards();
 }
 async function loadAnswerKey(){
  const request=examRequest,exam=current.exam,session=token,cache=answerCache;
  const byNumber=new Map();
  for(let i=0;i<current.questions.length;i+=4){
   await Promise.all(current.questions.slice(i,i+4).map(async ({number})=>{
    byNumber.set(number,await answerFor(exam,number,cache));
   }));
   if(request!==examRequest||session!==token)return null;
  }
  return byNumber;
 }
 $('print-key').onclick=run(async()=>{
  const exam=current.exam;
  $('paper-status').textContent='정답표를 준비하고 있습니다.';
  let answers;
  try{answers=await loadAnswerKey();}
  catch{
   if(current?.exam===exam)$('paper-status').textContent='정답표를 불러오지 못했습니다. 다시 눌러 주세요.';
   return;
  }
  if(!answers)return;
  const output=$('answer-print');
  output.replaceChildren();
  const heading=document.createElement('h1');
  heading.textContent=examTitle(exam)+' · 정답표';
  const rows=document.createElement('ol');
  for(const q of current.questions){
   const row=document.createElement('li');
   row.value=q.number;
   row.innerHTML=globalThis.LETE_STUDY_MATH_MARKUP.mathText(answers.get(q.number));
   rows.append(row);
  }
  output.append(heading,rows);
  document.body.classList.add('key-only');
  window.addEventListener('afterprint',()=>{document.body.classList.remove('key-only');output.replaceChildren();},{once:true});
  $('paper-status').textContent='';
  window.print();
 });

 $('response-fields').onchange=saveDraft;
 $('response-fields').onclick=event=>{
  const key=event.target.closest('[data-key]');
  if(key&&markMode!=='manual'&&!saving){
   const input=key.closest('.ox-row').querySelector('input[value="'+markMode+'"]');
   input.checked=!input.checked;
   saveDraft();
   return;
  }
  const b=event.target.closest('[data-clear]');
  if(b){
   document.querySelectorAll(`input[name="ox-${b.dataset.clear}"]`).forEach(i=>i.checked=false);
   saveDraft();
  }
 };
 $('first-unmarked').onclick=()=>{const row=[...$('response-fields').children].find(row=>!row.querySelector('input:checked'));if(row){row.scrollIntoView({block:'center',behavior:'instant'});row.querySelector('input[type=radio]').focus({preventScroll:true});}};
 async function showDocument(kind,{capture=true}={}){
  if(!current)return;if(capture)rememberReading();const request=++documentRequest,id=current.exam.id;
  const data=await api(assetAction(kind),{query:{exam:id}});
  if(request!==documentRequest||!current||current.exam.id!==id||$('exam-view').hidden)return;
  if(data.exam.version!==current.exam.version){versionChanged();return;}
  assetKind=kind;mountPages(data);setPane('paper',{focus:matchMedia('(max-width:800px)').matches});scheduleRenew();
 }
 $('flow-marks').onclick=()=>setPane('answers',{focus:true});
 for(const kind of ['paper','answers','analysis'])$('view-'+kind).onclick=run(()=>showDocument(kind));
 $('retry-pages').onclick=run(()=>showDocument(assetKind));
 $('previous-page').onclick=()=>showPage(pageIndex-1,{focusReader:true});$('next-page').onclick=()=>showPage(pageIndex+1,{focusReader:true});
 $('page-select').onchange=()=>showPage(Number($('page-select').value),{focusReader:true});
 $('page-zoom').onchange=()=>setZoom($('page-zoom').value);
 $('pan-left').onclick=()=>panTo(0);$('pan-center').onclick=()=>panTo(.5);$('pan-right').onclick=()=>panTo(1);
 $('paper-viewport').addEventListener('scroll',()=>{updatePan();rememberReading();},{passive:true});
 window.addEventListener('pagehide',rememberReading);
 async function submitResponses(){
  if(saving)return;
  saving=true;
  const fallback={O:'X',X:'O',manual:''}[markMode];
  const marks=responses().map(value=>value||fallback);
  const savedKey=draftKey(),session=token,id=current.exam.id,version=current.exam.version,request=examRequest;
  const fields=[...$('response-fields').children,...document.querySelectorAll('[data-mode]'),$('reset-marks')];fields.forEach(f=>f.disabled=true);$('draft-status').textContent='O/X 결과 저장 중…';
  try{
   const result=await api('submit',{method:'POST',query:{exam:id},body:{version,method:'self-check',responses:marks}});
   if(token!==session)return;savedMarks.set(savedKey,marks);sessionStorage.removeItem(savedKey);
   if(request===examRequest&&current?.exam.id===id&&!$('exam-view').hidden){$('save-confirm').close();displayReport(result.report,result.id,{saved:true,createdAt:result.created_at});}
   else if(!$('library-view').hidden)await pastResults();
  }catch(error){if(token===session&&current?.exam.id===id)$('draft-status').textContent='결과를 저장하지 못했습니다. O/X 표시는 유지됩니다.';throw error;}
  finally{saving=false;fields.forEach(f=>f.disabled=false);if(current)updateCheck();}
 }
 $('response-form').onsubmit=run(async()=>{
  const marks=responses(),missing=marks.filter(v=>!v).length;
  if(missing){
   const rest=markMode==='manual'?'미확인으로 남습니다.':markMode==='O'?'오답으로 채점합니다.':'정답으로 채점합니다.';
   $('save-confirm-detail').textContent=`전체 ${marks.length}문항 중 체크하지 않은 ${missing}문항은 ${rest}`;
   $('save-error').textContent='';$('save-confirm').showModal();return;
  }
  await submitResponses();
 });
 $('confirm-save').onclick=run(submitResponses);$('cancel-save').onclick=()=>{$('save-confirm').close();$('submit-responses').focus();};
 $('save-confirm').addEventListener('close',()=>{if(!$('exam-view').hidden&&!$('submit-responses').disabled)$('submit-responses').focus();});
 function commentSection(report){
  if(report.gradingMethod!=='self-reported')return '';
  const comments=globalThis.HIGHSELECT_SELF_CHECK_COMMENTS;
  const c=comments.build(report);
  if(!c)return '<section class="learning-comments"><h2>학습 코멘트</h2><p>결과 기록을 확인한 뒤 코멘트를 다시 불러와 주세요.</p></section>';
  const diagnostic=globalThis.HIGHSELECT_DIAGNOSTIC_GUIDES;
  const guide=diagnostic.build(report.exam,report.domains);
  const evidence=diagnostic.evidence(report.items,report.exam);
  const plan=diagnostic.cutoffPlan(report,guide.reference,evidence.recovery);
  const parent=diagnosticNarrative(report,evidence,plan).parent;
  const priorities=[...evidence.repeated,...evidence.check].slice(0,3);
  return `<section class="learning-comments" aria-labelledby="teacher-comments-title"><div class="comment-heading"><h2 id="teacher-comments-title">학습 코멘트</h2><span>${esc(c.source)}</span></div><p>${esc(c.summary)}</p>${c.coverage?`<p class="help">${esc(c.coverage)}</p>`:''}${priorities.length?`<h3>먼저 다시 풀 유형</h3><ol class="comment-priorities">${priorities.map(topic=>`<li><span>${esc([topic.term,topic.unit,topic.minor].filter(Boolean).join(' · '))}</span><p><b>${esc(topic.label)}</b> · X ${esc(itemNumbers(topic.wrong))}</p><p>${esc(comments.nextStep({domain:topic.domain,majorUnit:topic.unit,detailType:topic.label},{targeted:true}))}</p></li>`).join('')}</ol>`:''}<p>${esc(c.next)}</p><div class="parent-comment"><h3>학부모 코멘트</h3><p data-parent-comment>${esc(parent)}</p><button type="button" data-copy-comment>코멘트 복사</button><p class="comment-copy-status" role="status" aria-live="polite"></p></div></section>`;
 }
 async function commentAction(event){
  const button=event.target.closest('[data-copy-comment],[data-comment-filter],[data-comment-answers]');if(!button)return false;
  if(button.hasAttribute('data-comment-answers')){$('report-reopen').click();return true;}
  if(button.dataset.commentFilter){
   $('report-content').querySelector(`.result-filters [data-result-filter="${button.dataset.commentFilter}"]`)?.click();
   const title=$('item-results-title');title.tabIndex=-1;title.focus();title.scrollIntoView({block:'start',behavior:'instant'});return true;
  }
  const box=button.closest('.parent-comment'),text=box.querySelector('[data-parent-comment]'),status=box.querySelector('.comment-copy-status');
  try{await navigator.clipboard.writeText(text.textContent);status.textContent='코멘트를 복사했습니다.';}catch{const range=document.createRange();range.selectNodeContents(text);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent='문장을 선택했습니다. 복사해서 사용해 주세요.';}
  return true;
 }
 const scoreCount=value=>Number.isSafeInteger(value)&&value>=0?value:0;
 function diagnosticBar(row,cut,stateLabels){
  const total=scoreCount(row.total);
  const values=['correct','wrong','review','blank'];
  let position=0;
  const pieces=values.flatMap(key=>{
   const count=scoreCount(row[key]);
   if(!count||!total)return [];
   const width=count/total*100;
   const segment=`<rect class="graph-${key}" x="${position}" y="3" width="${width}" height="8"/>`;
   position+=width;
   return [segment];
  }).join('');
  const cutoff=Number.isSafeInteger(cut)&&cut>0&&cut<=total?cut:null;
  const marker=cutoff===null?'':`<line class="graph-cutline" data-cutline="${cutoff}" x1="${cutoff/total*100}" x2="${cutoff/total*100}" y1="0" y2="14" vector-effect="non-scaling-stroke"/>`;
  const parts=values.filter(key=>key==='correct'||row[key]).map(key=>stateLabels[key]+' '+scoreCount(row[key]));
  const description=[row.label,parts.join(', '),'전체 '+total+'문항',cutoff===null?'':'공개 기준 '+cutoff+'문항'].filter(Boolean).join('. ');
  return `<li class="diagnostic-bar-row"><div><strong>${esc(row.label)}</strong><span>${total?Math.round(row.correct/total*100)+'% · ':''}${esc(parts.join(' · '))} <small>/ ${total}문항</small></span></div>
    <svg class="diagnostic-bar" viewBox="0 0 100 14" preserveAspectRatio="none" role="img" aria-label="${esc(description)}"><rect class="graph-background" x="0" y="3" width="100" height="8"/>${pieces}${marker}</svg>
  </li>`;
 }
 function diagnosticReference(reference, officialUrl, result){
  const event=reference?.round?`대치 ${esc(reference.round.replace('-', '년 '))}월 모집 · ${esc(reference.course)}`:'';
  const threshold=reference?.minimum?`<p class="diagnostic-cut-value">${reference.minimum}<small> / ${reference.total}문항 이상</small></p>`:'';
  const areaCuts=reference?.sections?.length?`<ul class="diagnostic-area-cuts">${reference.sections.map(x=>`<li>${esc(x.label)} <b>${x.minimum} / ${x.total}</b> 이상</li>`).join('')}</ul>`:'';
  let comparison='';
  if(reference?.minimum){
   const pending=scoreCount(result.blankCount)+scoreCount(result.reviewCount);
   if(pending)comparison=`미확인·검토 필요 ${pending}문항${result.gradingMethod==='self-reported'?'의 O/X부터 확인하세요.':'을 확인한 뒤 비교하세요.'}`;
   else{
    const gap=(label,count,minimum)=>count<minimum?`${label} ${minimum-count}개 부족`:count===minimum?`${label} 기준과 같음`:`${label} +${count-minimum}개`;
    comparison=[gap('총점',scoreCount(result.correctCount),reference.minimum),...reference.sections.map(rule=>{
      const count=result.domains.filter(domain=>domain.label===rule.label).reduce((sum,domain)=>sum+scoreCount(domain.correct),0);
      return gap(rule.label,count,rule.minimum);
    })].join(' · ');
   }
  }
  const url=reference?.url||officialUrl;
  return `<section class="diagnostic-reference" aria-labelledby="diagnostic-cut-title">
    <h3 id="diagnostic-cut-title">${esc(reference?.heading||'공개 합격 기준')}</h3>
    ${event?`<p class="diagnostic-reference-round">${event}</p>`:''}
    ${threshold||(!reference?'<p class="diagnostic-reference-message">이 시험 형식과 일치하는 공개 합격선이 확인되지 않았습니다.</p>':'')}
    ${areaCuts}${comparison?`<p class="diagnostic-comparison">${esc(comparison)}</p>`:''}
    ${reference?.note?`<p class="diagnostic-reference-note">${esc(reference.note)}</p>`:''}
    ${threshold?'<p class="diagnostic-reference-note">그래프의 선은 해당 모집 공지 기준입니다. 입반 결과는 학원에서 안내합니다.</p>':''}
    ${url?`<a class="diagnostic-official" href="${esc(url)}" target="_blank" rel="noopener noreferrer">모집 공지 보기</a>`:''}
  </section>`;
 }
 function diagnosticMarks(items,reviewUrl,status){
  const groups=new Map();
  for(const item of items){
   const label=item.domain||'통합';
   if(!groups.has(label))groups.set(label,[]);
   groups.get(label).push(item);
  }
  const pin={correct:'O',wrong:'X',blank:'–',review:'△'};
  return `<section class="diagnostic-marks" aria-labelledby="diagnostic-marks-title"><h2 id="diagnostic-marks-title">문항별 표시</h2>
    <div class="diagnostic-mark-groups">${[...groups].map(([group,rows])=>`<div><h3>${esc(group)}</h3><ol>${rows.map(item=>{
      const kind=Object.hasOwn(pin,item.state)?item.state:'review';
      const name=esc(item.number+'번 · '+(status[kind]||'확인 필요'));
      const mark=`<span>${esc(item.number)}</span><b>${pin[kind]}</b>`;
      return `<li class="diagnostic-mark mark-${kind}">${kind==='wrong'&&reviewUrl
        ?`<a href="${reviewUrl}&amp;number=${encodeURIComponent(item.number)}" aria-label="${name} · 오답 복습">${mark}</a>`
        :`<span aria-label="${name}">${mark}</span>`}</li>`;
    }).join('')}</ol></div>`).join('')}</div>
  </section>`;
 }
 function diagnosticCurriculum(analysis,status,difficulties){
  if(!analysis?.semester.length)return '';
  const columns=['correct','wrong','blank','review'].filter(key=>key!=='review'||analysis.unit.some(row=>row.review>0));
  const bars=analysis.semester.map(row=>diagnosticBar(row,null,status)).join('');
  const unitRows=analysis.unit.map(row=>`<tr><th scope="row"><small>${esc(row.term)} · ${esc(row.major)}</small><strong>${esc(row.minor)}</strong></th>
    ${columns.map(key=>`<td class="diagnostic-count-${key}">${row[key]}</td>`).join('')}<td>${Math.round(row.correct/row.total*100)}%</td><td>${row.total}</td></tr>`).join('');
  return `<section class="diagnostic-curriculum" aria-labelledby="diagnostic-curriculum-title" data-appendix="${analysis.unit.length>8||analysis.semester.length>4}">
    <h2 id="diagnostic-curriculum-title">교과과정 분석</h2>
    <div class="diagnostic-curriculum-grid">
      <section class="diagnostic-term-breakdown" aria-labelledby="diagnostic-terms-title">
        <h3 id="diagnostic-terms-title">학년·학기별 결과</h3>
        <ul class="diagnostic-bars">${bars}</ul>
        <h3 class="diagnostic-difficulty-title">난이도별 결과</h3>
        <ul class="diagnostic-bars diagnostic-difficulty">${difficulties.map(row=>diagnosticBar(row,null,status)).join('')}</ul>
      </section>
      <section class="diagnostic-unit-breakdown" aria-labelledby="diagnostic-units-title">
        <h3 id="diagnostic-units-title">대단원·소단원별 결과</h3>
        <table aria-labelledby="diagnostic-units-title">
          <thead><tr><th scope="col">학년·학기 · 대단원 · 소단원</th>${columns.map(key=>`<th scope="col">${esc(status[key])}</th>`).join('')}<th scope="col">정답률</th><th scope="col">전체</th></tr></thead>
          <tbody>${unitRows}</tbody>
        </table>
      </section>
    </div>
  </section>`;
 }
 const itemNumbers=items=>items.map(i=>i.number??i).join('·')+'번';
 function diagnosticNarrative(r,evidence,plan){
  const review=evidence.repeated[0]||evidence.check[0];
  const strong=evidence.strengths[0];
  const worst=r.domains.filter(row=>row.wrong>0 && row.correct+row.wrong>=2)
   .sort((a,b)=>b.wrong-a.wrong || a.correct/(a.correct+a.wrong)-b.correct/(b.correct+b.wrong))[0];
  const checked=r.correctCount+r.wrongCount;
  const scoreText=r.gradingMethod==='self-reported'&&checked<r.total
   ?`전체 ${r.total}문항 중 ${checked}문항을 확인했습니다. O ${r.correctCount}개, X ${r.wrongCount}개입니다.`
   :`이번 회차는 ${r.total}문항 중 ${r.correctCount}문항을 맞혔습니다.`;
  const areaText=worst?` ${worst.label}에서 ${worst.total}문항 중 ${worst.wrong}문항이 X입니다.`:'';
  const topicText=review?` ${review.label}(${itemNumbers(review.wrong)})${review.wrong.length>1?'에서 X가 반복됐습니다.':'부터 다시 풀어 보세요.'}`:'';
  const strengthText=strong?` ${strong.label}은 ${strong.items.length}문항 모두 O입니다.`:'';
  const pendingText=r.blankCount?` 미확인 ${r.blankCount}문항은 채점을 마친 뒤 함께 확인해 주세요.`:'';
  const cutoffText=plan?.picks.length?` 공개 기준과 비교하면 ${itemNumbers(plan.picks)}을 다시 맞혔을 때 총 ${plan.after}/${r.total}이고 영역별 최소 기준도 충족합니다.`:'';
  return {review, summary:scoreText+areaText+topicText+strengthText+pendingText,
   parent:scoreText+areaText+strengthText+pendingText+(review?` ${review.label}(${itemNumbers(review.wrong)})을 다시 푼 뒤, 아이가 어떤 조건을 써서 풀었는지 설명하게 해 주세요.`:'')+cutoffText};
 }
 function diagnosticEvidence(r,evidence,guide,reviewItem){
  const plan=globalThis.HIGHSELECT_DIAGNOSTIC_GUIDES.cutoffPlan(r,guide.reference,evidence.recovery);
  const {review,summary,parent}=diagnosticNarrative(r,evidence,plan);
  const target=plan?.picks.length?plan.picks:evidence.recovery.slice(0,3);
  const targetScope=review?[review.term,review.unit,review.minor].filter(Boolean).join(' · '):'';
  const practice=review?globalThis.HIGHSELECT_SELF_CHECK_COMMENTS.nextStep({
   domain:review.domain,majorUnit:review.unit,detailType:review.label
  },{targeted:true}):'';
  const recoverySection=target.length?`<div class="diagnostic-recovery">
    <h3>${plan?.picks.length?'공개 기준까지 다시 풀 문항':'먼저 다시 풀 문항'}</h3>
    <p>${plan?.picks.length?`아래 ${target.length}문항을 다시 맞히면 ${r.correctCount}개에서 ${plan.after}개가 됩니다.`:'표시된 난이도와 문항 번호를 기준으로 골랐습니다.'}</p>
    <ul>${target.map(item=>`<li><b>${item.number}번</b><span>${esc(globalThis.HIGHSELECT_DIAGNOSTIC_GUIDES.pathFor(item,r.exam).type||'유형 확인 필요')}</span>${reviewItem(item,true)}</li>`).join('')}</ul>
    ${plan?.picks.length?'<p>이 회차에서 해당 문항을 다시 맞혔을 때의 계산입니다.</p>':''}
   </div>`:'';
  const groupList=(title,rows)=>rows.length?`<div><h3>${title}</h3><ul>${rows.slice(0,4).map(row=>`<li><span>${esc([row.term,row.unit,row.minor].filter(Boolean).join(' · ')||row.domain)}</span><b>${esc(row.label)}</b><span>O ${row.correct.length} / ${row.items.length}문항${row.wrong.length?` · X ${itemNumbers(row.wrong)}`:''}</span></li>`).join('')}</ul></div>`:'';
  const topicEvidence=groupList('같은 유형에서 반복된 X',evidence.repeated)
   +groupList('한 문항씩 다시 확인할 유형',evidence.check)
   +groupList('두 문항 이상 모두 맞힌 유형',evidence.strengths);
  const books=guide.books||[];
  return `<section class="diagnostic-evidence learning-comments" aria-labelledby="diagnostic-evidence-title">
   <h2 id="diagnostic-evidence-title">이번 회차 진단과 복습 순서</h2>
   <p class="diagnostic-takeaway">${esc(summary)}</p>
   <div class="comment-actions">${r.wrongCount?'<button type="button" data-comment-filter="wrong">오답 번호만 보기</button>':r.blankCount?'<button type="button" data-comment-filter="blank">미확인 문항 보기</button>':''}${r.exam.answerPageCount?'<button type="button" data-comment-answers>정답·풀이 보기</button>':''}</div>
   ${topicEvidence?`<div class="diagnostic-topics">${topicEvidence}</div>`:''}
   <div class="diagnostic-plan">
    <div class="diagnostic-study-plan">
     ${recoverySection}
     <h3>다시 풀고 확인하기</h3>
     <ol><li>${review?`${esc(itemNumbers(review.wrong))}을 답을 가리고 풉니다. ${esc(practice)}`:r.blankCount?'미확인 문항부터 정답·풀이와 대조해 채점을 마칩니다.':'답을 가리고 풀이의 근거를 설명합니다.'}</li>
     <li>${review?'학습 도우미에서 유사문제와 응용문제를 한 문항씩 풉니다. 두 문제 모두 풀이 근거를 설명하고 맞히면 다음 유형으로 넘어갑니다.':'같은 과정의 다음 회차를 정해 제한 시간 안에 풉니다.'}</li>
     <li>다음 회차에서 같은 유형의 O/X를 비교합니다.</li></ol>
    </div>
    ${books.length?`<section class="diagnostic-books" aria-labelledby="diagnostic-books-title"><h3 id="diagnostic-books-title">추천 교재</h3>
    ${targetScope?`<p class="diagnostic-book-scope"><strong>먼저 볼 범위</strong> ${esc(targetScope)}</p>`:''}
    <ol>${books.map(book=>`<li><strong>${esc(book.title)}</strong><span>${esc(book.use)}</span></li>`).join('')}</ol>
    </section>`:''}
   </div>
   <div class="parent-comment"><h3>학부모 코멘트</h3><p data-parent-comment>${esc(parent)}</p><button type="button" data-copy-comment>코멘트 복사</button><p class="comment-copy-status" role="status" aria-live="polite"></p></div>
  </section>`;
 }
 async function loadDiagnosticHistory(report,id,createdAt){
  const section=$('diagnostic-history');
  if(!section||!id||!createdAt)return;
  let rows;
  try{rows=(await api('attempts')).attempts;}catch{return;}
  if(!section.isConnected||!Array.isArray(rows))return;
  const guide=globalThis.HIGHSELECT_DIAGNOSTIC_GUIDES;
  const result=guide?.comparableAttempts(rows,{report:globalThis.HIGHSELECT_SELF_CHECK_COMMENTS.prepare(report),id,created_at:createdAt});
  if(!result)return;
  const {rows:attempts,practice,repeated,limited}=result;
  const domains=report.domains.map(d=>d.label).filter(label=>label!=='통합'||report.domains.length>1);
  const first=attempts.at(0).report,last=attempts.at(-1).report;
  const hasPending=r=>Boolean(r.blankCount||r.reviewCount);
  const diff=last.correctCount-first.correctCount;
  const completed=attempts.length>1&&attempts.every(({report:r})=>!hasPending(r)&&r.correctCount+r.wrongCount===r.total);
  const trend=!limited&&completed
   ?`첫 회차 대비 최근 회차 ${diff===0?'맞힌 문항 수 변화 없음':diff>0?'+'+diff+'문항':diff+'문항'}`:'';
  const references=completed?attempts.map(({report:r})=>r.exam.questionCount===r.total?guide.build(r.exam,r.domains).reference:null):[];
  const base=references[0];
  const cutoff=base&&references.every(r=>r?.sourceId===base.sourceId&&r.minimum===base.minimum)
    ?base.minimum:undefined;
  const chart=completed?globalThis.HIGHSELECT_SCORE_TREND?.render(attempts.map(({report:r},index)=>({
    label:examTitle(r.exam).match(/최종(?:\s*\(마무리\))?|\d+회(?: [AS]판)?(?=\s|$)/)?.[0]?.replace(/\s*\(마무리\)/,'')||`${index+1}번째`,score:r.correctCount,
  })),report.total,cutoff):'';
  section.innerHTML=`<h2 id="diagnostic-history-title">같은 과정의 회차별 기록</h2>
   <p>${limited?'최근 30건에서 같은 형식의 회차별 첫 기록을 표시합니다.':practice?'이번 재응시는 복습 기록입니다. 아래는 회차별 최초 저장 결과입니다.':'형식이 같은 회차의 최초 저장 결과입니다.'}${trend?' '+trend+'.':''}</p>
   ${chart||''}
   <div class="diagnostic-trend-list">${attempts.map(attempt=>`<article>
    <h3>${esc(examTitle(attempt.report.exam))}</h3><p><b>${attempt.report.correctCount} / ${attempt.report.total}</b>${hasPending(attempt.report)?` · 미확정 ${(attempt.report.blankCount||0)+(attempt.report.reviewCount||0)}문항`:''}</p>
    <ul>${domains.map(label=>{const d=attempt.report.domains.find(domain=>domain.label===label);return `<li>${esc(label)} <b>${d.correct}/${d.total}</b></li>`;}).join('')}</ul>
   </article>`).join('')}</div>
   ${repeated.length?`<p><strong>이전 회차에서도 X였던 유형</strong> ${esc(repeated.map(topic=>topic.label+' '+itemNumbers(topic.wrong)).join(' · '))}</p>`:''}`;
  section.hidden=false;
 }
 // Older reports only return correct/total by area. Fill missing counts from
 // the saved item states only when both totals and classifications agree.
 function reportDomains(report){
  return (report.domains||[]).map(row=>{
   if(Number.isInteger(row.wrong)&&Number.isInteger(row.blank))return row;
   const items=report.items.filter(i=>(i.domain||i.majorUnit)===row.label);
   const counts={correct:0,wrong:0,blank:0,review:0};
   for(const item of items)if(Object.hasOwn(counts,item.state))counts[item.state]++;
   if(items.length!==row.total||Object.values(counts).reduce((sum,n)=>sum+n,0)!==row.total||counts.correct!==row.correct)return row;
   return {...counts,...row};
  });
 }
 function renderReport(r,createdAt){
  r=globalThis.HIGHSELECT_SELF_CHECK_COMMENTS?.prepare(r)||r;
  reportExamId=r.exam.id;const self=r.gradingMethod==='self-reported',status={correct:self?'O':'정답',wrong:self?'X':'오답',blank:self?'미확인':'미응시',review:'풀이 확인 필요'};
  const reviewUrl=reportAttemptId?'./study/#attempt='+encodeURIComponent(reportAttemptId):'';
  const wrong=scoreCount(r.wrongCount),blank=scoreCount(r.blankCount),review=scoreCount(r.reviewCount);
  const studyLinks=`<nav class="report-study-links" aria-label="학습 방법">
   ${wrong&&reviewUrl?`<a class="study-link" href="${reviewUrl}">오답 ${wrong}개 복습</a>
   <a class="study-link study-link-twin" href="${reviewUrl}&amp;kind=twin">유사문제 풀기</a>
   <a class="study-link study-link-secondary study-print-choice" href="${reviewUrl}&amp;print=1">오답·유사문제 인쇄</a>`:''}
   <a class="study-link${wrong&&reviewUrl?' study-link-secondary':''}" href="./study/#exam=${encodeURIComponent(r.exam.id)}">바로 학습</a>
  </nav>`;
  const practiceLinks=wrong&&reviewUrl?`<section class="instant-review"><h2>오답별 유사문제</h2><div>${r.items.filter(i=>i.state==='wrong').map(i=>`<a href="${reviewUrl}&amp;kind=twin&amp;number=${encodeURIComponent(i.number)}">${esc(i.number)}번</a>`).join('')}</div></section>`:'';
  const reviewItem=(i,fromPlan=false)=>i.state==='wrong'&&reviewUrl?`<a class="${fromPlan?'recovery-link':'review-item-link'}" href="${reviewUrl}&amp;number=${encodeURIComponent(i.number)}" aria-label="${esc(i.number)}번 ${fromPlan?'복습 시작':'다시 풀기'}">다시 풀기</a>`:'';
  $('report-reopen').hidden=!r.exam.answerPageCount;
  const domains=Array.isArray(r.domains)?reportDomains(r):[];
  const guideExam=r.exam.questionCount===r.total?r.exam:{...r.exam,questionCount:0};
  const diagnostic=globalThis.HIGHSELECT_DIAGNOSTIC_GUIDES;
  const guide=diagnostic?.build(guideExam,domains)||{};
  const evidence=diagnostic.evidence(r.items,r.exam);
  const globalScore={label:'전체',total:r.total,correct:r.correctCount,wrong:r.wrongCount,blank:r.blankCount,review:r.reviewCount};
  const dateLabel=recordDate(createdAt);
  const source=guide.reference;
  $('report-content').innerHTML=`<header class="diagnostic-heading">
    <div><h2>${esc(examTitle(r.exam))}</h2><p>${self?'O/X 자가채점':'자동채점'}${dateLabel?' · '+esc(dateLabel):''}</p></div>
    <div class="report-figures">
     <span>맞힌 문항 <strong>${scoreCount(r.correctCount)}</strong> / ${scoreCount(r.total)}</span>
     <span>오답 <strong>${wrong}</strong></span>
     ${blank?`<span>${esc(status.blank)} <strong>${blank}</strong></span>`:''}
     ${review?`<span>검토 필요 <strong>${review}</strong></span>`:''}
    </div>
    ${studyLinks}
   </header>
    <section class="diagnostic-overview" aria-labelledby="diagnostic-overview-title">
      <div class="diagnostic-score"><h3 id="diagnostic-overview-title">전체·영역별 분석</h3>
        <ul class="diagnostic-legend">${['correct','wrong','blank',...(review?['review']:[])].map(key=>`<li class="legend-${key}">${esc(status[key])}</li>`).join('')}${source?.minimum?'<li class="legend-cutline">공개 기준</li>':''}</ul>
        <ul class="diagnostic-bars">${diagnosticBar(globalScore,source?.minimum,status)}${domains.filter(d=>d.label!=='통합'||domains.length!==1).map(d=>diagnosticBar(d,source?.sections?.find(s=>s.label===d.label)?.minimum,status)).join('')}</ul>
      </div>${diagnosticReference(source,guide.officialUrl,r)}
    </section>
    ${practiceLinks}
    ${diagnosticEvidence(r,evidence,guide,reviewItem)}
    <section id="diagnostic-history" class="diagnostic-history" aria-labelledby="diagnostic-history-title" hidden></section>
    ${diagnosticMarks(r.items,reviewUrl,status)}
    ${diagnosticCurriculum(diagnostic.curriculum(r.items,r.exam),status,evidence.difficulty)}
    <section class="diagnostic-detail" aria-labelledby="item-results-title"><h2 id="item-results-title">문항별 결과</h2><p class="result-path-order">학년·학기 → 대단원 → 소단원 → 유형</p><div class="result-filters" role="group" aria-label="볼 문항"><button data-result-filter="all" aria-pressed="true">전체</button><button data-result-filter="wrong" aria-pressed="false">${self?'X 문항':'오답'}</button><button data-result-filter="blank" aria-pressed="false">${self?'미확인':'미응시'}</button></div><ol class="result-items">${r.items.map(i=>{
      const path=diagnostic.pathFor(i,r.exam);
      return `<li data-state="${esc(i.state)}"><b>${i.number}번</b><span class="result-state state-${esc(i.state)}">${esc(status[i.state]||'확인 필요')}</span>
       <div>
        <div class="result-curriculum"><span>${esc(path.term||'학년·학기 확인 필요')}</span><span>${esc(path.major||'대단원 확인 필요')}</span><span>${esc(path.minor||'소단원 확인 필요')}</span></div>
        <p><b>유형</b> ${esc(path.type||'유형 확인 필요')} <small>${esc(diagnostic.difficulty(i.difficulty))}</small></p>${reviewItem(i)}
       </div></li>`;
    }).join('')}</ol><p id="result-empty" hidden>해당하는 문항이 없습니다.</p></section>`;
 }
 $('report-content').onclick=async event=>{if(await commentAction(event))return;const button=event.target.closest('[data-result-filter]');if(!button)return;const filter=button.dataset.resultFilter;for(const b of $('report-content').querySelectorAll('[data-result-filter]'))b.setAttribute('aria-pressed',String(b===button));let count=0;for(const row of $('report-content').querySelectorAll('.result-items li')){row.hidden=filter!=='all'&&row.dataset.state!==filter;if(!row.hidden)count++;}$('result-empty').hidden=count>0;};
 $('report-reopen').onclick=run(async()=>{await openExam(reportExamId);if(assetKind!=='answers')await showDocument('answers');});
 $('report-print').onclick=()=>window.print();
 $('mobile-answers').onclick=()=>setPane('answers',{focus:true});$('mobile-paper').onclick=()=>setPane('paper',{focus:true});
 $('print-paper').onclick=()=>{if(!$('print-paper').disabled)window.print();};$('back-library').onclick=run(()=>library({preferRequested:false}));$('report-library').onclick=run(()=>library({preferRequested:false}));
 async function admin(){const result=await api('admin-list',{teacher:true});show('admin-view');const names=Object.fromEntries(result.exams.map(e=>[e.id,examTitle(e)]));$('grant-exams').innerHTML=result.exams.map(e=>`<label class="check-label"><input type="checkbox" name="grant-exam" value="${esc(e.id)}" checked><span>${esc(examTitle(e))}${e.mode==='pilot'?' · 시범':''}</span></label>`).join('');if(!$('grant-until').value)$('grant-until').value=new Date(Date.now()+30*86400000).toISOString().slice(0,10);$('student-grants').innerHTML=result.students.map(s=>`<div class="grant-row"><div><b>${esc(s.name)}${s.active?'':' · 중지'}</b><p>${s.exam_grants.map(id=>esc(names[id]||'모의고사')).join(' / ')}</p><p>${new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul'}).format(new Date(s.expires_at))}까지</p></div>${s.active?`<button data-disable="${esc(s.id)}">이용 중지</button>`:''}</div>`).join('')||'<p>아직 승인한 학생이 없습니다.</p>';await teacherAttempts();}
 $('grant-form').onsubmit=run(async()=>{const exams=[...document.querySelectorAll('[name="grant-exam"]:checked')].map(i=>i.value);if(!exams.length)throw Error('응시할 시험을 선택해 주세요.');const result=await api('admin-grant',{teacher:true,method:'POST',body:{name:$('grant-name').value,exams,expiresAt:$('grant-until').value+'T23:59:59+09:00'}});$('issued-code').textContent=`${result.student.name} 승인번호: ${result.approvalCode} — 학생에게 전달해 주세요. 번호는 이 화면에서 한 번만 표시합니다.`;await admin();});
 $('student-grants').onclick=run(async event=>{const b=event.target.closest('[data-disable]');if(b){await api('admin-disable',{teacher:true,method:'POST',body:{id:b.dataset.disable}});await admin();}});
 async function teacherAttempts(){const data=await api('admin-attempts',{teacher:true});$('teacher-attempts').innerHTML=data.attempts.map(a=>`<button class="exam-link" data-attempt="${esc(a.id)}"><span><strong>${esc(a.student?.name||'학생')} · ${esc(examTitle(a.report.exam))}</strong><small>${a.report.gradingMethod==='self-reported'?'자가채점 O':'정답'} ${a.report.correctCount}/${a.report.total} · 확인 필요 ${a.report.reviewCount}</small></span><span>결과 보기</span></button>`).join('')||'<p>아직 제출된 답안이 없습니다.</p>';}
 async function teacherReview(id){const a=await api('admin-attempt',{teacher:true,query:{id}});a.report=globalThis.HIGHSELECT_SELF_CHECK_COMMENTS?.prepare(a.report)||a.report;const self=a.report.gradingMethod==='self-reported';$('teacher-review').innerHTML=`<h2>${esc(a.student?.name||'학생')} · 답안 확인</h2><p>${a.report.gradingMethod==='self-reported'?'자가채점 O':'정답'} ${a.report.correctCount}/${a.report.total} · 확인 필요 ${a.report.reviewCount}</p>${commentSection(a.report)}<div class="report-table-wrap"><table><thead><tr><th>번호</th><th>표시한 결과</th><th>상태</th></tr></thead><tbody>${a.report.items.map((item,i)=>`<tr><td>${item.number}</td><td>${esc(Array.isArray(a.responses[i])?a.responses[i].join(', '):a.responses[i])}</td><td>${item.state==='review'?`<button data-review-id="${esc(a.id)}" data-revision="${a.revision}" data-number="${item.number}" data-decision="correct">정답 처리</button> <button data-review-id="${esc(a.id)}" data-revision="${a.revision}" data-number="${item.number}" data-decision="wrong">오답 처리</button>`:({correct:self?'O':'정답',wrong:self?'X':'오답',blank:self?'미확인':'미응시'}[item.state]||'확인 필요')}</td></tr>`).join('')}</tbody></table></div>`;}
 $('teacher-attempts').onclick=run(async event=>{const b=event.target.closest('[data-attempt]');if(b)await teacherReview(b.dataset.attempt);});
 $('teacher-review').onclick=run(async event=>{if(await commentAction(event))return;const b=event.target.closest('[data-review-id]');if(b){await api('admin-review',{teacher:true,method:'POST',body:{id:b.dataset.reviewId,revision:Number(b.dataset.revision),number:Number(b.dataset.number),decision:b.dataset.decision}});await teacherReview(b.dataset.reviewId);await teacherAttempts();}});
 const hashExam=new URLSearchParams(location.hash.slice(1)).get('exam');
 const initial=requestedResult?{highselectView:'report-view',attemptId:requestedResult}:history.state;if(hashExam)requestedExam=hashExam;else if(requestedResult||location.hash==='#library'||location.hash==='#result')requestedExam=null;renderEntrySelection();
 if(staff)run(admin)();else if(token){requestedResult=null;if(hashExam)run(()=>openExam(hashExam,{record:false}))();else if(initial?.highselectView==='report-view'&&initial.attemptId)run(()=>restoreRoute(initial))();else run(library)();}else{document.body.dataset.view='login-view';history.replaceState({highselectView:'login-view'},'',location.href);}
})();
