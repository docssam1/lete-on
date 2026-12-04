/* Student-facing prototype. Review marks belong only to this preview and never change scores. */
(() => {
  'use strict';
  const scenes = window.GFIELDStudyScenes;
  if (!scenes) return;
  const sceneIds = Object.keys(scenes);
  const langs = ['ko','en','zh-Hans'];
  const words = {
    board:['문항 풀이','Problem review','试题讲解'], list:['문항 목록','Questions','试题目录'], close:['닫기','Close','关闭'], paper:['시험지','Paper','试卷'],
    q:['번','Question','第'], hint:['힌트','Hint','提示'], idea:['핵심 설명','Key idea','解题思路'], walk:['그림 판서 풀이','Worked diagram','图解步骤'],
    scene:['판서','Diagram','板书'], problem:['문제','Problem','试题'], marks:['내 표시','My notes','我的标记'], goBack:['이전 단계','Back','上一步'], goOn:['다음 단계','Next step','下一步'],
    play:['이어서 보기','Play steps','连续播放'], pause:['일시 정지','Pause','暂停'], ask:['내 답','My answer','我的答案'], grade:['정답 확인','Check answer','核对答案'],
    right:['맞았어요.','Correct.','答对了。'], wrong:['다시 풀어 보세요.','Try again.','再试一次。'], empty:['답을 입력하세요.','Enter an answer.','请输入答案。'],
    note:['다시 볼래요','Review again','还想再看'], ok:['이해했어요','Understood','已理解'], step:['단계','Step','步骤'], similar:['유사문제','Similar problem','同类题'],
    return:['기출문제로','Back to the paper','返回真题'], key:['정답','Answer','答案'], work:['풀이 보기','Show working','查看解法'],
    yourTurn:['풀이 선택','Explore the problem','选择讲解'], show:['문제 보기','Show question','查看试题'], nextQ:['다음 문항','Next question','下一题'], prevQ:['이전 문항','Previous question','上一题'],
    sample:['같은 개념으로 풀기','Try the same idea','用同一思路练习'], solution:['풀이','Working','解法'], original:['기출문제','Contest problem','竞赛真题'], lang:['학습 언어','Study language','学习语言']
  };
  let id='amc6', lang='ko', view='', stage=0, mobileList=false, timer=null, opener=null;
  let draft='', verdict='', practiceDraft='', practiceVerdict='', practiceHint=false, practiceWork=false;
  Object.assign(words,{
    notebook:['내 오답노트','My mistake notebook','我的错题本'], add:['오답노트에 담기','Add to notebook','加入错题本'], added:['노트에 담았어요','In notebook','已加入错题本'],
    notesEmpty:['담은 문항이 없어요.','No questions saved yet.','还没有收藏的试题。'], notesHelp:['문항 번호를 고르고 ‘오답노트에 담기’를 누르세요.','Choose a question and select Add to notebook.','选择题号，然后点“加入错题本”。'],
    noteLabel:['어디에서 막혔나요?','Where did you get stuck?','哪一步遇到了困难？'], remove:['노트에서 빼기','Remove from notebook','移出错题本'],
    again:['기출 다시 풀기','Revisit question','重做真题'], practiceAction:['유사문제 풀기','Practise a similar problem','做同类题'], conceptPractice:['같은 개념 연습','Practise the same concept','同一概念练习'],
    solved:['연습 정답','Practice solved','练习已答对'], saved:['이 기기에 저장됐어요.','Saved on this device.','已保存在此设备。'], failed:['이 기기에 저장할 수 없어요.','Could not save on this device.','无法保存在此设备。'],
    originalEnglish:['기출문제 · 영어 원문','Original question in English','英文原题'], openQuestion:['원문 보기','Open original question','查看原题'], running:['시험을 제출하면 복습할 수 있어요.','Submit the test to start reviewing.','提交试卷后即可复习。'], resume:['시험으로 돌아가기','Return to test','返回考试'], noBoard:['판서 준비 중','Diagram not yet available','图解准备中'],
    previousNotebook:['오답노트로','Back to notebook','返回错题本'], deleteNote:['이 메모와 복습 표시를 지울까요?','Remove this note and its practice mark?','要移除这条笔记和练习标记吗？'],
    unpaired:['유사문제 준비 중','Similar problem in preparation','同类题准备中'], choice:['보기 선택','Choose an answer','选择答案'], pickPaper:['문항 고르기','Choose a question','选择题号'],
    result:['풀이 결과','Mathematical result','推导结果'], showResult:['풀이 결과 보기','Show result','查看推导结果'], hideResult:['풀이 결과 접기','Hide result','收起推导结果'],
    voided:['무효 문항 · 응답에 관계없이 {points}점','Voided question · {points} points regardless of the response','本题取消 · 无论是否作答均计 {points} 分'],
    reveal:['정답 보기','Show answer','查看答案'], hideAnswer:['정답 접기','Hide answer','收起答案']
  });
  let workedOpen=false,workedStep=1,showOriginal=false,current=null,no=1,inNotebook=false,info=null,session=0,fromNotebook=false,saveError=false;
  let answerOpen=false,drawNew=false;
  const index=window.GFIELDStudyPaperIndex, notes=window.GFIELDStudyNotebook;
  const t=k=>words[k][langs.indexOf(lang)], s=()=>scenes[id]||{...current,number:no,result:info?.result||'',answer:info?.answer||''}, l=a=>a[langs.indexOf(lang)];
  const qno=n=>lang==='ko'?n+'번':lang==='en'?'Question '+n:'第'+n+'题';
  const paper=m=>({amc8:'AMC 8',amc10:'AMC 10',amc12:'AMC 12',aime:'AIME'}[m.program])+(m.form?' '+(m.year===2021&&/^amc1/.test(m.program)?(lang==='ko'?(['A','B'].includes(m.form)?'봄':'가을'):lang==='en'?(['A','B'].includes(m.form)?'Spring':'Fall'):(['A','B'].includes(m.form)?'春季':'秋季'))+' '+(['A','C'].includes(m.form)?'A':'B'):m.form):'');
  const longPaper=()=>current.year+' '+paper(current);
  const el=(tag,cl,text)=>{const e=document.createElement(tag);if(cl)e.className=cl;if(text!==undefined)e.textContent=text;return e;};
  const obj=(node,attrs)=>{Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,v));return node;};
  const glyph=(paths)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg','svg');obj(node,{viewBox:'0 0 24 24',width:18,height:18,fill:'none',stroke:'currentColor','stroke-width':1.7,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'});
    paths.forEach(d=>{const p=document.createElementNS(node.namespaceURI,'path');p.setAttribute('d',d);node.append(p);});return node;
  };
  const icons={close:['M6 6l12 12M18 6 6 18'],list:['M4 6h2m3 0h11M4 12h2m3 0h11M4 18h2m3 0h11'],prev:['m14 6-6 6 6 6'],next:['m10 6 6 6-6 6'],walk:['M4 20h16M7 14 16 5l3 3-9 9-4 1z'],ok:['m4 12 5 5L20 6'],note:['M7 4h10v16l-5-3-5 3z'],play:['m8 5 11 7-11 7z'],pause:['M8 5v14m8-14v14'],hint:['M9 17h6m-5 3h4M9 14c0-2-3-3-3-6a6 6 0 0112 0c0 3-3 4-3 6'],idea:['M3 5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v13']};
  const button=(key,label,cl,icon)=>{const b=el('button',cl);b.type='button';b.dataset.sb=key;if(icon)b.append(glyph(icons[icon]));if(label)b.append(el('span','',label));return b;};
  function math(parent,txt){if(!window.GFIELDMathText)return parent.append(txt);
    window.GFIELDMathText.append(parent,txt,{preserveLanguage:true});
    if(lang!=='ko') for(const f of parent.querySelectorAll('.math-fraction')){const [a,b]=Array.from(f.children,x=>x.textContent);f.setAttribute('aria-label',lang==='en'?a+' over '+b:b+'分之'+a);}
  }
  const dlg=el('dialog','gf-study-board');dlg.id='study-board-window';dlg.setAttribute('aria-labelledby','sb-window-title');document.body.append(dlg);
  const head=el('header','sb-head'), layout=el('div','sb-layout'), nav=el('nav','sb-nav'), screen=el('section','sb-sheet'), foot=el('footer','sb-foot');
  screen.tabIndex=-1;layout.append(nav,screen);dlg.append(head,layout,foot);
  function practice(){return index.practice(current,no);}
  // Where the solution would resume after practice (also used to keep deep links consistent).
  function solutionContext(){return id?stage>0:workedOpen;}
  // True while the problem panel's drawn figure carries the one practice button. Then the footer does not repeat it.
  let figureCta=false;
  // One button in its own row on top of the drawing (top right), outside `.sb-visual` which renderers replace.
  function addFigureTwin(fig){
    const exercise=practice();
    if(!exercise||view==='twin'||inNotebook||!fig.querySelector('.sb-visual svg'))return;
    const row=el('div','sb-figure-action');
    row.append(button('twin',t(exercise.direct?'similar':'conceptPractice'),'sb-figure-twin'));
    fig.prepend(row);figureCta=true;
  }
  function syncFoot(){
    if(!dlg.open||inNotebook||view==='twin'||running(current))return;
    if(!!foot.querySelector('[data-sb=twin]')!==!figureCta)drawFoot();
  }
  const player=window.GFIELDProcessPlayer;
  function motion(){
    // Live lookup: a later annual bundle may replace (or clone) the year's map after this script ran.
    if(current?.program==='amc8'&&!current.form)return window['GFIELDProcess'+Number(current.year)]?.[no];
    if(current?.year===2026&&current.form==='B'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10B2026?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12B2026?.[no];
    }
    if(current?.year===2026&&current.form==='A'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10A2026?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12A2026?.[no];
    }
    if(current?.year===2025&&current.form==='B'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10B2025?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12B2025?.[no];
    }
    if(current?.year===2025&&current.form==='A'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10A2025?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12A2025?.[no];
    }
    if(current?.year===2019&&current.form==='A'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10A2019?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12A2019?.[no];
    }
    if(current?.year===2019&&current.form==='B'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10B2019?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12B2019?.[no];
    }
    if(current?.year===2020&&current.form==='A'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10A2020?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12A2020?.[no];
    }
    if(current?.year===2020&&current.form==='B'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10B2020?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12B2020?.[no];
    }
    if(current?.year===2021&&current.form==='A'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10A2021?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12A2021?.[no];
    }
    if(current?.year===2021&&current.form==='B'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10B2021?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12B2021?.[no];
    }
    if(current?.year===2021&&current.form==='C'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10C2021?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12C2021?.[no];
    }
    if(current?.year===2021&&current.form==='D'){
      if(current.program==='amc10')return window.GFIELDProcessAMC10D2021?.[no];
      if(current.program==='amc12')return window.GFIELDProcessAMC12D2021?.[no];
    }
    if(current?.program==='amc10'&&current.form==='A'){
      if(current.year===2022)return window.GFIELDProcessAMC10A2022?.[no];
      if(current.year===2023)return window.GFIELDProcessAMC10A2023?.[no];
      if(current.year===2024)return window.GFIELDProcessAMC10A2024?.[no];
    }
    if(current?.program==='amc10'&&current.year===2022&&current.form==='B')return window.GFIELDProcessAMC10B2022?.[no];
    if(current?.program==='amc10'&&current.year===2023&&current.form==='B')return window.GFIELDProcessAMC10B2023?.[no];
    if(current?.program==='amc10'&&current.year===2024&&current.form==='B')return window.GFIELDProcessAMC10B2024?.[no];
    if(current?.program==='amc12'&&current.year===2022&&current.form==='A')return window.GFIELDProcessAMC12A2022?.[no];
    if(current?.program==='amc12'&&current.year===2022&&current.form==='B')return window.GFIELDProcessAMC12B2022?.[no];
    if(current?.program==='amc12'&&current.year===2023&&current.form==='A')return window.GFIELDProcessAMC12A2023?.[no];
    if(current?.program==='amc12'&&current.year===2023&&current.form==='B')return window.GFIELDProcessAMC12B2023?.[no];
    if(current?.program==='amc12'&&current.year===2024&&current.form==='A')return window.GFIELDProcessAMC12A2024?.[no];
    if(current?.program==='amc12'&&current.year===2024&&current.form==='B')return window.GFIELDProcessAMC12B2024?.[no];
  }
  function hasMotion(){return !!(motion()&&!inNotebook&&view!=='twin'&&!showOriginal&&(id?view==='walk':workedOpen));}
  function motionFigure(n,label){const figure=el('figure','sb-figure'), render=motion();
    const cue=current.program==='amc8'&&current.year===2023?window.GFIELDProcessCues2023?.[no]:undefined;
    player.mount(figure,{key:[current.program,current.year,current.form,no,n].join('/'),stage:n,lang:langs.indexOf(lang),
      render,drawNew,durationMs:render.durations?.[n-1],cue,label});
    drawNew=false;
    return figure;
  }
  function updateProblem(){
    if(!motion()||inNotebook||view==='twin'||running(current))return;
    if(!hasMotion())player.clear();const old=screen.querySelector('.sb-problem');if(old)old.replaceWith(problemPanel());
    dlg.dataset.motion=String(hasMotion());
    syncFoot();
  }
  function keepStepInView(){
    if(!hasMotion())return;
    const currentStep=screen.querySelector('.sb-diagram-steps [aria-current=step]');
    const diagram=screen.querySelector('.sb-motion .sb-visual');
    if(!currentStep||!diagram)return;
    const sheet=screen.getBoundingClientRect();
    const needed=currentStep.getBoundingClientRect().bottom-sheet.bottom+12;
    const available=diagram.getBoundingClientRect().top-sheet.top-12;
    if(needed>0&&available>0)screen.scrollTop+=Math.min(needed,available);
  }
  function stop(){clearTimeout(timer);timer=null;}
  function reset(){stop();player?.clear();workedOpen=false;workedStep=1;answerOpen=false;drawNew=false;showOriginal=false;stage=0;view='';draft=verdict=practiceDraft=practiceVerdict='';practiceHint=practiceWork=false;mobileList=false;saveError=false;screen.scrollTop=0;}
  function urlLink(_ignored,replace=false){
    const u=new URL(location.href);for(const [k,v] of Object.entries({board:'review',program:current.program,year:current.year,form:current.form,number:no,locale:lang,notebook:inNotebook?'1':'',practice:!inNotebook&&view==='twin'?'1':'',explain:!inNotebook&&(view==='twin'?solutionContext():(view==='walk'||workedOpen))?'1':''}))if(v==='')u.searchParams.delete(k);else u.searchParams.set(k,v);
    if(u.href!==location.href)history[replace?'replaceState':'pushState']({...history.state,sbOpen:replace?!!history.state?.sbOpen:true},'',u);
  }
  function running(p){
    try{const raw=JSON.parse(sessionStorage.getItem('gfield-original-exam-clock-v1:'+ [p.program,p.year,p.form].join(':')));return raw?.status==='running'&&Number.isFinite(raw.startedAt)&&Number.isFinite(raw.deadline)&&raw.deadline-raw.startedAt===window.GFIELDAMCOriginalPaperLibrary.formatFor(p.program,p.year,p.form).durationMinutes*60000;}catch{return false;}
  }
  function loadInfo(){const token=++session;info=null;if(id)return;
    index.item(current,no,lang).then(row=>{if(token!==session||!dlg.open)return;info=row;
      if(inNotebook||view==='twin')return;
      const area=screen.querySelector('.sb-local-steps');if(area){fillInfo(area);const svg=screen.querySelector('.sb-motion svg');if(svg&&info?.steps?.[workedStep-1])svg.setAttribute('aria-label',info.steps[workedStep-1]);}
      syncFoot();});
  }
  function openBoard(data,updateUrl,replace=false){
    const sel=scenes[data?.id]||data||{}, selected=index?.lookup(sel.program,Number(sel.year),sel.form||'');
    if(!selected)return;
    const n=Number(sel.number||1);if(!Number.isInteger(n)||n<1||n>selected.count)return;
    if(!dlg.open)opener=document.activeElement;
    current=selected;no=n;id=sceneIds.find(k=>scenes[k].program===current.program&&scenes[k].year===current.year&&scenes[k].form===current.form&&scenes[k].number===n)||'';
    lang=langs.includes(data.lang)?data.lang:'ko';inNotebook=data.notebook===true;fromNotebook=!!data.fromNotebook;reset();if(data.explain&&!inNotebook){if(id){view=data.practice&&practice()?'twin':'walk';stage=1;}else{workedOpen=true;if(data.practice&&practice())view='twin';}}else if(data.practice&&practice())view='twin';if(!running(current))loadInfo();
    window.dispatchEvent(new CustomEvent('study-board-question',{detail:{program:current.program,year:current.year,form:current.form,number:no,lang}}));
    if(updateUrl)urlLink(null,replace);
    draw();if(!dlg.open)dlg.showModal();document.documentElement.classList.add('sb-open');screen.focus({preventScroll:true});
  }
  function pick(n,options={}){openBoard({...current,number:n,lang,...options},true,true);}
  function notebookView(){stop();mobileList=false;inNotebook=true;urlLink(null,true);draw();screen.focus({preventScroll:true});screen.scrollTop=0;}
  function hide(){stop();player?.clear();session++;if(!dlg.open)return;dlg.close();document.documentElement.classList.remove('sb-open');if(opener?.isConnected)opener.focus({preventScroll:true});window.dispatchEvent(new Event('study-board-closed'));}
  function requestClose(){if(history.state?.sbOpen&&new URL(location.href).searchParams.has('board'))history.back();else{const u=new URL(location.href);for(const k of ['board','number','notebook','practice','explain'])u.searchParams.delete(k);history.replaceState(history.state,'',u);hide();}}
  function fromUrl(){const p=new URL(location.href).searchParams, key=p.get('board');if(key==='review'||sceneIds.includes(key))openBoard({id:key,program:p.get('program'),year:p.get('year'),form:p.get('form')||'',number:p.get('number')||1,lang:p.get('locale')||document.documentElement.lang,notebook:p.get('notebook')==='1',practice:p.get('practice')==='1',explain:p.get('explain')==='1'},false);else hide();}
  window.addEventListener('popstate',fromUrl);window.addEventListener('study-board-open',e=>openBoard(e.detail,true,dlg.open));
  dlg.addEventListener('cancel',e=>{e.preventDefault();requestClose();});
  function header(){head.replaceChildren();
    const left=el('div','sb-head-id');left.append(el('b','sb-wordmark','GFIELD'),el('span','sb-head-divider'));
    const title=el('h1','',t('board'));title.id='sb-window-title';left.append(title);
    const actions=el('div','sb-head-tools');
    const languages=el('div','sb-language');
    obj(languages,{role:'group','aria-label':t('lang')});
    for(const [i,locale] of langs.entries()){
      const option=button('language',['한국어','English','简体中文'][i],'sb-language-button');
      option.dataset.locale=locale;
      obj(option,{lang:locale,'aria-pressed':String(lang===locale)});
      if(locale==='zh-Hans')option.setAttribute('aria-label','简体中文（新加坡）');
      languages.append(option);
    }
    const close=button('close',t('close'),'sb-close','close');
    close.setAttribute('aria-label',t('close'));
    actions.append(languages,close);
    head.append(left,actions);
  }
  function navigation(){nav.replaceChildren();nav.setAttribute('aria-label',t('list'));
    nav.append(el('h2','sb-nav-title',longPaper()));
    const ng=el('div','sb-number-grid');ng.setAttribute('aria-label',t('list'));
    const entries=notes.entries(current);
    for(let n=1;n<=current.count;n++){const b=button('pick',String(n),'sb-number');b.dataset.number=n;if(!inNotebook&&n===no)b.setAttribute('aria-current','true');
      b.setAttribute('aria-label',qno(n)+(entries[n]?' · '+t('added'):''));if(entries[n])b.dataset.saved='true';ng.append(b);}
    const nb=button('notebook',t('notebook')+' ('+Object.keys(entries).length+')','sb-nav-notes','note');nb.setAttribute('aria-pressed',String(inNotebook));
    nav.append(ng,nb);
  }
  function answers(parent,isPractice=false){
    if(!isPractice&&window.GFIELDAMCOriginalAnswerKeyReference.answerFor(current.program,current.year,current.form,no)?.voided){
      const format=window.GFIELDAMCOriginalPaperLibrary.formatFor(current.program,current.year,current.form);
      parent.append(el('p','sb-muted',t('voided').replace('{points}',format.scoreAdjustment.pointsByQuestion[no])));
      return;
    }
    const form=el('form','sb-answer');form.dataset.for=isPractice?'practice':'original';
    const label=el('label','',t('ask'));label.htmlFor='sb-response';const row=el('div','sb-answer-row'), input=el('input','');input.id='sb-response';input.name='response';input.maxLength=24;input.autocomplete='off';input.spellcheck=false;
    if(isPractice){const value=String(practice().answer);input.inputMode=value.includes('/')?'text':value.includes('.')?'decimal':'numeric';}else if(current.program==='aime')input.inputMode='numeric';
    input.value=isPractice?practiceDraft:draft;const go=el('button','sb-submit',t('grade'));go.type='submit';row.append(input,go);form.append(label,row);
    if(!isPractice&&!id&&current.program!=='aime'){input.maxLength=1;input.placeholder='A–E';}
    const result=isPractice?practiceVerdict:verdict;const msg=el('p','sb-verdict',result?t(result):'');msg.dataset.status=result;msg.setAttribute('role','status');form.append(msg);parent.append(form);
  }
  function problemPanel(){
    figureCta=false;
    const x=s(),pane=el('article','sb-problem'),leftHead=el('div','sb-question-info');
    leftHead.append(el('span','sb-paper-name',x.year+' '+paper(x)),el('span','sb-printed-no',qno(x.number)));
    pane.append(leftHead);
    const animating=hasMotion();
    if(!id&&animating){
      pane.append(el('h2','sb-question-title',t('original')));
      const prompt=motion().prompt;
      if(prompt){
        const statement=el('div','sb-animated-statement');
        const paragraph=el('p','sb-prompt');
        math(paragraph,l(prompt));
        statement.append(paragraph);
        pane.append(statement);
      }
      const fig=motionFigure(workedStep,info?.steps?.[workedStep-1]||qno(no));addFigureTwin(fig);
      pane.append(fig,button('animationOriginal',t('show'),'sb-original-source'));return pane;
    }
    if(!id||showOriginal){
      const original=el('div','sb-original-host');pane.append(el('h2','sb-question-title',t('originalEnglish')),original);
      window.GFIELDStudyOriginalQuestion?.mount(original,current,no,lang);
      if(!window.GFIELDStudyOriginalQuestion){const a=el('a','sb-original-source',t('openQuestion'));a.href=window.GFIELDAMCOriginalPaperLibrary.problemRoute(current.program,current.year,current.form,no);a.target='_blank';a.rel='noopener noreferrer';original.append(a);}
      if(!id&&motion())pane.insertBefore(button('openAnimation',t('walk'),'sb-primary sb-start-motion','walk'),original);
      if(id)pane.append(button('sourceSwap',t('show'),'sb-return','prev'));return pane;
    }
    pane.append(el('h2','sb-question-title',l(x.title)));
    if(hasMotion()){
      const fig=motionFigure(stage,l(x.steps[stage-1].line));addFigureTwin(fig);
      pane.append(fig,button('sourceSwap',t('show'),'sb-original-source'));return pane;
    }
    const figure=el('figure','sb-figure');const visual=el('div','sb-visual');
    // Scene renderers are local, authored functions. No student input or remote markup enters this SVG.
    visual.innerHTML=x.draw(view==='walk'?stage:0,langs.indexOf(lang));figure.append(visual);addFigureTwin(figure);
    const caption=el('figcaption','sb-caption');caption.append(el('span','',view==='walk'?qstep(stage,x.steps.length):t('problem')),el('span','sb-watermark','GFIELD'));figure.append(caption);pane.append(figure);
    pane.append(button('sourceSwap',t('openQuestion'),'sb-original-source'));
    return pane;
  }
  function qstep(current,total){return lang==='ko'?total+'단계 중 '+current+'단계':lang==='en'?'Step '+current+' of '+total:'第'+current+'步，共'+total+'步';}
  function modeControls(parent){const group=el('div','sb-modes');group.setAttribute('role','group');group.setAttribute('aria-label',t('yourTurn'));
    for(const k of ['hint','idea','walk']){const b=button(k,t(k),'sb-mode',k);b.setAttribute('aria-pressed',String(view===k));group.append(b);}parent.append(group);}
  function shownSteps(lines,current){
    const list=el('ol','sb-diagram-steps');
    for(const line of lines.slice(0,current)){
      const item=el('li');math(item,line);list.append(item);
    }
    list.lastElementChild.setAttribute('aria-current','step');
    return list;
  }
  function stepButtons(current,total,back,next){
    const controls=el('div','sb-step-buttons');
    const prev=button(back,t('goBack'),'','prev');
    prev.disabled=current===1;
    controls.append(prev);
    if(current<total){
      const forward=button(next,t('goOn'),'sb-primary');
      forward.append(glyph(icons.next));
      controls.append(forward);
    }else{
      const label=info?.answer===null?(answerOpen?'hideResult':'showResult'):(answerOpen?'hideAnswer':'reveal');
      const reveal=button('answer',t(label),'sb-primary');
      reveal.setAttribute('aria-expanded',String(answerOpen));
      controls.append(reveal);
    }
    if(current<total||timer){
      const auto=button('auto',t(timer?'pause':'play'),'sb-play',timer?'pause':'play');
      auto.setAttribute('aria-pressed',String(!!timer));
      controls.append(auto);
    }
    return controls;
  }
  function showAnswer(panel,{answer,result,check}){
    const line=el('p','sb-key');
    math(line,answer===null?t('result')+' '+result:t('key')+' '+answer+(answer===result?'':' · '+result));
    panel.append(line);
    if(check){const reason=el('p','sb-check');math(reason,check);panel.append(reason);}
  }
  function fillInfo(area){area.replaceChildren();if(info?.steps?.length){
    const d=el('details','sb-work-details');d.open=workedOpen;
    const summary=el('summary','',motion()?t('walk'):t('work'));d.append(summary);
    const count=info.steps.length;workedStep=Math.max(1,Math.min(count,workedStep));
    d.append(el('small','sb-phase',qstep(workedStep,count)),el('h3','',info.title));
    d.append(shownSteps(info.steps,workedStep));
    if(workedStep===count&&answerOpen)showAnswer(d,info);
    d.querySelector('.sb-phase').after(stepButtons(workedStep,count,'workedBack','workedNext'));
    d.addEventListener('toggle',()=>{if(dlg.open&&d.isConnected&&d.open!==workedOpen){stop();workedOpen=d.open;showOriginal=false;urlLink(null,true);if(motion()){updateProblem();if(workedOpen)screen.scrollTop=0;}syncFoot();}});area.append(d);
  }else if(info)area.append(el('small','sb-muted',t('noBoard')));}
  function explainer(){
    const pane=el('aside','sb-explain');pane.setAttribute('aria-label',t('solution'));answers(pane);
    if(!id){const area=el('div','sb-local-steps');fillInfo(area);pane.append(area);return pane;}
    modeControls(pane);
    const box=el('div','sb-reading');box.setAttribute('aria-live',timer?'off':'polite');
    if(view==='walk'){
      const x=s(),one=x.steps[stage-1];const progress=el('div','sb-progress');
      for(let i=0;i<x.steps.length;i++){const bar=el('i');bar.classList.toggle('filled',i<stage);progress.append(bar);}progress.setAttribute('aria-hidden','true');
      box.append(progress,el('small','sb-phase',qstep(stage,x.steps.length)),el('h3','',l(one.title)));
      box.append(shownSteps(x.steps.map(step=>l(step.line)),stage));
      if(stage===x.steps.length&&answerOpen)showAnswer(box,x);
      box.querySelector('.sb-phase').after(stepButtons(stage,x.steps.length,'backStep','nextStep'));
    }else if(view==='hint'||view==='idea'){box.append(el('h3','',t(view)));const p=el('p');math(p,l(s()[view]));box.append(p);}
    pane.append(box);
    return pane;
  }
  function twinPanel(){
    const x=s(),sample=practice(),v=sample.version[lang],pane=el('article','sb-practice');pane.append(button('original',t('return'),'sb-return','prev'));
    pane.append(el('span','sb-practice-meta',x.year+' '+paper(x)+' · '+qno(x.number)),el('h2','',t(sample.direct?'similar':'conceptPractice')));
    const prompt=el('p','sb-twin-prompt');math(prompt,v.prompt);pane.append(prompt);
    if(sample.draw){const fig=el('figure','sb-twin-figure');fig.innerHTML=sample.draw(lang,practiceWork);pane.append(fig);}
    answers(pane,true);
    const controls=el('div','sb-modes');const h=button('practiceHint',t('hint'),'sb-mode','hint');h.setAttribute('aria-expanded',String(practiceHint));controls.append(h);
    if(practiceVerdict==='wrong'||practiceVerdict==='right'||practiceWork){const w=button('practiceWork',t('work'),'sb-mode','walk');w.setAttribute('aria-expanded',String(practiceWork));controls.append(w);}pane.append(controls);
    for(const [yes,txt] of [[practiceHint,v.hint],[practiceWork,v.working]])if(yes){const p=el('p','sb-twin-note');math(p,txt);pane.append(p);}return pane;
  }
  function notePanel(){
    const pane=el('article','sb-practice sb-note-page');pane.append(el('span','sb-practice-meta',longPaper()),el('h2','',t('notebook')));
    const entries=Object.entries(notes.entries(current)).sort((a,b)=>Number(a[0])-Number(b[0]));
    if(!entries.length){pane.append(el('h3','',t('notesEmpty')),el('p','sb-note-help',t('notesHelp')),button('again',t('pickPaper'),'sb-primary'));return pane;}
    for(const [num,entry] of entries){const row=el('section','sb-note-row');row.dataset.noteNumber=num;
      const title=el('div','sb-note-row-title');title.append(el('h3','',qno(Number(num))));if(entry.practice)title.append(el('span','sb-solved','✓ '+t('solved')));
      const remove=button('remove',t('remove'),'sb-remove');remove.dataset.number=num;title.append(remove);
      const label=el('label','',t('noteLabel'));const memo=el('textarea');memo.maxLength=4000;memo.rows=2;memo.value=entry.note;memo.dataset.memo=num;memo.id='sb-note-'+num;label.htmlFor=memo.id;
      const msg=el('small','sb-save-msg');msg.setAttribute('role','status');
      const act=el('div','sb-note-actions'),again=button('again',t('again'),'');again.dataset.number=num;act.append(again);
      const exercise=index.practice(current,Number(num));if(exercise){const tw=button('twinNote',t(exercise.direct?'practiceAction':'conceptPractice'),'sb-primary');tw.dataset.number=num;act.append(tw);}
      row.append(title,label,memo,msg,act);pane.append(row);
    }return pane;
  }
  function draw(){figureCta=false;const locked=running(current);if(!hasMotion()||locked)player?.clear();dlg.dataset.motion=String(!locked&&hasMotion());if(locked){stop();dlg.lang=lang;dlg.dataset.view='locked';dlg.dataset.mobileList='false';header();nav.replaceChildren();screen.replaceChildren();foot.replaceChildren();const block=el('article','sb-practice');block.append(el('h2','',longPaper()),el('p','',t('running')));const a=el('a','sb-original-source',t('resume'));a.href=index.paperHref(current,lang,no).split('#')[0];block.append(a);screen.append(block);return;}dlg.lang=lang;dlg.dataset.view=inNotebook?'notes':view;dlg.dataset.mobileList=String(mobileList);header();navigation();screen.replaceChildren();
    const mob=button('mobileList',t('list'),'sb-list-toggle','list');const mini=el('div','sb-mobile-nav');mini.append(mob);if(view==='walk'&&!inNotebook)mini.append(button('showProblem',t('show'),'sb-list-toggle','idea'));screen.append(mini);
    if(inNotebook)screen.append(notePanel());else if(view==='twin')screen.append(twinPanel());else{const grid=el('div','sb-columns');grid.append(problemPanel(),explainer());screen.append(grid);}
    drawFoot();
  }
  function drawFoot(){
    foot.replaceChildren();if(inNotebook){const back=button('again',t('show'),'sb-return','prev');foot.append(back);return;}
    const prev=button('prevQ',t('prevQ'),'sb-prevQ','prev');prev.disabled=no<=1;const next=button('nextQ',t('nextQ'),'sb-nextQ');next.append(glyph(icons.next));next.disabled=no>=current.count;
    const flags=el('div','sb-flags');flags.setAttribute('role','group');flags.setAttribute('aria-label',t('marks'));
    const included=notes.get(current,no);
    const store=button(included?'notebook':'add',t(included?'added':'add'),'',included?'ok':'note');if(included)store.dataset.saved='true';
    flags.append(store);if(view!=='twin'&&!figureCta){const exercise=practice();const dr=button('twin',t(exercise?(exercise.direct?'practiceAction':'conceptPractice'):'unpaired'),exercise?'sb-primary':'');dr.disabled=!exercise;flags.append(dr);}
    else if(view==='twin'&&fromNotebook)flags.append(button('notebook',t('previousNotebook'),''));
    if(saveError)flags.append(el('span','',t('failed')));
    foot.append(prev,flags,next);
  }
  function refresh(focusKey){draw();if(focusKey){const b=dlg.querySelector('[data-sb="'+focusKey+'"]:not(:disabled)');(b||screen).focus({preventScroll:true});}}
  function solutionLines(){
    return id&&view==='walk'?s().steps.map(step=>l(step.line)):!id&&workedOpen?info?.steps:null;
  }
  function stepPosition(){return id?stage:workedStep;}
  function redrawSolution(focusKey){
    if(id){refresh(focusKey);keepStepInView();return;}
    const area=screen.querySelector('.sb-local-steps');
    if(!area)return;
    fillInfo(area);
    updateProblem();
    if(focusKey){
      const controls=area.querySelector('.sb-step-buttons');
      (controls?.querySelector('[data-sb="'+focusKey+'"]:not(:disabled)')||controls?.querySelector('button:not(:disabled)')||screen).focus({preventScroll:true});
    }
    keepStepInView();
  }
  function moveStep(offset,count){
    const next=Math.max(1,Math.min(count,stepPosition()+offset));
    drawNew=next>stepPosition()&&!!motion();
    answerOpen=false;
    if(id)stage=next;else workedStep=next;
  }
  function advance(){
    const hadAutoFocus=document.activeElement?.dataset.sb==='auto';
    timer=null;
    const lines=solutionLines();
    if(!dlg.open||inNotebook||document.hidden||running(current)||!lines?.length||stepPosition()>=lines.length)return;
    moveStep(1,lines.length);
    if(stepPosition()<lines.length){
      const readingMs=Math.max(1800,Math.min(14000,Array.from(lines[stepPosition()-1]).length*(lang==='en'?45:70)));
      timer=setTimeout(advance,readingMs+(motion()?850:0));
    }
    redrawSolution(hadAutoFocus?(timer?'auto':'answer'):'');
  }
  dlg.addEventListener('input',e=>{if(e.target.hasAttribute('data-memo')){const ok=notes.write(current,Number(e.target.dataset.memo),e.target.value);e.target.parentElement.querySelector('.sb-save-msg').textContent=t(ok?'saved':'failed');return;}if(e.target.name==='response'){if(view==='twin')practiceDraft=e.target.value;else draft=e.target.value;}});
  dlg.addEventListener('submit',e=>{if(!e.target.matches('.sb-answer'))return;e.preventDefault();const v=e.target.elements.response.value.normalize('NFKC').trim();
    const twin=view==='twin',result=twin?practice().answer:s().result;
    const numeric=window.GFIELDPaperReviewStudy.accepts(v,result);
    const key=window.GFIELDAMCOriginalAnswerKeyReference.answerFor(current.program,current.year,current.form,no);
    const correct=twin?numeric:current.program==='aime'?/^\d{1,3}$/.test(v)&&window.GFIELDAMCOriginalAnswerKeyReference.accepts(key,v):window.GFIELDAMCOriginalAnswerKeyReference.accepts(key,v.toUpperCase())||!!id&&numeric;
    if(twin&&correct&&notes.get(current,no))saveError=!notes.markPractice(current,no,true);
    const value=!v?'empty':correct?'right':'wrong';if(twin){practiceDraft=v;practiceVerdict=value;}else{draft=v;verdict=value;}
    const msg=e.target.querySelector('.sb-verdict');msg.dataset.status=value;msg.textContent=t(value);
    if(twin){draw();screen.querySelector('input')?.focus({preventScroll:true});}
  });
  dlg.addEventListener('click',e=>{const b=e.target.closest('[data-sb]');if(!b||b.disabled)return;const k=b.dataset.sb;
    if(k==='language'){
      const locale=b.dataset.locale;
      if(locale===lang || !langs.includes(locale))return;
      stop();
      workedOpen=screen.querySelector('.sb-work-details')?.open ?? workedOpen;
      lang=locale;
      if(!running(current))loadInfo();
      urlLink(null,true);
      draw();
      head.querySelector('.sb-language-button[aria-pressed="true"]').focus({preventScroll:true});
      return;
    }
    if(current&&running(current)&&k!=='close'){draw();return;}
    if(k==='close'){requestClose();return;}
    if(k==='pick'||k==='nextQ'||k==='prevQ'){pick(k==='pick'?Number(b.dataset.number):no+(k==='nextQ'?1:-1));return;}
    if(k==='notebook'){notebookView();return;}
    if(k==='openAnimation'||k==='animationOriginal'){
      stop();
      workedOpen=k==='openAnimation';showOriginal=false;urlLink(null,true);draw();screen.scrollTop=0;
      const target=screen.querySelector(workedOpen?'[data-sb=workedNext]':'.sb-start-motion');
      (target||screen).focus({preventScroll:true});keepStepInView();return;
    }
    if(['workedBack','workedNext','nextStep','backStep','auto','answer'].includes(k)){
      const lines=solutionLines();
      if(!lines?.length)return;
      if(k==='auto'){
        if(timer){stop();player?.pause();}else timer=setTimeout(advance,350);
        redrawSolution('auto');return;
      }
      stop();
      if(k==='answer'){answerOpen=!answerOpen;redrawSolution('answer');return;}
      const forward=k==='workedNext'||k==='nextStep';
      moveStep(forward?1:-1,lines.length);
      const focus=forward&&stepPosition()===lines.length?'answer':!forward&&stepPosition()===1?(id?'nextStep':'workedNext'):k;
      redrawSolution(focus);return;
    }
    if(k==='sourceSwap'){stop();showOriginal=!showOriginal;view='';urlLink(null,true);refresh('sourceSwap');return;}
    if(k==='add'){saveError=!notes.add(current,no);if(!saveError&&practiceVerdict==='right')saveError=!notes.markPractice(current,no,true);draw();(foot.querySelector('[data-sb=add],[data-sb=notebook]')||screen).focus({preventScroll:true});return;}
    if(k==='remove'){const n=Number(b.dataset.number);if(notes.get(current,n)?.note&&!window.confirm(t('deleteNote')))return;if(!notes.remove(current,n)){b.after(el('small','',t('failed')));return;}notebookView();return;}
    if(k==='again'||k==='twinNote'){pick(Number(b.dataset.number||no),{practice:k==='twinNote',fromNotebook:true});return;}
    if(k==='mobileList'){stop();mobileList=true;draw();(nav.querySelector('[aria-current]')||nav.querySelector('[data-sb=notebook]'))?.focus();return;}
    stop();if(['hint','idea','walk'].includes(k)){if(k==='walk')showOriginal=false;view=k;if(k==='walk'&&!stage)stage=1;}
    else if(k==='showProblem')view='';else if(k==='twin'&&practice())view='twin';else if(k==='original')view=stage?'walk':'';else if(k==='practiceHint')practiceHint=!practiceHint;else if(k==='practiceWork')practiceWork=!practiceWork;
    if(['walk','twin','original','hint','idea','showProblem'].includes(k))urlLink(null,true);
    refresh(k==='twin'?'original':k==='original'?'twin':k);
    if((k==='walk'||k==='showProblem')&&matchMedia('(max-width: 760px)').matches)screen.scrollTop=0;
    // Practice opens with its return control in view; returning shows the figure's practice button again, same problem and step.
    if(k==='twin'||k==='original'){if(k==='twin')screen.scrollTop=0;const f=document.activeElement;if(f&&f!==document.body&&dlg.contains(f))f.scrollIntoView({block:'nearest',inline:'nearest'});}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer){stop();if(dlg.open)draw();}});
  fromUrl();
})();
