// Design preview. Reuse the verified archive and read the student's existing local records.
(() => {
  'use strict';
  const library=window.GFIELDAMCOriginalPaperLibrary, manifest=window.GFIELDAMCStudyPapers;
  const query=new URLSearchParams(location.search), languages=['ko','en','zh-Hans'];
  const langs={'ko':'ko','en':'en','zh-Hans':'zh-Hans'}, names={amc8:'AMC 8',amc10:'AMC 10',amc12:'AMC 12',aime:'AIME'};
  const $=id=>document.getElementById(id), el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
  const words={
    product:['보딩스쿨 수학','Boarding School Math','寄宿学校数学'], preview:['시안','Preview','设计预览'], head:['경시 공부','Math competitions','数学竞赛学习'], skip:['본문으로 바로가기','Skip to content','跳至正文'], nav:['학습 메뉴','Study navigation','学习菜单'], language:['언어','Language','语言'],
    guide:['시험 안내','Exam guide','考试说明'],paper:['시험지·답안','Paper & answers','试卷与作答'],results:['진단 결과','Results','诊断结果'],plan:['학습 로드맵','Study plan','学习路线图'],
    selected:['선택한 시험','Selected paper','已选试卷'],change:['시험 바꾸기','Change paper','更换试卷'],done:['선택 마치기','Done','完成选择'],contest:['대회','Competition','竞赛'],year:['연도','Year','年份'],form:['회차','Session','场次'],
    questions:['문항',' questions',' 题'],minutes:['분',' min',' 分钟'],points:['점',' points',' 分'],ofPoints:['점 만점',' points possible',' 分满分'],officialTime:['대회 시간','Contest time','考试时间'],
    open:['시험지 열기','Open paper','打开试卷'],answers:['답안 입력','Enter answers','填写答案'],guideTitle:['채점 기준','Scoring','计分规则'],correct:['정답','Correct','答对'],wrong:['오답','Incorrect','答错'],blank:['미응답','Blank','未作答'],
    timer:['타이머는 시험을 시작할 때 선택할 수 있어요.','You can choose whether to use the timer.','开始作答时可选择是否计时。'],
    void:['25번은 답과 관계없이 6점을 받습니다.','Question 25 earns 6 points regardless of the answer.','第25题无论如何作答均得6分。'],
    aimeFormat:['단답형','Short answer','填空题'],amcFormat:['5지선다형','Multiple choice','五选一'],
    aimeEntry:['각 문항에 0부터 999까지의 정수로 답합니다.','Enter a whole number from 0 to 999 for each question.','每题填入一个 0 到 999 之间的整数。'],
    amcEntry:['각 문항에서 A부터 E까지의 보기 중 하나를 고릅니다.','Choose one answer from A through E for each question.','每题从 A 至 E 五个选项中选出一个答案。'],
    book:['원본 시험지','Original paper','原版试卷'],bookHelp:['화면에서 쪽을 넘겨 읽거나 인쇄할 수 있어요.','Read the original pages on screen or print a copy.','可在屏幕上逐页阅读或打印试卷。'],
    resultsEmpty:['아직 이 시험의 결과가 없어요.','No saved result for this paper yet.','此试卷暂无已保存的成绩。'],resultsHelp:['채점한 뒤 결과를 저장하면 이 기기에서 다시 볼 수 있어요.','Grade your answers and save the result to review it on this device.','批改后保存成绩，即可在此设备上复查。'],history:['저장된 진단 보기','View saved results','查看已保存的诊断'], attempts:['응시 기록','Saved attempts','作答记录'], score:['점수','Score','得分'],partial:['일부 입력','Partial entry','部分已填写'],
    myStudy:['내 공부','My study list','我的学习清单'],studyHelp:['교과 단원과 경시 기출을 담고, 공부할 순서를 바꿀 수 있어요.','Add course units and contest papers, then choose what to study first.','添加课程单元和竞赛真题，并调整学习顺序。'],gradeMap:['학년별 로드맵','Grade roadmap','各年级学习路线'],grade:['학년','Grade','年级'],
    board:['판서로 복습','Worked examples','板书讲解'],review:['문항별 복습','Review questions','逐题复习'],notebook:['내 오답노트','My corrections','我的错题本'],numbers:['문항 번호','Question numbers','题号'],practice:['유사문제 풀기','Try a related problem','做一道同类题'],conceptPractice:['같은 개념 연습','Practise the same concept','同一概念练习'],practicePending:['유사문제 준비 중','Related problem in preparation','同类题准备中'],practiceLoading:['유사문제 불러오는 중','Loading practice','正在加载练习'],amc2023q7:['직선과 직사각형의 교점','Where lines meet a rectangle','直线与长方形边界的交点'],aime1:['등차수열의 제10항','The tenth term of an arithmetic sequence','等差数列的第十项'],amc6:['직사각형 테두리의 넓이','Area of a rectangular border','长方形边框的面积'],amc22:['다섯 중앙값의 중앙값','The median of five medians','五个中位数的中位数'],
  };
  let lang=langs[query.get('locale')] ?? 'ko';
  const title=(key)=>words[key][languages.indexOf(lang)];
  const pages=['guide','paper','results','plan'];
  let panel=pages.includes(query.get('view'))?query.get('view'):'guide', picker=false;
  let program=Object.hasOwn(names,query.get('program'))?query.get('program'):(['amc6','amc22','amc2023q7'].includes(query.get('board'))?'amc8':'aime');
  let grade=Math.max(3,Math.min(12,Number(query.get('grade'))|| (program==='amc8'?7:9)));
  let year=Number(query.get('year')||(query.get('board')==='amc2023q7'?2023:0)), form=query.get('form');
  const papers=(p)=>manifest.papers.filter(x=>x.program===p && x.available);
  const years=()=>[...new Set(papers(program).map(x=>x.year))].sort((a,b)=>b-a);
  const forms=()=>papers(program).filter(x=>x.year===year).map(x=>x.form);
  function normalize(){if(!years().includes(year))year=years()[0];if(!forms().includes(form))form=program==='aime'&&forms().includes('II')?'II':forms()[0];}
  normalize();
  const gradeFor=()=>{const r={amc8:[6,8],amc10:[7,10],amc12:[8,12],aime:[8,12]}[program];return Math.min(r[1],Math.max(r[0],grade));};
  const url=(path,params,hash='')=>{const u=new URL(path,location.href);for(const [k,v] of Object.entries(params))if(v!=='')u.searchParams.set(k,v);u.hash=hash;return u.href;};
  const paperURL=(hash,g=gradeFor())=>url('../competition-paper-review.html',{program,grade:g,locale:lang,year,form},hash);
  const roadmapURL=(hash)=>url('../boarding-roadmap.html',{locale:lang,grade},hash);
  const displayForm=(f)=>library.seasonalForm(program,year,f)?library.formLabel(program,year,f,lang):f;
  const identity=()=>library.paperTitle(program,year,form,lang);
  const format=()=>library.formatFor(program,year,form);
  const btn=(cls,text,fn)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;};
  const link=(cls,text,href)=>{const a=el('a',cls,text);a.href=href;return a;};
  function syncURL(){const u=new URL(location.href);for(const [k,v] of Object.entries({locale:lang,program,year,form,grade,view:panel})){if(v==='')u.searchParams.delete(k);else u.searchParams.set(k,v);}history.replaceState(null,'',u);}
  function go(tab){panel=tab;picker=false;syncURL();draw();$('desk-nav').querySelector('[aria-current="page"]').focus();}
  function number(n){return lang==='ko'?n+'번':lang==='en'?'Q'+n:'第'+n+'题';}
  function choose(s,value){
    const previous=paperId();
    if(s==='contest'){program=value;form=null;normalize();}
    else if(s==='year'){year=value;normalize();}
    else if(s==='form')form=value;
    else grade=value;
    if(previous!==paperId())window.dispatchEvent(new Event('study-desk-paper-changed'));
    syncURL();draw();
    document.querySelector('[data-choices="'+s+'"] [aria-pressed="true"]')?.focus({preventScroll:true});
  }
  function choices(s,list,selected,label,optName){
    const field=el('fieldset');field.dataset.choices=s;const opts=el('div','desk-options');
    field.append(el('legend','',label),opts);
    for(const v of list){const b=btn('desk-option',optName(v),()=>choose(s,v));b.setAttribute('aria-pressed',String(v===selected));opts.append(b);}
    return field;
  }
  function election(container){
    const row=el('div','desk-row');row.append(el('span','desk-over',title('selected')));
    const button=btn('desk-small',title(picker?'done':'change'),()=>{picker=!picker;draw();$('desk-picker-trigger').focus({preventScroll:true});});button.id='desk-picker-trigger';button.setAttribute('aria-expanded',String(picker));button.setAttribute('aria-controls','desk-picker');row.append(button);container.append(row);
    const pickerBox=el('div','desk-picker');pickerBox.id='desk-picker';pickerBox.hidden=!picker;container.append(pickerBox);
    if(picker){pickerBox.append(choices('contest',Object.keys(names),program,title('contest'),p=>names[p]),choices('year',years(),year,title('year'),String));if(forms().length>1)pickerBox.append(choices('form',forms(),form,title('form'),displayForm));}
  }
  function meta(c){
    const f=format(), m=el('div','desk-meta');
    for(const s of [f.itemCount+title('questions'),f.durationMinutes+title('minutes'),title(program==='aime'?'aimeFormat':'amcFormat')])m.append(el('span','',s));c.append(m);
  }
  function exam(c) {
    election(c);c.append(el('h2','desk-paper-title',identity()));meta(c);
    if(panel==='guide'){
      c.append(link('desk-action',title('open'),paperURL('paper-book')));
      const d=el('div','desk-band'), dl=el('dl');d.append(el('h3','',title('guideTitle')),dl);
      for(const [part,k] of [['correct','correct'],['wrong','wrong'],['blank','blank']]){dl.append(el('dt','',title(k)),el('dd','',format().scoring[part]+title('points')));}
      if(format().scoreAdjustment)d.append(el('p','',title('void')));c.append(d);
    } else {
      c.append(el('p','',title(program==='aime'?'aimeEntry':'amcEntry')),el('p','',title('timer')));
      const a=el('div','desk-aux');a.append(link('desk-action',title('open'),paperURL('paper-book')),link('desk-link',title('answers'),paperURL('paper-answer-panel')));c.append(a);
      const d=el('div','desk-band');d.append(el('h3','',title('book')),el('p','',title('bookHelp')));c.append(d);
    }
  }
  function records(c) {
    election(c);c.append(el('h2','desk-paper-title',identity()));
    let data=[];try{data=window.GFIELDLocalLearningRecord.storage.loadCompetitionDiagnosticHistory(undefined,program).filter(x=>x.paper?.year===year&&x.paper?.form===form);}catch{}
    if(!data.length){
      const d=el('div','desk-empty');d.append(el('h3','',title('resultsEmpty')),el('p','',title('resultsHelp')));c.append(d,link('desk-action',title('open'),paperURL('paper-book')));return;
    }
    c.append(el('h3','',title('attempts')));
    for(const record of data){const r=el('div','desk-record');r.append(el('strong','',record.examDate||record.savedAt.slice(0,10)));
      const s=record.summary;
      if(Number.isFinite(record.paper.points))r.append(el('p','desk-num',title('score')+' '+record.paper.points+' / '+record.paper.max));
      else if(s.unmarked)r.append(el('p','',title('partial')+' '+(s.itemCount-s.unmarked)+' / '+s.itemCount));
      r.append(el('p','',[title('correct')+' '+s.correct,title('wrong')+' '+s.wrong,title('blank')+' '+s.blank].join(' · ')));c.append(r);
    }c.append(link('desk-link',title('history'),paperURL('saved-diagnostic-history',data[0].grade)));
  }
  function plan(c){c.append(el('span','desk-over',title('plan')),el('h2','',title('myStudy')),el('p','',title('studyHelp')));
    const grades=el('div','desk-picker desk-road-grade');grades.append(choices('grade',Array.from({length:10},(_,i)=>3+i),grade,title('grade'),g=>lang==='en'?String(g):lang==='ko'?g+'학년':g+'年级'));c.append(grades);
    const a=el('div','desk-aux');a.append(link('desk-action',title('myStudy'),roadmapURL('my-study')),link('desk-link',title('gradeMap'),roadmapURL('grade-map')));c.append(a);}
  function graphic(){const d=el('div','desk-board-art');d.setAttribute('aria-hidden','true');
    d.innerHTML='<svg viewBox="0 0 350 120" preserveAspectRatio="xMidYMid meet"><g fill="none" stroke="#597994" stroke-width="1.4"><path d="M28 77h291m-6-4 7 4-7 4"/><path d="M49 77Q77 22 106 77Q134 22 163 77Q191 22 220 77Q248 22 277 77" stroke-dasharray="3 3" stroke="#7594ac"/></g><g fill="#2b5375"><circle cx="49" cy="77" r="4"/><circle cx="106" cy="77" r="3"/><circle cx="163" cy="77" r="3"/><circle cx="220" cy="77" r="3"/><circle cx="277" cy="77" r="3"/></g><g text-anchor="middle" fill="#2d4d6b" font-family="Georgia,serif" font-style="italic" font-size="21"><text x="77" y="43">+d</text><text x="134" y="43">+d</text><text x="192" y="43">+d</text><text x="248" y="43">+d</text></g><g text-anchor="middle" fill="#1c344f" font-family="Georgia,serif" font-size="18"><text x="49" y="101">4</text><text x="106" y="101" font-style="italic">4+d</text></g></svg>';return d;
  }
  const lastNumbers=new Map();
  const paperId=()=>[program,year,form].join('/');
  function selectedNumber(){return lastNumbers.get(paperId())||1;}
  function practiceLabel(n){return lang==='ko'?number(n)+' '+title('practice'):lang==='en'?title('practice')+' · '+number(n):number(n)+' · '+title('practice');}
  function openReview(n=selectedNumber(),notebook=false,practice=false){
    if(!notebook)lastNumbers.set(paperId(),n);updateSelection();
    const detail={program,year,form,lang,number:n};
    if(practice)detail.practice=true;else detail.notebook=notebook;
    window.dispatchEvent(new CustomEvent('study-board-open',{detail}));
  }
  function updateSelection(){
    const host=$('desk-board-box'),n=selectedNumber();
    host.querySelectorAll('[data-q]').forEach(b=>{if(Number(b.dataset.q)===n)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
    const practice=host.querySelector('[data-action="practice"]');
    if(!practice)return;
    const p={program,year,form}, key=paperId(), assets=window.GFIELDContestPracticeLoader;
    const label=()=>{
      const exercise=window.GFIELDStudyPaperIndex?.practice(p,selectedNumber());
      practice.disabled=!exercise;
      practice.textContent=exercise?(exercise.direct?practiceLabel(selectedNumber()):title('conceptPractice')):title('practicePending');
    };
    if(!assets||assets.ready(p)){label();return;}
    practice.disabled=true;
    practice.textContent=title('practiceLoading');
    assets.ensure(p).then(()=>{if(practice.isConnected&&key===paperId())label();});
  }
  function board(){
    const host=$('desk-board-box');host.replaceChildren();host.hidden=panel==='plan';host.parentElement.classList.toggle('desk-on-plan',host.hidden);if(host.hidden)return;
    const hd=el('div','desk-board-head'),h=el('h2','',identity());h.id='desk-board-title';host.setAttribute('aria-labelledby',h.id);
    hd.append(h,el('p','desk-review-label',title('review')));host.append(hd);
    const tools=el('div','desk-review-tools');const notes=btn('desk-mode',title('notebook'),()=>openReview(selectedNumber(),true));notes.dataset.action='notebook';tools.append(notes);const drill=btn('desk-mode desk-drill',practiceLabel(selectedNumber()),()=>openReview(selectedNumber(),false,true));drill.dataset.action='practice';tools.append(drill);
    const grid=el('div','desk-q-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label',title('numbers'));
    for(let n=1;n<=format().itemCount;n++){const b=btn('desk-q',String(n),()=>openReview(n));b.dataset.q=n;b.setAttribute('aria-label',number(n));grid.append(b);}host.append(grid,tools);
    updateNotebook();updateSelection();
    const list=year===2023&&program==='amc8'?[['amc2023q7',7]]:year!==2026?[]:program==='aime'&&form==='II'?[['aime1',1]]:program==='amc8'?[['amc6',6],['amc22',22]]:[];
    if(!list.length)return;
    const aside=el('section','desk-board-feature');aside.append(el('h3','',title('board')));
    list.forEach(([id,n])=>{
      const b=btn('desk-lesson','',()=>window.dispatchEvent(new CustomEvent('study-board-open',{detail:{id,lang,explain:id==='aime1'||year===2023&&program==='amc8'}})));b.dataset.boardId=id;
      if(id==='aime1')b.append(graphic());const group=el('span','desk-lesson-copy'),t=el('span');t.append(el('small','',number(n)),el('strong','',title(id)));group.append(t);
      const arrow=el('span','desk-chevron');arrow.setAttribute('aria-hidden','true');arrow.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.5 5.5 5.5-5.5 5.5"/></svg>';group.append(arrow);b.append(group);aside.append(b);
    });$('desk-content').append(aside);
  }
  function updateNotebook(){
    const noteButton=$('desk-board-box').querySelector('[data-action="notebook"]');
    if(!noteButton)return;
    const notes=window.GFIELDStudyNotebook?.entries({program,year,form}) || {},count=Object.keys(notes).length;
    noteButton.textContent=title('notebook')+(count?' ('+count+')':'');
    $('desk-board-box').querySelectorAll('[data-q]').forEach(b=>{
      const n=Number(b.dataset.q),saved=Object.hasOwn(notes,n);b.classList.toggle('desk-q-saved',saved);
      b.setAttribute('aria-label',number(n)+(saved?', '+title('notebook'):''));
    });
  }
  window.addEventListener('study-board-question',e=>{
    const d=e.detail||{},n=Number(d.number);if(d.program!==program||Number(d.year)!==year||(d.form||'')!==(form||'')||!Number.isInteger(n)||n<1||n>format().itemCount)return;
    lastNumbers.set(paperId(),n);updateSelection();updateNotebook();
  });
  window.addEventListener('study-board-closed',()=>{
    updateSelection();updateNotebook();const b=$('desk-board-box').querySelector('[data-q="'+selectedNumber()+'"]');if(b&&!$('desk-board-box').hidden)b.focus({preventScroll:true});
  });
  document.addEventListener('close',updateNotebook,true);window.addEventListener('storage',updateNotebook);window.addEventListener('pageshow',updateNotebook);
  function draw(){
    document.documentElement.lang=lang;document.title=title('head')+' | GFIELD';$('desk-product').textContent=title('product');$('desk-preview').textContent=title('preview');$('desk-heading').textContent=title('head');$('desk-language').value=lang;$('desk-language').setAttribute('aria-label',title('language'));document.querySelector('.desk-skip').textContent=title('skip');$('desk-brand').href=url('../index.html',{locale:lang});
    const n=$('desk-nav');n.replaceChildren();n.setAttribute('aria-label',title('nav'));for(const id of pages){const b=btn('',title(id),()=>go(id));b.dataset.view=id;if(panel===id)b.setAttribute('aria-current','page');n.append(b);}
    const c=el('section','desk-sheet');if(panel==='guide'||panel==='paper')exam(c);else if(panel==='results')records(c);else plan(c);$('desk-content').replaceChildren(c);board();
  }
  $('desk-language').addEventListener('change',e=>{lang=e.target.value;window.dispatchEvent(new Event('study-desk-paper-changed'));syncURL();draw();});
  window.addEventListener('pageshow',()=>{if(panel==='results')draw();});
  draw();
})();
