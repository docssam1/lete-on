(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const dlg = $('paper-tutor'), trigger = $('paper-tutor-open'), nav = $('tutor-list'), board = $('tutor-board');
  if (!dlg || !trigger) return;
  const strings = {
    ko:['질문 도우미','닫기','문항','전체','오답·미응답','기출문제 보기','어디서 시작할까요?','다음 단계','다시 확인할 점','유사문제','질문을 입력하세요','질문하기','이 문항의 힌트, 풀이 단계, 유사문제에 답할 수 있어요. 아래에서 하나를 골라 보세요.','내 답','정답 확인','답을 입력하세요.','맞았어요.','다시 풀어 보세요.','다시 풀기','힌트','풀이 보기','연습 완료','오답','미응답','풀이 단계','정답','다음 문항','내가 고른 이유','이 문제에서 궁금한 점','처음부터 보기','기출 복습','지필드 연습문제','연습 기록은 기출 점수에 포함되지 않아요.','이유 선택 안 함','개념','풀이 방법','계산','조건 읽기','시간 부족','건너뜀','시작 못 함','취소','문항 목록'],
    en:['Question helper','Close','Question','All','Incorrect or blank','Open original problem','How do I start?','Next step','What should I check?','Similar problem','Enter your question','Ask','I can help with a hint, a worked step or a similar problem for this question. Choose one below.','My answer','Check answer','Enter an answer.','Correct.','Try again.','Try again','Hint','Show solution','Practice complete','Incorrect','Unanswered','Worked step','Answer','Next question','Reason I selected','Ask about this problem','Start over','Past-paper review','GFIELD practice','Practice is recorded separately from your contest score.','No reason selected','Concept','Approach','Calculation','Reading the conditions','Time','Skipped','Could not start','Cancel','Question list'],
    'zh-Hans':['解题小帮手','关闭','题目','全部','错题与未答题','查看原题','从哪里开始？','下一步','该检查什么？','同类题','输入你的问题','提问','可以就本题查看提示、分步解答或同类题。请从下方选择。','我的答案','核对答案','请输入答案。','答对了。','再试一次。','再做一次','提示','查看解答','练习已完成','答错','未作答','解题步骤','答案','下一题','我选的原因','关于这道题，我想问','从头开始','历届试题复习','GFIELD 练习题','练习记录与竞赛成绩分开保存。','未选原因','概念','解法','计算','阅读条件','时间不足','跳过','不知如何开始','取消','题目列表']
  };
  const calculatedResult={ko:'풀이 결과',en:'Mathematical result','zh-Hans':'推导结果'};
  const guides={
    ko:{concept:'힌트에서 필요한 개념을 먼저 짚고 유사문제에서 다시 써 보세요.',approach:'첫 단계만 보고, 다음 식이나 그림을 직접 만들어 보세요.',calculation:'기출 풀이의 계산을 한 줄씩 다시 해 보세요.',reading:'주어진 조건과 구하려는 것을 한 줄씩 적고 풀이와 대조하세요.',time:'시간을 재지 않고 유사문제를 먼저 풀어 보세요.',skipped:'넘긴 문항의 첫 단계만 확인한 뒤 이어서 풀어 보세요.','could-not-start':'‘어디서 시작할까요?’를 눌러 첫 단서를 찾아보세요.'},
    en:{concept:'Identify the idea in the hint, then use it in the similar problem.',approach:'Read the first step, then write the next equation or draw the diagram yourself.',calculation:'Recalculate each line of the original solution.',reading:'Write down the given conditions and the target, then compare with the solution.',time:'Try the similar problem without a timer.',skipped:'Read the first step of the skipped problem, then continue on your own.','could-not-start':'Choose “How do I start?” for a first clue.'},
    'zh-Hans':{concept:'先从提示中找出用到的概念，再用它解同类题。',approach:'先看第一步，再自己写下一式或画图。',calculation:'把原题解答的计算逐行重算一遍。',reading:'分别写下已知条件和所求，再与解答对照。',time:'先不计时，独立完成同类题。',skipped:'先看跳过题目的第一步，再自己接着做。','could-not-start':'点“从哪里开始？”寻找第一条线索。'}
  };
  const conceptCopy = {
    ko: {
      tag: '연결 개념 연습', reference: '기출문제·해설 보기', practice: '개념 연습',
      fallback: '힌트나 검산 방법을 물어보세요. 전체 풀이는 ‘기출문제·해설 보기’에서 볼 수 있어요.',
      domains: { algebra: '식과 대수 관계', number: '수와 정수의 성질', geometry: '기하 도형과 측정', counting: '경우의 수와 확률', data: '자료와 통계', functions: '함수와 그래프' },
      hints: { algebra: '구하는 수를 문자로 놓고 주어진 조건을 등식이나 부등식으로 각각 쓰세요.', number: '정수의 범위를 확인하고 약수, 배수 또는 나머지 조건을 따로 적으세요.', geometry: '그림에 주어진 길이와 각을 표시하세요. 찾으려는 길이나 넓이와 직접 연결되는 도형을 골라 보세요.', counting: '가능한 경우를 겹치지 않게 나누고, 빠진 경우가 없는지 작은 예로 확인하세요.', data: '어떤 집단의 값을 비교하는지 확인하고 표에 이름과 단위를 써 보세요.', functions: '입력값과 출력값을 몇 개 적고, 식이나 그래프에서 같은 관계가 보이는지 확인하세요.' },
      check: '구한 값을 문제의 조건에 넣어 보고 가능한 경우를 빠뜨리지 않았는지 확인하세요.'
    },
    en: {
      tag: 'Practice by concept', reference: 'Open original problem and solution', practice: 'Concept practice',
      fallback: 'Ask for a hint or how to check your work. Use “Open original problem and solution” for the full explanation.',
      domains: { algebra: 'Algebra', number: 'Number properties', geometry: 'Geometry and measurement', counting: 'Counting and probability', data: 'Data and statistics', functions: 'Functions and graphs' },
      hints: { algebra: 'Name the unknown and turn each condition into an equation or inequality.', number: 'Identify the integers in range and list the restrictions on factors, multiples or remainders.', geometry: 'Mark known lengths and angles. Find the part of the diagram that contains the quantity you need.', counting: 'Split the possibilities into non-overlapping cases and try a small example to check for omissions.', data: 'Identify the groups you are comparing and label each value and unit in a table.', functions: 'List a few inputs and outputs. Look for the same relationship in the expression or graph.' },
      check: 'Substitute your result into the original conditions and check that you covered all possible cases.'
    },
    'zh-Hans': {
      tag: '按概念练习', reference: '查看原题与解答', practice: '概念练习',
      fallback: '可以询问提示或验算方法。完整解答请点“查看原题与解答”。',
      domains: { algebra: '代数', number: '数的性质', geometry: '几何与测量', counting: '计数与概率', data: '数据与统计', functions: '函数与图像' },
      hints: { algebra: '用字母表示未知量，把每个条件写成等式或不等式。', number: '先确定整数范围，再列出因数、倍数或余数的限制。', geometry: '在图上标出已知的长度和角，找出与所求量直接相关的部分。', counting: '按互不重叠的情况分类，用较小的例子检查有没有遗漏。', data: '确定要比较的是哪几组，并在表中标出名称与单位。', functions: '列出几组输入值和输出值，再到式子或图像中找同样的关系。' },
      check: '把结果代入原题的条件，并检查有没有遗漏其他可能。'
    }
  };
  const conceptHints = {
    'ratio-and-proportion': ['두 양을 같은 기준으로 바꾸세요. 한 단위에 해당하는 양을 구하면 나머지도 비례식으로 비교할 수 있어요.', 'Express both quantities with the same reference unit. Find the amount per unit before scaling.', '把两个量化到同一基准单位，先求每单位的量再按比例放大。'],
    'area-ratio': ['닮은 도형은 대응하는 길이의 비를 제곱하면 넓이의 비가 됩니다.', 'For similar figures, square the ratio of corresponding lengths to compare areas.', '相似图形的面积比等于对应长度比的平方。'],
    percentage: ['각 백분율이 어느 양을 기준으로 하는지 써 보세요. 두 번째 변화에서는 기준이 달라질 수 있어요.', 'Write the base amount for each percentage. A second change may use a different base.', '分别写出每个百分比的基准量。第二次变化可能用的是新的基准量。'],
    'distance-rate-and-time': ['움직인 구간별로 거리와 시간을 따로 정리하고, 시간 단위를 맞춘 뒤 거리 = 속력 × 시간을 쓰세요.', 'List the distance and time for each moving segment. Use consistent units before applying distance = speed × time.', '分别列出各段路程和时间，统一时间单位后使用路程＝速度×时间。'],
    'modular-arithmetic': ['나누는 수가 같다면 각 수를 나머지로 바꾼 뒤 더하거나 곱해도 최종 나머지는 같아요.', 'With a fixed divisor, reduce each number to its remainder before adding or multiplying.', '除数固定时，加法或乘法前可以先把每个数换成它的余数。'],
    'prime-factorization': ['수나 식의 각 인수를 소인수로 나누고, 필요한 소수의 지수를 비교하세요.', 'Factor each term into primes, then compare the exponents of the primes that matter.', '将各因数分解为质因数，再比较有关质数的指数。'],
    'conditional-probability': ['조건이 성립하는 경우만 남긴 뒤, 그중 구하는 사건이 일어나는 비율을 보세요.', 'Restrict the sample space to outcomes satisfying the given condition, then find the fraction in the target event.', '只保留符合已知条件的结果，再求其中满足所求事件的比例。'],
    'lattice-paths': ['각 이동을 위와 오른쪽 같은 기호로 적고, 어느 위치에 한 방향을 놓을지 세어 보세요.', 'Encode the steps by direction and count the positions for one direction.', '把每步写成相应的方向符号，再数某一方向可以放在哪些位置。'],
    'recursive-probability': ['첫 이동 뒤 가능한 상태를 나누고, 각 상태에서 남은 과정의 확률을 따로 적으세요.', 'Split by the state after the first move and write the remaining probability for each state.', '按第一步后的状态分类，再分别写出每种状态下余下过程的概率。'],
    'complementary-counting': ['전체 경우가 더 간단하면 전체에서 조건에 어긋나는 경우를 빼세요.', 'If the total is easier to count, subtract the cases that fail the condition.', '如果总数更容易数，就从总数中减去不符合条件的情形。'],
    'tangent-line': ['접점에서 반지름을 그으세요. 접선과 반지름이 만든 직각을 표시하세요.', 'Draw the radius to the point of tangency and mark its right angle with the tangent line.', '连接圆心与切点，标出半径与切线的直角。'],
    'median-data': ['수를 크기순으로 놓으세요. 자료가 겹치거나 개수가 바뀌면 가운데 위치부터 다시 확인하세요.', 'Sort the values. When data sets are combined or resized, work out the middle positions again.', '先排序。合并资料或数据量改变时，重新确定中间位置。']
  };
  const indices = ['title','close','q','all','miss','original','start','next','check','practice','askLabel','ask','fallback','my','submit','empty','yes','no','retry','hint','worked','done','wrong','blank','step','answer','nextQ','myReason','about','reset','past','own','separate','none','concept','approach','calculation','reading','time','skipped','could-not-start','cancel','list'];
  let pack=null, bank=null, id='', lang='ko', n=1, missedOnly=false, step=0, tab='ask', response='', showHint=false, showWork=false, feedback='', draft='', records={};
  const t=k=>strings[lang][indices.indexOf(k)] || k;
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  const button=(action,text)=>{const b=el('button','',text);b.type='button';b.dataset.action=action;return b;};
  function math(node, text){if(window.GFIELDMathText)window.GFIELDMathText.append(node,text,{preserveLanguage:true});else node.textContent=text;return node;}
  const labelQ=i=>lang==='ko'?i+'번':lang==='en'?'Question '+i:'第'+i+'题';
  const initialTarget=/^#(amc8|amc10|amc12|aime)-(\d{4})([A-D]|II?)?-q([1-9]|1\d|2[0-5])$/.exec(location.hash);
  let targetConsumed=false, matchedLine=-1, languageOverride=null;
  const locked=()=>!!window.GFIELDOriginalPaperExam?.isRunning();
  function evidence(){const report=document.querySelector('.review-report'), rows=new Map();if(!report||report.hidden)return rows;
    for(const el of $('report-review-items-list').children)if(el.dataset.reviewQuestion) rows.set(Number(el.dataset.reviewQuestion),el.dataset);return rows;}
  function numbers(rows=evidence()){return pack.items.map(q=>q.number).filter(i=>!missedOnly||rows.has(i));}
  function restore(){try{return JSON.parse(localStorage.getItem('gfield-reviewed-practice-v1:'+id))||{};}catch{return {};}}
  function save(){try{localStorage.setItem('gfield-reviewed-practice-v1:'+id,JSON.stringify(records));}catch{} updateProgress();}
  function updateProgress(){
    const e=$('tutor-report-progress'), rows=evidence(), language=document.documentElement.lang;
    e.hidden=!id||!rows.size||locked();if(e.hidden){e.textContent='';return;}
    const count=[...rows.keys()].filter(no=>records[no]===true).length;
    const size=rows.size, direct=Boolean(pack?.paper?.program==='amc8'&&pack.authorship);
    if(language.startsWith('en')) e.textContent=(direct?'Similar problems solved: ':'Concept practice solved: ')+count+' of '+size;
    else if(language.startsWith('zh')) e.textContent=(direct?'同类题':'概念练习')+'已答对 '+count+' / '+size+' 道';
    else e.textContent='오답·미응답의 '+(direct?'유사문제':'개념 연습')+' '+size+'개 중 '+count+'개 정답';
  }
  function resetItem(){step=0;tab='ask';response='';showHint=false;showWork=false;feedback='';draft='';}
  function open(number=1, fromReport=false){if(!pack?.items[number-1]||locked())return;n=number;missedOnly=fromReport&&evidence().has(n);resetItem();records=restore();render();if(!dlg.open)dlg.showModal();board.focus();}
  function close(){if(dlg.open)dlg.close();}
  function sync(paper, authored, pref) {
    const current = locked() ? null : window.GFIELDPaperReviewStudy?.paperFor(paper);
    const directPractice = current && window.GFIELDAMC8ReviewPractice?.forPaper(paper.program, paper.year, paper.form);
    // A paired AMC 8 set becomes available together with its own explanations.
    const nextPack = current ? authored || (directPractice ? null : current) : null;
    const nextId = nextPack ? [paper.program, paper.year, paper.form].join(':') : '';
    if (nextId !== id) languageOverride = null;
    const nextLang = languageOverride || (pref?.startsWith('en') ? 'en' : pref?.startsWith('zh') ? 'zh-Hans' : 'ko');
    const changed = nextPack !== pack || nextLang !== lang;
    if (nextId !== id) {
      close();
      nav.replaceChildren();
      board.replaceChildren();
      id = nextId;
      records = id ? restore() : {};
      resetItem();
    }
    lang = nextLang;
    pack = nextPack;
    bank = directPractice || current?.bank || {};
    const uiLang=document.documentElement.lang||'ko', ui=strings[uiLang.startsWith('en')?'en':uiLang.startsWith('zh')?'zh-Hans':'ko'][0];
    trigger.hidden=!pack||locked();trigger.textContent=ui;
    const rows=$('report-review-items-list');
    for (const row of rows.children){
      const no=Number(row.dataset.reviewQuestion);let b=row.querySelector('[data-open-tutor]');
      if(!pack?.items[no-1]||locked()){b?.remove();continue;}
      if(!b){b=el('button','edited-review-solution-link');b.type='button';b.dataset.openTutor=no;b.dataset.contentOriginal='';b.setAttribute('aria-haspopup','dialog');row.append(b);}
      b.textContent=ui;b.setAttribute('aria-label',no+' · '+ui);
    }
    const reportButton=$('tutor-report-open');
    reportButton.hidden=!pack||locked()||!evidence().size;
    reportButton.textContent=uiLang.startsWith('en')?'Review incorrect and unanswered questions':uiLang.startsWith('zh')?'复习错题与未答题':'오답·미응답 다시 풀기';
    updateProgress();
    if (dlg.open && changed) render();
    if (!targetConsumed && initialTarget && pack && paper.program === initialTarget[1] &&
        paper.year === Number(initialTarget[2]) && paper.form === (initialTarget[3] || '') && !locked()) {
      targetConsumed = true;
      open(Number(initialTarget[4]));
    }
  }
  function drawNav(rows){
    nav.replaceChildren();nav.setAttribute('aria-label',t('list'));
    const filters=el('div','tutor-filters');
    for(const [action,text,pressed] of [['all',t('all'),!missedOnly],['miss',t('miss')+' '+rows.size,missedOnly]]){
      const b=button(action,text);b.setAttribute('aria-pressed',String(pressed));if(action==='miss')b.disabled=!rows.size;filters.append(b);
    }
    const grid=el('div','tutor-numbers');
    for(const no of numbers(rows)){const b=button('pick',String(no));b.dataset.number=no;b.setAttribute('aria-current',no===n?'true':'false');
      const marks=[labelQ(no)];if(rows.has(no)){b.dataset.status=rows.get(no).reviewStatus;marks.push(t(b.dataset.status));}if(records[no]===true){b.dataset.done='true';marks.push(t('done'));}b.setAttribute('aria-label',marks.join(' · '));b.title=marks.join(' · ');grid.append(b);}
    nav.append(filters,grid);
  }
  function drawBoard(rows){
    board.replaceChildren();
    const item = pack.items[n-1], v = item.versions?.[lang], twin = bank[n]?.version[lang];
    const copy = conceptCopy[lang];
    const languageIndex = ['ko','en','zh-Hans'].indexOf(lang);
    const strategy = conceptHints[item.concept]?.[languageIndex] || copy.hints[item.domain] || copy.check;
    const direct = pack.paper.program === 'amc8' && Boolean(pack.authorship);
    const practiceLabel = direct ? t('practice') : copy.practice;
    const eyebrow=el('p','tutor-kicker',t('past')+'  /  '+labelQ(n)), heading=el('h3','',v?.title || copy.domains[item.domain] || labelQ(n));heading.id='tutor-topic';
    board.append(eyebrow,heading);const row=rows.get(n);
    if(row){const proof=[t(row.reviewStatus)];if(row.reviewAnswer)proof.push(t('my')+' '+row.reviewAnswer);if(row.reviewReason&&row.reviewReason!=='none')proof.push(t('myReason')+' · '+t(row.reviewReason));board.append(el('p','tutor-observation',proof.join('  ·  ')));if(Object.hasOwn(guides[lang],row.reviewReason))board.append(el('p','tutor-guidance',guides[lang][row.reviewReason]));}
    const source=el('a','tutor-source',(v?t('original'):copy.reference)+' ↗');
    source.href=item.sourceUrl;
    source.target='_blank';
    source.rel='noopener noreferrer';
    board.append(source);
    if (twin) {
      const tabs=el('div','tutor-tabs');
      for (const [action, label] of [['askMode',t('title')],['practice',practiceLabel]]) {
        const b=button(action,label);
        b.setAttribute('aria-pressed',String((tab==='ask')===(action==='askMode')));
        tabs.append(b);
      }
      board.append(tabs);
    }
    if (tab==='ask' || !twin) {
      const form=el('form','tutor-question');form.dataset.ask='';
      const input=el('input');input.name='question';input.autocomplete='off';input.maxLength=200;
      input.placeholder=t('about');input.setAttribute('aria-label',t('askLabel'));
      const send=button('send',t('ask'));send.type='submit';form.append(input,send);board.append(form);
      const options=el('div','tutor-chips');
      for (const a of (v ? ['start','next','check'] : ['start','check'])) {
        const b=button(a,t(a));
        if (a==='next' && step>=v.steps.length) b.disabled=true;
        options.append(b);
      }
      board.append(options);
      const talk=el('div','tutor-reply');talk.setAttribute('aria-live','polite');
      if(response==='fallback')talk.append(el('p','',v?t('fallback'):copy.fallback));
      if(response==='hint')talk.append(math(el('p'),v?v.steps[0]:strategy));
      if(response==='check')talk.append(math(el('p'),v?.check || copy.check));
      if(response==='explain' && v)talk.append(math(el('p'),v.steps[matchedLine]));
      if(response==='steps' && v){
        const steps=el('ol');
        for(const line of v.steps.slice(0,step))steps.append(math(el('li'),line));
        talk.append(steps);
        if(v.grid&&step){const grid=el('table','edited-solution-grid');for(const r of v.grid){const tr=el('tr');for(const cell of r){const td=el('td','',cell);td.dataset.tile=cell;tr.append(td);}grid.append(tr);}talk.append(grid);}
        if(step===v.steps.length){
          const answer=item.answer===null?calculatedResult[lang]+' '+item.result:t('answer')+' '+item.answer+(item.result!==item.answer?' · '+item.result:'');
          talk.append(math(el('strong','tutor-key'),answer));
        }
      }
      if(response)board.append(talk);
      if(step||response){const b=button('reset',t('reset'));b.className='tutor-text';board.append(b);}
    }else{
      board.append(el('p','tutor-kicker',direct?t('own'):copy.tag), math(el('p','tutor-prompt'),twin.prompt));
      const form=el('form','tutor-answer');form.dataset.grade='';const label=el('label','',t('my'));const input=el('input');input.name='answer';input.inputMode=String(bank[n].answer).includes('/')?'text':'numeric';input.autocomplete='off';input.maxLength=20;input.value=draft;input.disabled=feedback==='yes';label.append(input);
      const grade=button('grade',t('submit'));grade.type='submit';grade.disabled=feedback==='yes';form.append(label,grade);board.append(form);
      const status=el('p','tutor-feedback',feedback?t(feedback):'');status.setAttribute('role','status');board.append(status);
      const choices=el('div','tutor-chips');const h=button('hint',t('hint'));h.setAttribute('aria-expanded',String(showHint));choices.append(h);
      if(feedback==='no'||feedback==='yes'||showWork){const w=button('worked',t('worked'));w.setAttribute('aria-expanded',String(showWork));choices.append(w);}
      if(feedback==='yes'){choices.append(button('retry',t('retry')));}
      board.append(choices);
      if(showHint)board.append(math(el('p','tutor-reply'),twin.hint));
      if(showWork)board.append(math(el('p','tutor-reply'),twin.working));
      if(records[n]===true)board.append(el('p','tutor-complete','✓ '+t('done')));
      board.append(el('small','tutor-note',t('separate')));
    }
    const order=numbers(rows),index=order.indexOf(n);if(index>=0 && index<order.length-1){const next=button('nextQ',t('nextQ')+'  →');next.className='tutor-next';board.append(next);}
  }
  function render(){if(!pack||locked()){close();return;}const rows=evidence();if(missedOnly&&!rows.size)missedOnly=false;
    dlg.lang=lang;
    const language=$('tutor-language');language.value=lang;
    language.setAttribute('aria-label',lang==='ko'?'학습 언어':lang==='en'?'Study language':'学习语言');
    const paper=pack.paper, library=window.GFIELDAMCOriginalPaperLibrary;
    const canonical=window.GFIELDPaperLearningProfileUI?.identityLabel({programId:paper.program,paper});
    const name=canonical||[paper.year,library?.archiveFor(paper.program)?.title||pack.label,paper.form].filter(Boolean).join(' ');
    const seasons={en:{'가을':'Fall','봄':'Spring'},'zh-Hans':{'가을':'秋季','봄':'春季'}};
    $('tutor-paper').textContent=name.replace(/ · (가을|봄)$/,(_,season)=>' · '+(seasons[lang]?.[season]||season));
    $('tutor-heading').textContent=t('title');$('tutor-close').textContent=t('close');drawNav(rows);drawBoard(rows);}
  function act(action,b){
    if(!pack||locked()){close();return;}
    if(action==='all'||action==='miss'){missedOnly=action==='miss'&&evidence().size>0;if(!numbers().includes(n)){n=numbers()[0];resetItem();}}
    else if(action==='pick'||action==='nextQ'){n=action==='pick'?Number(b.dataset.number):numbers()[numbers().indexOf(n)+1];resetItem();}
    else if(action==='askMode')tab='ask';
    else if(action==='practice'&&bank[n])tab='practice';
    else if(action==='start')response='hint';
    else if(action==='next'){
      const solution=pack.items[n-1].versions?.[lang];
      if(solution){step=Math.min(step+1,solution.steps.length);response='steps';}
      else response='fallback';
    }
    else if(action==='explain')response='explain';
    else if(action==='check')response='check';
    else if(action==='hint')showHint=!showHint;
    else if(action==='worked')showWork=!showWork;
    else if(action==='reset'){resetItem();}
    else if(action==='retry'){draft='';feedback='';showWork=false;showHint=false;}
    else response='fallback';
    render();
  }
  function intent(text){const s=text.trim().toLowerCase();
    if(/유사|비슷|연습|similar|practice|同类|类似|练习/.test(s))return 'practice';
    if(/검산|확인|점검|check|verify|检查|检验/.test(s))return 'check';
    if(/다음|단계|next|step|下一步|步骤/.test(s))return 'next';
    if(/처음|시작|힌트|어디서|어디부터|모르겠|start|hint|begin|提示|开始|入手/.test(s))return 'start';
    // Match question words against this item's own steps. No model or network fallback.
    const v=pack.items[n-1].versions?.[lang];
    if(!v)return 'fallback';
    const normalized=s.replace(/(에서는|에서|에는|까지|인가요|이에요|예요|으로|은|는|을|를|가|이|의|에|과|와)(?=\s|[?？.,]|$)/g,' ');
    const words=(normalized.match(/\d+(?:[./]\d+)?%?|[a-z]{3,}|[가-힣]{2,}|[\u3400-\u9fff]+/g)||[])
      .flatMap(word=>/^[\u3400-\u9fff]{3,}$/.test(word)?Array.from({length:word.length-1},(_,i)=>word.slice(i,i+2)):[word])
      .filter(word=>!['why','how','the','what','this','that','does','can','you','are','explain','왜','어떻게','설명','이유','풀이','나요','为什么','什么'].includes(word));
    const scores=v.steps.map(line=>words.reduce((sum,w)=>sum+(line.toLowerCase().includes(w)?1:0),0));
    const best=Math.max(...scores);
    if(best>0){matchedLine=scores.indexOf(best);return 'explain';}
    if(/^(풀이|설명|이유|왜|why|explain|解法|为什么)[?？! .]*$/.test(s))return 'next';
    return 'fallback';
  }
  nav.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;act(b.dataset.action,b);const replacement=b.dataset.number?nav.querySelector('[data-number="'+n+'"]'):nav.querySelector('[data-action="'+b.dataset.action+'"]');replacement?.focus();});
  board.addEventListener('input',e=>{if(e.target.name==='answer')draft=e.target.value;});
  board.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||b.type==='submit')return;const a=b.dataset.action;act(a,b);const next=board.querySelector('[data-action="'+a+'"]:not(:disabled)');(a==='nextQ'?board:next||board).focus();});
  board.addEventListener('submit',e=>{e.preventDefault();if(!pack||locked()){close();return;}
    if(e.target.hasAttribute('data-ask')){const text=e.target.elements.question.value.trim();if(!text)return;act(intent(text));}
    else {draft=e.target.elements.answer.value;const value=draft.normalize('NFKC').trim();feedback=!value?'empty':window.GFIELDPaperReviewStudy.accepts(value,bank[n].answer)?'yes':'no';
      if(feedback==='yes'){records[n]=true;save();showWork=true;}render();}
    (board.querySelector('input:not(:disabled)')||board).focus();
  });
  $('report-review-items-list').addEventListener('click',e=>{const b=e.target.closest('[data-open-tutor]');if(b)open(Number(b.dataset.openTutor),true);});
  $('tutor-report-open').addEventListener('click',()=>{const rows=[...evidence()];const first=rows.find(([,r])=>r.reviewStatus==='wrong')||rows[0];if(first)open(first[0],true);});
  $('tutor-language').addEventListener('change', event => {
    languageOverride = event.target.value;
    lang = languageOverride;
    if (response === 'explain') response = '';
    render();
  });
  trigger.addEventListener('click',()=>open());$('tutor-close').addEventListener('click',close);
  window.GFIELDPaperTutor=Object.freeze({sync});
})();
