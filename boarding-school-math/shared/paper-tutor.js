(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const dlg = $('paper-tutor'), trigger = $('paper-tutor-open'), nav = $('tutor-list'), board = $('tutor-board');
  if (!dlg || !trigger) return;
  const strings = {
    ko:['질문 도우미','닫기','문항','전체','오답·미응답','기출문제 보기','어디서 시작할까요?','다음 단계','다시 확인할 점','유사문제','질문을 입력하세요','질문하기','이 문항의 힌트, 풀이 단계, 유사문제에 답할 수 있어요. 아래에서 하나를 골라 보세요.','내 답','정답 확인','답을 입력하세요.','맞았어요.','다시 풀어 보세요.','다시 풀기','힌트','풀이 보기','연습 완료','오답','미응답','풀이 단계','정답','다음 문항','내가 고른 이유','이 문제에서 궁금한 점','처음부터 보기','기출 복습','지필드 연습문제','연습 기록은 기출 점수에 포함되지 않아요.','이유 선택 안 함','개념','풀이 방법','계산','조건 읽기','시간 부족','건너뜀','시작 못 함','취소','문항 목록','이전 단계','먼저 볼 곳','문항 그림과 풀이 표시','이 문항은 준비된 그림 풀이가 없어 글 풀이로 안내해요.','이어서 보기','일시정지','학습 데스크에서 그림 풀이 보기','원문 문제','그림 판서 풀이','단계','시작하기','자세한 원문 풀이','앞에서 본 단계','이 문제에 대해 질문하기','준비된 이 문항의 풀이 단계에서만 찾아 답해요. 외부 AI나 인터넷은 쓰지 않아요.','이 단계의 그림을 불러오지 못했어요. 글 설명을 따라가 보세요.','더 보기','내 답과 정답','위의 현재 설명을 확인하세요.','풀이로 돌아가기','문제 강조'],
    en:['Question helper','Close','Question','All','Incorrect or blank','Open original problem','How do I start?','Next step','What should I check?','Similar problem','Enter your question','Ask','I can help with a hint, a worked step or a similar problem for this question. Choose one below.','My answer','Check answer','Enter an answer.','Correct.','Try again.','Try again','Hint','Show solution','Practice complete','Incorrect','Unanswered','Worked step','Answer','Next question','Reason I selected','Ask about this problem','Start over','Past-paper review','GFIELD practice','Practice is recorded separately from your contest score.','No reason selected','Concept','Approach','Calculation','Reading the conditions','Time','Skipped','Could not start','Cancel','Question list','Previous step','Where to look','Question figure and annotation','No prepared figure is available for this question, so the explanation is text only.','Continue','Pause','Open the figure walkthrough on the study desk','Original question','Worked on the board','Step','Begin','Full authored step','Earlier steps','Ask about this problem','Answers come only from this question’s prepared steps. No outside AI or internet is used.','The figure for this step could not load. Follow the written explanation.','More','My answer and the key','See the current explanation above.','Back to solution','Highlight'],
    'zh-Hans':['解题小帮手','关闭','题目','全部','错题与未答题','查看原题','从哪里开始？','下一步','该检查什么？','同类题','输入你的问题','提问','可以就本题查看提示、分步解答或同类题。请从下方选择。','我的答案','核对答案','请输入答案。','答对了。','再试一次。','再做一次','提示','查看解答','练习已完成','答错','未作答','解题步骤','答案','下一题','我选的原因','关于这道题，我想问','从头开始','历届试题复习','GFIELD 练习题','练习记录与竞赛成绩分开保存。','未选原因','概念','解法','计算','阅读条件','时间不足','跳过','不知如何开始','取消','题目列表','上一步','先看这里','题图与解题标注','本题没有现成的图示，以下为文字解答。','继续播放','暂停','在学习桌查看图示解答','原题','板书图解','步骤','开始','完整原文步骤','前面的步骤','就本题提问','只会在本题已准备好的解题步骤中查找回答，不使用外部 AI 或网络。','这一步的图没能加载，请看文字说明。','更多','我的答案与答案','请查看上方当前说明。','返回解析','标记题目']
  };
  const calculatedResult={ko:'풀이 결과',en:'Mathematical result','zh-Hans':'推导结果'};
  const notebookCopy={
    ko:{save:'오답노트에 담기',open:'내 오답노트 열기',error:'이 기기에 저장하지 못했어요. 다시 시도해 주세요.'},
    en:{save:'Add to notebook',open:'Open my notebook',error:'Could not save on this device. Try again.'},
    'zh-Hans':{save:'加入错题本',open:'打开我的错题本',error:'无法保存在此设备。请重试。'}
  };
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
  // Practice basis and board-part wording (kept out of the index-aligned list above). Neither practice tier is a
  // "same-type similar problem"; the wording says exactly what the match was made on.
  const plural=(k,one,many)=>k===1?one:many;
  const practiceCopy={
    ko:{exact:'같은 개념 연습',pending:'연습 준비 중',
      none:'이 문항에 연결할 연습문제가 아직 없어요. 풀이 단계와 힌트는 그대로 쓸 수 있어요.',
      introConcept:'이 문항의 힌트, 풀이 단계, 연결된 개념 연습에 답할 수 있어요. 개념 연습은 겹치는 개념으로 고른 것이라 같은 유형의 문제는 아니에요. 아래에서 하나를 골라 보세요.',
      introNone:'이 문항의 힌트와 풀이 단계에 답할 수 있어요. 연결된 연습문제는 아직 없어요. 아래에서 하나를 골라 보세요.',
      guideConcept:{concept:'힌트에서 필요한 개념을 먼저 짚은 뒤, 연결된 개념 연습에서 그 개념을 다시 써 보세요. 같은 유형의 문제는 아니에요.',time:'시간을 재지 않고 연결된 개념 연습을 먼저 풀어 보세요. 같은 유형의 문제는 아니에요.'},
      guideNone:{concept:'힌트에서 필요한 개념을 먼저 짚고, 풀이 단계에서 그 개념이 어디에 쓰이는지 확인하세요.',time:'시간을 재지 않고 풀이 단계를 하나씩 따라가며 직접 써 보세요.'},
      progressScope:' · 겹치는 개념 기준, 같은 유형 아님',
      basisExact:total=>'이 문항과 개념 '+total+'개가 모두 같은 지필드 연습이에요. 개념이 같다는 뜻이지, 같은 유형의 문제라는 뜻은 아니에요.',
      basisAll:total=>'이 문항의 개념 '+total+'개를 모두 포함하지만 다른 개념도 함께 다루는 연습이에요. 같은 유형의 유사문제는 아니에요.',
      basisShared:(k,total)=>'이 문항의 개념 '+total+'개 중 '+k+'개만 다루는 연습이에요. 같은 유형의 유사문제는 아니에요.',
      part:'풀이 부분',partPrev:'이전 부분',partNext:'다음 부분'},
    en:{exact:'Same-concept practice',pending:'Practice not ready yet',
      none:'No practice problem is linked to this question yet. The worked steps and hints are still available.',
      introConcept:'I can help with a hint, a worked step or concept practice linked to this question. The practice is chosen by overlapping concepts, so it is not a same-type problem. Choose one below.',
      introNone:'I can help with a hint or a worked step for this question. No practice problem is linked to it yet. Choose one below.',
      guideConcept:{concept:'Identify the idea in the hint, then use it again in the linked concept practice. It is not a same-type problem.',time:'Try the linked concept practice without a timer. It is not a same-type problem.'},
      guideNone:{concept:'Identify the idea in the hint, then find where the worked steps use it.',time:'Work through the steps one at a time without a timer, writing each line yourself.'},
      progressScope:' · by shared concept, not same type',
      basisExact:total=>'A GFIELD exercise tagged with exactly the same '+total+' '+plural(total,'concept','concepts')+' as this question. That matches the concepts, not the problem type.',
      basisAll:total=>'Includes all '+total+' '+plural(total,'concept','concepts')+' of this question and others besides. It is not a similar problem of the same type.',
      basisShared:(k,total)=>'Covers '+k+' of this question’s '+total+' '+plural(total,'concept','concepts')+'. It is concept practice, not a similar problem of the same type.',
      part:'Solution part',partPrev:'Previous part',partNext:'Next part'},
    'zh-Hans':{exact:'同概念练习',pending:'练习暂未提供',
      none:'本题暂时没有可链接的练习题，解题步骤和提示仍可使用。',
      introConcept:'可以就本题查看提示、分步解答或关联的概念练习。概念练习是按重叠概念挑选的，并非同题型的题目。请从下方选择。',
      introNone:'可以就本题查看提示或分步解答。本题暂时没有关联的练习题。请从下方选择。',
      guideConcept:{concept:'先从提示中找出用到的概念，再在关联的概念练习中再用一次。这不是同题型的题目。',time:'先不计时，独立完成关联的概念练习。这不是同题型的题目。'},
      guideNone:{concept:'先从提示中找出用到的概念，再看解题步骤在哪里用到它。',time:'先不计时，逐步照着解题步骤自己写出每一行。'},
      progressScope:' · 按重叠概念，非同题型',
      basisExact:total=>'这是与本题 '+total+' 个概念完全相同的 GFIELD 练习。概念相同，并不表示题型相同。',
      basisAll:total=>'包含本题全部 '+total+' 个概念，同时还涉及其他概念。这不是同题型的同类题。',
      basisShared:(k,total)=>'只覆盖本题 '+total+' 个概念中的 '+k+' 个。这是概念练习，不是同题型的同类题。',
      part:'解题部分',partPrev:'上一部分',partNext:'下一部分'}
  };
  const stepRangeCopy={ko:n=>'이 풀이에는 '+n+'단계까지 있어요.',en:n=>'This solution has '+n+' steps.','zh-Hans':n=>'这道题的解答共 '+n+' 步。'};
  const indices = ['title','close','q','all','miss','original','start','next','check','practice','askLabel','ask','fallback','my','submit','empty','yes','no','retry','hint','worked','done','wrong','blank','step','answer','nextQ','myReason','about','reset','past','own','separate','none','concept','approach','calculation','reading','time','skipped','could-not-start','cancel','list','prev','look','fig','noScene','cont','pause','desk','source','drawScene','stepOf','begin','fullStep','prior','askOpen','limit','noArt','more','answerArea','seeAbove','back','highlightQ'];
  let pack=null, bank=null, id='', lang='ko', n=1, missedOnly=false, step=0, tab='ask', response='', showHint=false, showWork=false, feedback='', draft='', records={};
  // How each question's practice was matched (AMC 10/12/AIME only): number -> {status:'exact'|'shared'|'unavailable', total, covered}.
  let practiceInfo={};
  // Long authored steps are written in parts; boardPage is the visible part of the current step (0-based).
  let boardPage=0, boardPages=1;
  // Continue-playback state. `animate` asks the next mount to draw the new step; `nonce` makes that mount a fresh player state.
  let playing=false, timer=0, animate=false, nonce=0, sceneShown=false, listExpanded=false;
  let originalDraft='',originalFeedback='',answerOpen=false;
  // Open state of the quiet disclosures (data-fold = ask|answer|more|prior|full). Kept across rerenders, cleared per question.
  let folds={};
  // Highlighting the question must never hide the diagram or change its position.
  // Must stay identical to the SHORT media query in paper-tutor.css.
  const compactMQ=matchMedia('(orientation:landscape) and (min-width:540px) and (max-height:600px), (orientation:landscape) and (min-width:1000px) and (max-height:700px)');
  let promptEmphasized=false;
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const t=k=>strings[lang][indices.indexOf(k)] || k;
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  const button=(action,text)=>{const b=el('button','',text);b.type='button';b.dataset.action=action;return b;};
  function math(node, text){
    if(window.GFIELDMathText)window.GFIELDMathText.append(node,text,{preserveLanguage:true});else node.textContent=text;
    // math-inline.js names every fraction in Korean; read it in the tutor's own language.
    if(lang!=='ko')for(const f of node.querySelectorAll('.math-fraction')){const [a,b]=Array.from(f.children,c=>c.textContent);f.setAttribute('aria-label',lang==='en'?a+' over '+b:b+'分之'+a);}
    return node;
  }
  const labelQ=i=>lang==='ko'?i+'번':lang==='en'?'Question '+i:'第'+i+'题';
  const initialTarget=/^#(amc8|amc10|amc12|aime)-(\d{4})([A-D]|II?)?-q([1-9]|1\d|2[0-5])$/.exec(location.hash);
  let targetConsumed=false, matchedLine=-1, languageOverride=null;
  const locked=()=>!!window.GFIELDOriginalPaperExam?.isRunning();
  function evidence(){const report=document.querySelector('.review-report'), rows=new Map();if(!report||report.hidden)return rows;
    for(const el of $('report-review-items-list').children)if(el.dataset.reviewQuestion) rows.set(Number(el.dataset.reviewQuestion),el.dataset);return rows;}
  function numbers(rows=evidence()){return pack.items.map(q=>q.number).filter(i=>!missedOnly||rows.has(i));}
  const practiceProgress=window.GFIELDStudyNotebook;
  const practiceToken=no=>practiceProgress.practiceKey(no,bank?.[no]?.practiceVersion);
  const isPracticed=no=>records[practiceToken(no)]===true;
  function restore(paper=pack?.paper){return practiceProgress.practiceResults(paper);}
  function savePractice(){
    records[practiceToken(n)]=true;
    practiceProgress.recordPractice(pack.paper,n,bank[n].practiceVersion);
    syncReportCompletion();
    updateProgress();
  }
  // A direct pair must come from the current paper and item.
  function isDirect(no,p=pack?.paper){
    if(!p||!bank)return false;
    const authored = pack?.itemSpecific?.[no];
    if (authored && bank[no] === authored) return true;
    if (p.program !== 'amc8' && practiceInfo[no]?.status === 'direct' && bank[no]) return true;
    if(p.program!=='amc8')return false;
    const entry=window.GFIELDAMC8ReviewPractice?.forPaper(p.program,p.year,p.form)?.[no];
    return Boolean(entry)&&bank[no]===entry;
  }
  // AMC 10/12/AIME practice: which tier the match is on, and the wording that says so.
  const practiceStatus=no=>isDirect(no)?'direct':practiceInfo[no]?.status||'';
  const practiceUnavailable=no=>!isDirect(no)&&practiceInfo[no]?.status==='unavailable'&&!bank?.[no];
  // Use the item-level pair when present. The fallback practice bank links by concept.
  const practiceKind=no=>isDirect(no)?'direct':bank?.[no]?'concept':'none';
  // Generic intro: the original wording only for a direct pair.
  const introText=no=>({direct:()=>t('fallback'),concept:()=>practiceCopy[lang].introConcept,none:()=>practiceCopy[lang].introNone})[practiceKind(no)]();
  // Review guidance for the marked reason; only 'concept' and 'time' mention practice, the rest are program-neutral.
  function guideFor(reason,no=n){
    const kind=practiceKind(no),set=kind==='direct'?null:practiceCopy[lang][kind==='concept'?'guideConcept':'guideNone'];
    return set&&Object.hasOwn(set,reason)?set[reason]:guides[lang][reason];
  }
  function practiceName(no=n){
    if(isDirect(no))return t('practice');
    return practiceInfo[no]?.status==='exact'?practiceCopy[lang].exact:conceptCopy[lang].practice;
  }
  function basisText(no=n){
    const i=practiceInfo[no],L=practiceCopy[lang];
    if(!i)return '';
    return i.status==='exact'?L.basisExact(i.total):i.covered===i.total?L.basisAll(i.total):L.basisShared(i.covered,i.total);
  }
  const pendingNote=()=>{const s=el('span','tutor-practice-pending',practiceCopy[lang].pending);s.setAttribute('role','note');s.dataset.practiceBasis='unavailable';return s;};
  function updateProgress(){
    const e=$('tutor-report-progress'), language=document.documentElement.lang;
    const linkedQuestions=[...evidence().keys()].filter(no=>bank?.[no]);
    e.hidden=!id||!linkedQuestions.length||locked();if(e.hidden){e.textContent='';return;}
    const count=linkedQuestions.filter(isPracticed).length;
    const size=linkedQuestions.length, directCount=linkedQuestions.filter(no=>isDirect(no)).length;
    const kind=directCount===size?'direct':directCount===0?'concept':'mixed';
    // Only an all-direct set says similar problems; concept practice states its scope; a mixed set is named neutrally.
    const scope=kind!=='concept'?'':practiceCopy[language.startsWith('en')?'en':language.startsWith('zh')?'zh-Hans':'ko'].progressScope;
    if(language.startsWith('en')) e.textContent=({direct:'Similar problems solved: ',concept:'Concept practice solved: ',mixed:'Practice solved: '})[kind]+count+' of '+size+scope;
    else if(language.startsWith('zh')) e.textContent=({direct:'同类题',concept:'概念练习',mixed:'练习'})[kind]+'已答对 '+count+' / '+size+' 道'+scope;
    else e.textContent='오답·미응답의 '+({direct:'유사문제',concept:'개념 연습',mixed:'연습'})[kind]+' '+size+'개 중 '+count+'개 정답'+scope;
  }
  const paperKey=p=>[p.program,p.year,p.form].join(':');
  const motionLoader=window.GFIELDContestMotionLoader;
  let motionRequest='';
  function ensureMotion(paper){
    const key=paperKey(paper);
    if (!motionLoader||motionLoader.ready(paper)||motionRequest===key)return;
    motionRequest=key;
    motionLoader.ensure(paper).then(()=>{
      if(motionRequest===key)motionRequest='';
      if(dlg.open&&pack&&paperKey(pack.paper)===key){render();revealStep();}
    });
  }
  function specificSceneFor(no,stepCount){
    if(pack&&motionLoader?.ready(pack.paper)&&window.GFIELDProcessPlayer&&window.GFIELDHandwriting){
      const locale=['ko','en','zh-Hans'].indexOf(lang);
      return window.GFIELDAuthoredStepBoard?.specificFor(pack.paper,no,stepCount,locale)||{scene:null,registered:false};
    }
    return {scene:null,registered:false};
  }
  function sceneFor(no,version,stage,page=0){
    const found=specificSceneFor(no,version.steps.length);
    // Never replace a validated per-item figure (including shared AMC 10/12 artwork).
    if(found.scene||!motionLoader?.ready(pack.paper)||!window.GFIELDProcessPlayer)return found;
    if(!['amc10','amc12','aime'].includes(pack.paper.program))return found;
    const api=window.GFIELDAuthoredStepBoard;
    let scene=api?.create(version.steps,stage,0);
    // A long step is written in parts of a few rows each; a later part is clamped to what the step actually has.
    if(scene&&page>0)scene=api.create(version.steps,stage,Math.min(page,scene.pages-1))||scene;
    return scene?{scene,registered:found.registered}:found;
  }
  const clearMotion=()=>window.GFIELDProcessPlayer?.clear();
  // Cancels the Continue timer and (unless pausing) the drawing scene.
  function stopPlay(clear=true){clearTimeout(timer);timer=0;playing=false;if(clear)clearMotion();}
  function resetItem(){stopPlay();animate=false;step=0;boardPage=0;tab='ask';response='';showHint=false;showWork=false;feedback='';draft='';matchedLine=-1;originalDraft='';originalFeedback='';answerOpen=false;sourceOpen=false;folds={};promptEmphasized=false;}
  function disclosure(name,label){
    const d=el('details','tutor-fold'),s=el('summary','',label);
    d.dataset.fold=name;d.open=folds[name]===true;d.append(s);
    return d;
  }
  function figure(scene,stage,item){
    const li=['ko','en','zh-Hans'].indexOf(lang),fig=el('figure','tutor-figure'),host=el('div','tutor-motion');
    const label=scene.labels?.[li]||t('fig');
    fig.setAttribute('aria-label',label);
    if(scene.kind)host.dataset.boardKind=scene.kind;
    window.GFIELDProcessPlayer.mount(host,{key:'tutor:'+id+':'+item.number+':'+stage+':'+(scene.page||0)+':'+lang+':'+nonce,lang:li,stage,render:scene.render,cue:scene.cue||undefined,drawNew:animate,label:label+(scene.pages>1?' · '+practiceCopy[lang].part+' '+(scene.page+1)+'/'+scene.pages:'')+' · '+labelQ(item.number),durationMs:5500});
    // The player's own controls stay intact but sit in a closed native disclosure instead of directly under the drawing.
    const svg=host.querySelector('svg');
    svg?.setAttribute('preserveAspectRatio','xMidYMid meet');
    if(svg&&scene.render.wideWork)workLayouts.set(svg,{normal:scene.render.viewBox,...scene.render.wideWork});
    // Keep live captions and playback separate so the current step can follow the ink.
    fig.append(host);
    const caption=host.querySelector('.sb-motion-cue');
    if(caption)fig.append(caption);
    const controls=host.querySelector('.sb-motion-controls');
    if(controls){
      const fold=disclosure('playback',['판서 재생 조절','Playback controls','播放控制'][li]);
      fold.append(controls);fig.append(fold);
    }
    let text='';if(scene.cue){try{text=String(scene.cue(stage,0,li)||'').trim();}catch{}}
    if(text){const look=el('p','tutor-look');look.append(el('strong','',t('look')+' · '));math(look.appendChild(el('span')),text);fig.append(look);}
    return fig;
  }
  // Centre pane. The source host is kept per exact paper/question/language so stepping never re-fetches or re-mounts it.
  const stageEl=$('tutor-stage'),drawable=/<(?:g|path|line|rect|circle|polygon|polyline|text)\b/;
  let sourceOpen=false,srcHost=null,srcKey='',srcMounted=false,srcItem=0;
  function ensureSource(){
    if(!sourceOpen||!srcHost||srcMounted||!pack)return;
    srcMounted=true;
    const api=window.GFIELDStudyOriginalQuestion;
    if(!api)return;
    try{Promise.resolve(api.mount(srcHost,pack.paper,srcItem,lang)).catch(()=>{});}catch{}
  }
  // Fixed base drawing (step 0): only when the validated renderer provides base(locale). Nothing is invented otherwise.
  function baseFigure(scene,item){
    if(typeof scene.render.base!=='function')return null;
    let out;try{out=scene.render.base(['ko','en','zh-Hans'].indexOf(lang));}catch{return null;}
    if(typeof out!=='string'||!drawable.test(out)||/\b(?:NaN|undefined)\b/.test(out))return null;
    const fig=el('figure','tutor-figure'),host=el('div','tutor-motion'),box=el('div','sb-visual');
    host.dataset.stage='0';fig.setAttribute('aria-label',t('fig'));
    box.innerHTML=/^\s*<svg\b/i.test(out)?out:'<svg xmlns="http://www.w3.org/2000/svg">'+out+'</svg>';
    const svg=box.querySelector('svg');if(!svg)return null;
    svg.setAttribute('viewBox',/^0 0 \d+ \d+$/.test(scene.render.viewBox||'')?scene.render.viewBox:'0 0 500 300');svg.setAttribute('preserveAspectRatio','xMidYMid meet');svg.setAttribute('role','img');svg.setAttribute('aria-label',t('fig')+' · '+labelQ(item.number));
    host.append(box);fig.append(host);return fig;
  }
  // True while the drawn figure carries the single practice button (the toolbar then omits its own); figureNote does the
  // same for the "practice not ready" note.
  let figurePractice=false, figureNote=false;
  const practiceText=(no=n)=>practiceName(no);
  // Part controls for a long authored step: previous / current of total / next. Small, in the row above the drawing.
  function boardPager(scene){
    const L=practiceCopy[lang],pager=el('div','tutor-board-pager');
    pager.setAttribute('role','group');pager.setAttribute('aria-label',L.part+' '+(scene.page+1)+' / '+scene.pages);
    const prev=button('boardPrev','‹'),next=button('boardNext','›');
    prev.setAttribute('aria-label',L.partPrev);prev.title=L.partPrev;prev.disabled=scene.page<=0;
    next.setAttribute('aria-label',L.partNext);next.title=L.partNext;next.disabled=scene.page>=scene.pages-1;
    pager.append(prev,el('span','tutor-board-pager-count',(scene.page+1)+'/'+scene.pages),next);
    return pager;
  }
  // One small row above the drawing, never over the strokes: part controls (long steps) on the left, and on the right
  // either the practice button or the note that practice is not ready. Returns true when the practice button is here.
  function addFigureActions(fig,scene,twin){
    figurePractice=false;figureNote=false;
    const pager=scene?.pages>1?boardPager(scene):null;
    const practice=Boolean(twin)&&tab!=='practice',pending=!twin&&tab!=='practice'&&practiceUnavailable(n);
    if(!fig.querySelector('.tutor-motion svg')||(!pager&&!practice&&!pending))return false;
    const row=el('div','tutor-figure-action');
    if(pager){row.classList.add('has-pager');row.append(pager);}
    if(practice){
      const b=button('practice',practiceText());b.className='tutor-figure-practice';b.dataset.practiceBasis=practiceStatus(n);row.append(b);
    }else if(pending){row.append(pendingNote());figureNote=true;}
    fig.insertBefore(row,fig.querySelector('.tutor-motion'));
    figurePractice=practice;
    return practice;
  }
  // A translated stem can wrap to a different line count after rotation or font loading.
  // Give the ink the space left below it, independent of the current scroll position.
  const stackedMQ=matchMedia('(max-width:999px)');
  const workLayouts=new WeakMap();
  function fitFigure(ink){
    const svg=ink.querySelector('svg');
    if(!svg||!ink.clientHeight||!ink.clientWidth)return;
    const layout=workLayouts.get(svg);
    if(layout){
      // Put the writing beside the printed figure only when it gives both
      // a larger scale. One transform moves the complete stack on replay.
      const {normal,width,height,x,y}=layout;
      const scale=(w,h)=>Math.min(ink.clientWidth/w,ink.clientHeight/h);
      const wide=scale(width,height)>1.04*scale(...normal.split(' ').slice(2).map(Number));
      svg.setAttribute('viewBox',wide?'0 0 '+width+' '+height:normal);
      svg.style.setProperty('--work-offset',wide?'translate('+x+'px,'+y+'px)':'none');
    }else if(pack?.paper?.program==='amc8'&&svg.closest('[data-stage="0"]')&&!svg.dataset.framed){
      // At entry, the rows for future steps are still empty. Fit only the
      // printed problem, leaving space around labels and the ends of lines.
      const b=svg.getBBox();
      if(!b.width||!b.height)return;
      const w=Math.max(320,b.width+24),h=Math.max(136,b.height+24);
      svg.setAttribute('viewBox',[b.x+(b.width-w)/2,b.y+(b.height-h)/2,w,h].join(' '));
      svg.dataset.framed='true';
    }
  }
  function fitInk(){
    const prompt=$('tutor-stage-prompt');
    if(!dlg.open||!prompt)return;
    const ink=stageEl.querySelector('.tutor-motion .sb-visual');
    if(!ink)return;
    let room;
    if(compactMQ.matches){
      // On a short phone one extra wrapped line can push the drawing off screen.
      // Share more width with the problem only if the normal split cannot fit it.
      const layout=$('tutor-workspace');
      const size=layout.clientWidth+'x'+layout.clientHeight;
      if(prompt.dataset.fitSize!==size){
        prompt.dataset.fitSize=size;
        prompt.classList.remove('is-long-prompt');
      }
      const remaining=()=>stageEl.getBoundingClientRect().bottom-ink.getBoundingClientRect().top-stageEl.scrollTop-3;
      room=remaining();
      if(room<97&&!prompt.classList.contains('is-long-prompt')){
        prompt.classList.add('is-long-prompt');
        room=remaining();
      }
    }else{
      const current=board.querySelector('.tutor-current-text');
      if(!current||getComputedStyle(stageEl).display!=='contents'){
        fitFigure(ink);
        return;
      }
      const workspace=$('tutor-workspace');
      const pane=getComputedStyle(workspace).display==='contents'?workspace.parentElement:workspace;
      // In a single column, reserve the measured height of the current explanation too.
      room=ink.getBoundingClientRect().height+pane.getBoundingClientRect().bottom-current.getBoundingClientRect().bottom-pane.scrollTop-10;
    }
    ink.style.setProperty('--ink-height',Math.max(97,Math.floor(room))+'px');
    fitFigure(ink);
  }
  const inkObserver=typeof ResizeObserver==='function'?new ResizeObserver(fitInk):null;
  function watchReading(){
    inkObserver?.disconnect();
    const prompt=$('tutor-stage-prompt');
    if(!prompt||!stageEl.querySelector('.sb-visual'))return;
    if(inkObserver){
      for(const node of [stageEl,prompt,dlg.querySelector('.tutor-layout'),board.querySelector('.tutor-current-text')]){
        if(node)inkObserver.observe(node);
      }
    }else requestAnimationFrame(fitInk);
  }
  function drawStage(item,v,visual,found,copy,twin){
    figurePractice=false;figureNote=false;
    if(!stageEl)return false;
    const key=[id,item.number,lang].join(':');
    if(srcKey!==key){srcKey=key;srcHost=el('div','tutor-source-host');srcMounted=false;}
    srcItem=item.number;
    stageEl.replaceChildren();
    const head=el('div','tutor-stage-head'),heading=el('h3','',tab==='practice'?practiceName(n):(v?.title||copy.domains[item.domain]||labelQ(n)));heading.id='tutor-topic';
    const prompt=tab==='practice'?null:found?.scene?.render.prompt?.[['ko','en','zh-Hans'].indexOf(lang)];
    head.append(heading);
    if(prompt&&compactMQ.matches){
      const pb=button('prompt',t('highlightQ'));
      pb.className='tutor-prompt-toggle';pb.setAttribute('aria-pressed',String(promptEmphasized));pb.setAttribute('aria-controls','tutor-stage-prompt');
      head.append(pb);
    }
    const practiceDrawing=tab==='practice'&&twin&&bank[n].draw;
    if(!prompt&&tab!=='practice'){
      const link=el('a','tutor-source',(v?t('original'):copy.reference)+' ↗');
      const paper=pack.paper;
      const chineseLink=lang==='zh-Hans'
        ? window.GFIELDAMCOriginalPaperLibrary.chineseStudyRoute(paper.program,paper.year,paper.form,item.number) : '';
      link.href=chineseLink||item.sourceUrl;link.target='_blank';link.rel='noopener noreferrer';
      head.append(link);
    }
    const art=el('div','tutor-art');let mounted=false;
    if(practiceDrawing){
      const sketch=el('figure','tutor-practice-figure');
      sketch.innerHTML=practiceDrawing(lang,showWork);
      art.append(sketch);
    }else if(found?.scene&&tab!=='practice'){
      if(visual){
        let fig;
        try{fig=figure(found.scene,visual,item);}catch{clearMotion();}
        mounted=Boolean(fig?.querySelector('.tutor-motion svg'));
        if(mounted){art.append(fig);addFigureActions(fig,found.scene,twin);}
      }else{
        const base=baseFigure(found.scene,item);
        if(base){art.append(base);addFigureActions(base,found.scene,twin);}
        // No base drawing: the single Begin button lives in the step row beside the explanation, not here.
        else{const empty=el('div','tutor-art-empty');empty.append(el('p','tutor-art-label',(found.scene.labels?.[['ko','en','zh-Hans'].indexOf(lang)]||t('drawScene'))+' · '+t('begin')));art.append(empty);}
      }
    }
    const drawer=el('section','tutor-original'),toggle=button('source',t('source'));
    toggle.className='tutor-original-toggle';toggle.setAttribute('aria-expanded',String(sourceOpen));toggle.setAttribute('aria-controls','tutor-source-body');
    const body=el('div','tutor-original-body');body.id='tutor-source-body';body.hidden=!sourceOpen;body.append(srcHost);
    drawer.append(toggle,body);
    stageEl.append(head);
    if(tab==='practice'&&twin){
      const sheet=el('div','tutor-practice-sheet');
      sheet.append(math(el('p','tutor-prompt'),twin.prompt));
      if(practiceDrawing)sheet.append(art);
      stageEl.append(sheet);
    }
    if(prompt){
      const pe=math(el('p','tutor-stage-prompt'),prompt);
      pe.id='tutor-stage-prompt';
      pe.tabIndex=-1;
      pe.classList.toggle('is-emphasized',promptEmphasized);
      stageEl.append(pe);
    }
    if(tab!=='practice'&&art.childElementCount)stageEl.append(art);
    stageEl.append(drawer);
    ensureSource();
    return mounted;
  }
  stageEl?.addEventListener('click',e=>{
    const b=e.target.closest('button[data-action]');if(!b)return;
    if(b.dataset.action==='prompt'){
      promptEmphasized=!promptEmphasized;
      b.setAttribute('aria-pressed',String(promptEmphasized));
      $('tutor-stage-prompt')?.classList.toggle('is-emphasized',promptEmphasized);
      return;
    }
    if(b.dataset.action==='source'){
      sourceOpen=!sourceOpen;b.setAttribute('aria-expanded',String(sourceOpen));
      const body=$('tutor-source-body');if(body)body.hidden=!sourceOpen;
      ensureSource();
    }else if(b.dataset.action==='boardPrev'||b.dataset.action==='boardNext'){
      // Another part of the same step: the explanation, step count and answer gate do not move.
      if(b.disabled)return;
      stopPlay();
      boardPage=Math.max(0,Math.min(boardPages-1,boardPage+(b.dataset.action==='boardNext'?1:-1)));
      animate=true;nonce++;render();
      (stageEl.querySelector('[data-action="'+b.dataset.action+'"]:not(:disabled)')||stageEl.querySelector('.tutor-board-pager button:not(:disabled)')||stageEl).focus({preventScroll:true});
    }else if(b.dataset.action==='drawScene'){
      act('next',b);(board.querySelector('[data-action="next"]:not(:disabled)')||board).focus();
    }else if(b.dataset.action==='practice'){
      act('practice',b);
      (board.querySelector('[data-action="askMode"]')||board).focus({preventScroll:true});
    }
  });
  stageEl?.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||!compactMQ.matches||!promptEmphasized)return;
    e.preventDefault();e.stopPropagation();promptEmphasized=false;
    const pe=$('tutor-stage-prompt'),tb=stageEl.querySelector('.tutor-prompt-toggle');
    pe?.classList.remove('is-emphasized');if(tb){tb.setAttribute('aria-pressed','false');tb.focus();}
  });
  compactMQ.addEventListener('change',()=>{
    if(dlg.open&&pack&&!locked()){
      promptEmphasized=false;
      listExpanded=false;
      render();
      resetReading();
      revealStep();
    }
  });
  function deskLink(item){
    const p=pack.paper,a=el('a','tutor-desk',t('desk')+' ↗'),q=encodeURIComponent;
    a.href='./prototypes/study-desk.html?board=review&program='+q(p.program)+'&year='+q(p.year)+'&form='+q(p.form||'')+'&number='+q(item.number)+'&locale='+q(lang)+'&explain=1';
    a.target='_blank';a.rel='noopener noreferrer';return a;
  }
  function notebookFor(paper){
    const available=window.GFIELDAMCStudyPapers?.papers?.some(entry=>
      entry.available&&paperKey(entry)===paperKey(paper));
    return available?window.GFIELDStudyNotebook:null;
  }
  function notebookActions(paper,number,notebook){
    const row=el('div','tutor-notebook');
    const copy=notebookCopy[lang];
    if(notebook.get(paper,number)){
      const link=el('a','tutor-notebook-link',copy.open+' ↗');
      const params=new URLSearchParams({board:'review',program:paper.program,year:paper.year,
        form:paper.form||'',number,locale:lang,notebook:'1'});
      link.href='./prototypes/study-desk.html?'+params;
      link.target='_blank';link.rel='noopener noreferrer';
      row.append(link);
    }else{
      const add=button('notebookAdd',copy.save);
      add.className='tutor-text';
      const status=el('span','tutor-notebook-status');
      status.setAttribute('role','status');
      row.append(add,status);
    }
    return row;
  }
  function saveNotebookQuestion(control){
    if(!pack||locked())return;
    const paper=pack.paper,notebook=notebookFor(paper);
    const row=control.closest('.tutor-notebook');
    if(!notebook?.add(paper,n)){
      row.querySelector('[role="status"]').textContent=notebookCopy[lang].error;
      return;
    }
    if(isPracticed(n)&&isDirect(n))notebook.markPractice(paper,n,true);
    const updated=notebookActions(paper,n,notebook);
    row.replaceWith(updated);
    updated.querySelector('a, button')?.focus({preventScroll:true});
  }
  function originalKey(){
    if(!pack)return null;
    const {program,year,form}=pack.paper;
    const ref=window.GFIELDAMCOriginalAnswerKeyReference?.answerFor(program,year,form,n);
    return ref?.acceptedAnswers.length?ref:null;
  }
  function originalAnswerForm(ref){
    const form=el('form','tutor-original-answer');form.dataset.originalAnswer='';
    const label=el('label','',t('my')),input=el('input');
    input.name='originalAnswer';input.inputMode=ref.answerFormat==='integer'?'numeric':'text';
    input.maxLength=ref.answerFormat==='integer'?3:1;input.autocomplete='off';input.value=originalDraft;
    label.append(input);
    const submit=button('originalAnswer',t('submit'));submit.type='submit';
    form.append(label,submit);
    if(originalFeedback){
      const message=el('p','tutor-feedback',t(originalFeedback));message.setAttribute('role','status');form.append(message);
    }
    return form;
  }
  function versionFor(item){
    const v=item?.versions?.[lang];
    return Array.isArray(v?.steps)&&v.steps.length&&v.steps.every(s=>typeof s==='string'&&s.trim())?v:null;
  }
  const solution=()=>versionFor(pack?.items[n-1]);
  function stepForward(v){step=Math.min(step+1,v.steps.length);boardPage=0;response='steps';animate=true;nonce++;}
  function schedule(v){
    const ms=Math.max(1800,Math.min(14000,Array.from(v.steps[step-1]).length*(lang==='en'?45:70)));
    timer=setTimeout(tick,ms+(sceneShown&&!reducedMotion.matches?850:0));
  }
  function tick(){
    timer=0;const v=solution();
    if(!playing||!dlg.open||locked()||document.hidden||!v){stopPlay(false);if(dlg.open&&pack&&!locked())render();return;}
    const had=board.contains(document.activeElement)?document.activeElement.dataset.action:'';
    stepForward(v);
    playing=step<v.steps.length;
    const compact=compactMQ.matches;
    if(compact)promptEmphasized=false;
    render();
    if(compact||(stackedMQ.matches&&$('tutor-stage-prompt')))resetReading();else revealStep();
    if(playing)schedule(v);
    if(had)(board.querySelector('[data-action="'+had+'"]:not(:disabled)')||board.querySelector('[data-action="prev"]:not(:disabled)')||board).focus({preventScroll:compact});
  }
  // Reading panes restart at the top whenever the question changes; the rail keeps its own scroll position.
  function resetReading(){
    dlg.querySelector('.tutor-layout').scrollTop=0;
    const workspace=$('tutor-workspace');if(workspace)workspace.scrollTop=0;
    stageEl.scrollTop=0;
    board.scrollTop=0;
  }
  function focusProblem(){
    ($('tutor-stage-prompt')||stageEl).focus({preventScroll:true});
    resetReading();
    revealCurrent();
    revealStep();
  }
  // In portrait the problem and explanation share one scroll area. Bring the current
  // calculation into view while keeping the top of the drawing on screen.
  function revealStep(){
    const layout=dlg.querySelector('.tutor-layout');
    if(!step||tab!=='ask'||getComputedStyle(layout).display!=='block')return;
    const ink=stageEl.querySelector('.tutor-motion .sb-visual');
    const current=board.querySelector('.tutor-current-text');
    if(!ink||!current)return;
    const viewport=layout.getBoundingClientRect();
    const offset=current.getBoundingClientRect().bottom+12-viewport.bottom;
    layout.scrollTop+=Math.min(Math.max(0,offset),ink.getBoundingClientRect().top-viewport.top-4);
  }
  // Keeps the selected number inside the independently scrolling rail without moving any other scroller.
  function revealCurrent(){
    const cur=nav.querySelector('[aria-current="true"]');
    if(!cur||!cur.offsetParent||nav.scrollHeight<=nav.clientHeight)return;
    const r=cur.getBoundingClientRect(),p=nav.getBoundingClientRect();
    if(r.top<p.top)nav.scrollTop-=p.top-r.top+8;else if(r.bottom>p.bottom)nav.scrollTop+=r.bottom-p.bottom+8;
  }
  window.addEventListener('resize',()=>{if(dlg.open)revealCurrent();});
  // On rotation WebKit may resize the reading area again after the media query fires.
  // Keep the ink and calculation together without moving an active answer field.
  if(typeof ResizeObserver==='function'){
    // Some WebViews dispatch 'resize' with the old rail height during rotation.
    new ResizeObserver(()=>{if(dlg.open)revealCurrent();}).observe(nav);
    new ResizeObserver(()=>{
      if(dlg.open&&!compactMQ.matches&&!dlg.querySelector('input:focus,textarea:focus'))revealStep();
    }).observe(dlg.querySelector('.tutor-layout'));
  }
  // Remember the reading position only. Never persist the question text, answer drafts or playback state.
  const positionKey=()=> 'gfield-paper-tutor:v1:'+id;
  function savedPosition(){
    try{
      const saved=JSON.parse(sessionStorage.getItem(positionKey()));
      if(Number.isInteger(saved?.n)&&pack?.items[saved.n-1])return saved;
    }catch{}
    return null;
  }
  function open(number, fromReport=false){
    if(!pack||locked())return;
    // A review link or a deep link always names the question to open.
    const saved=number===undefined?savedPosition():null;
    const target=number??saved?.n??1;
    if(!pack.items[target-1])return;
    n=target;missedOnly=fromReport&&evidence().has(n);listExpanded=false;
    resetItem();
    if(Number.isInteger(saved?.step)&&saved.step>0){
      step=Math.min(saved.step,solution()?.steps.length||0);
      if(Number.isInteger(saved.boardPage)&&saved.boardPage>0)boardPage=saved.boardPage;
    }
    records=restore();render();
    if(!dlg.open)dlg.showModal();
    focusProblem();
  }
  function close(){stopPlay();if(dlg.open)dlg.close();}
  dlg.addEventListener('close',()=>{stopPlay();dlg.dataset.art='false';});
  let syncVersion = 0;
  function sync(paper, authored, pref) {
    const version = ++syncVersion;
    const practice = window.GFIELDContestPracticeLoader;
    if (!locked() && practice && !practice.ready(paper)) {
      if (paperKey(paper) !== id) applyPaper(paper, authored, pref, true);
      practice.ensure(paper).then(() => {
        if (version === syncVersion) applyPaper(paper, authored, pref);
      });
      return;
    }
    applyPaper(paper, authored, pref);
  }
  function applyPaper(paper, authored, pref, waiting = false) {
    const current = locked() || waiting ? null : window.GFIELDPaperReviewStudy?.paperFor(paper);
    const directPractice = current && window.GFIELDAMC8ReviewPractice?.forPaper(paper.program, paper.year, paper.form);
    // A paired AMC 8 set becomes available together with its own explanations.
    const nextPack = current ? authored || (directPractice ? null : current) : null;
    const nextId = nextPack ? [paper.program, paper.year, paper.form].join(':') : '';
    if (nextId !== id) languageOverride = null;
    const nextLang = languageOverride || (pref?.startsWith('en') ? 'en' : pref?.startsWith('zh') ? 'zh-Hans' : 'ko');
    const changed = nextPack !== pack || nextLang !== lang;
    if (nextLang !== lang) stopPlay();
    if (nextPack) ensureMotion(paper); else stopPlay();
    if (nextId !== id) {
      close();
      nav.replaceChildren();
      board.replaceChildren();
      stageEl?.replaceChildren();
      stageEl?.replaceChildren();srcHost=null;srcKey='';srcMounted=false;sourceOpen=false;
      id = nextId;
      records = id ? restore(paper) : {};
      resetItem();
    }
    lang = nextLang;
    pack = nextPack;
    // AMC 10/12/AIME: concept-matched practice with its match tier. AMC 8 keeps its own item-level pairs; if the matcher
    // is not loaded the previous concept mapping stays in force.
    const matched = !current || directPractice ? null : window.GFIELDContestPracticeMatch?.bankFor(paper, current);
    // Prefer a question's authored item-level pair over the generic concept match.
    // Keep the concept-matched bank for questions that do not have their own pair.
    const matchedBank = directPractice || matched?.bank || current?.bank || {};
    bank = directPractice || Object.assign({}, matchedBank, current?.itemSpecific || {});
    practiceInfo = matched?.info || {};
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
    updateProgress();syncReportCompletion();
    if (dlg.open && changed) render();
    if (!targetConsumed && initialTarget && pack && paper.program === initialTarget[1] &&
        paper.year === Number(initialTarget[2]) && paper.form === (initialTarget[3] || '') && !locked()) {
      targetConsumed = true;
      open(Number(initialTarget[4]));
    }
  }
  function updateQuestionButton(b,no,rows){
    const marks=[labelQ(no)];
    if(rows.has(no)){b.dataset.status=rows.get(no).reviewStatus;marks.push(t(b.dataset.status));}else delete b.dataset.status;
    if(isPracticed(no)){b.dataset.done='true';marks.push(t('done'));}else delete b.dataset.done;
    b.setAttribute('aria-label',marks.join(' · '));b.title=marks.join(' · ');
  }
  function syncReportCompletion(){
    const language=document.documentElement.lang;
    const label=language.startsWith('en')?'Practice complete':language.startsWith('zh')?'相似题已完成':'유사문제 완료';
    const persisted=pack&&!locked()?restore(pack.paper):null;
    for(const row of $('report-review-items-list').children){
      const number=Number(row.dataset.reviewQuestion);
      let badge=row.querySelector('[data-similar-complete]');
      const complete=persisted&&isDirect(number)&&persisted[practiceToken(number)]===true;
      if(!complete){badge?.remove();continue;}
      if(!badge){
        badge=el('span','paper-similar-complete');
        badge.dataset.similarComplete='';
        badge.dataset.contentOriginal='';
        row.append(badge);
      }
      if(badge.textContent!==label)badge.textContent=label;
    }
  }
  function syncPracticeCompletion(){
    if(tab!=='practice')return;
    const note=board.querySelector(':scope > .tutor-note');if(!note)return;
    const badge=board.querySelector(':scope > .tutor-complete');
    if(!isPracticed(n))badge?.remove();
    else if(!badge)board.insertBefore(el('p','tutor-complete','✓ '+t('done')),note);
  }
  function drawNav(rows){
    const top=nav.scrollTop;
    nav.replaceChildren();nav.setAttribute('aria-label',t('list'));
    nav.dataset.expanded=String(listExpanded);
    const toggle=button('list',t('list')+' · '+labelQ(n));
    toggle.className='tutor-list-toggle';
    toggle.setAttribute('aria-expanded',String(listExpanded));
    toggle.setAttribute('aria-controls','tutor-list-panel');
    const panel=el('div');
    panel.id='tutor-list-panel';
    const filters=el('div','tutor-filters');
    for(const [action,text,pressed] of [['all',t('all'),!missedOnly],['miss',t('miss')+' '+rows.size,missedOnly]]){
      const b=button(action,text);b.setAttribute('aria-pressed',String(pressed));if(action==='miss')b.disabled=!rows.size;filters.append(b);
    }
    const grid=el('div','tutor-numbers');
    for(const no of numbers(rows)){const b=button('pick',String(no));b.dataset.number=no;b.setAttribute('aria-current',no===n?'true':'false');
      updateQuestionButton(b,no,rows);grid.append(b);}
    panel.append(filters,grid);
    nav.append(toggle,panel);
    nav.scrollTop=top;
    revealCurrent();
  }
  function drawBoard(rows){
    board.replaceChildren();
    const item = pack.items[n-1], v = versionFor(item), twin = bank[n]?.version[lang];
    const copy = conceptCopy[lang];
    const languageIndex = ['ko','en','zh-Hans'].indexOf(lang);
    const strategy = conceptHints[item.concept]?.[languageIndex] || copy.hints[item.domain] || copy.check;
    const direct = isDirect(n);
    const visual = v ? Math.min(step, v.steps.length) : 0;
    const found = v ? sceneFor(n, v, visual, boardPage) : null;
    // The scene reports how many parts the visible step has and which one it drew (a stale page index is clamped).
    boardPages = found?.scene?.pages || 1;
    boardPage = found?.scene?.page || 0;
    const mounted = drawStage(item, v, visual, found, copy, twin);
    const practiceLabel = practiceName(n);
    const row=rows.get(n);
    if(row){const proof=[t(row.reviewStatus)];if(row.reviewAnswer)proof.push(t('my')+' '+row.reviewAnswer);if(row.reviewReason&&row.reviewReason!=='none')proof.push(t('myReason')+' · '+t(row.reviewReason));board.append(el('p','tutor-observation',proof.join('  ·  ')));if(Object.hasOwn(guides[lang],row.reviewReason))board.append(el('p','tutor-guidance',guideFor(row.reviewReason)));}
    // One toolbar: step controls plus a single practice entry in the solution, or a single return control in practice.
    const stage=v&&step>0?Math.min(step,v.steps.length):0;
    if (twin && tab==='practice') {
      const moves=el('div','tutor-steps tutor-practice-bar');
      moves.append(button('askMode',t('back')));
      board.append(moves);
    } else if (v || twin || practiceUnavailable(n)) {
      const moves=el('div','tutor-steps');
      if(v){
        const prevB=button('prev',t('prev')),nextB=button('next',step<=0?t('begin'):t('next'));
        prevB.disabled=step<=0;nextB.disabled=step>=v.steps.length;
        moves.append(prevB,el('span','tutor-step-count',t('stepOf')+' '+stage+' / '+v.steps.length),nextB);
      }
      if(twin&&!figurePractice){const p=button('practice',practiceLabel);p.className='tutor-practice-entry';p.dataset.practiceBasis=practiceStatus(n);moves.append(p);}
      else if(!twin&&!figureNote&&practiceUnavailable(n)){const note=pendingNote();note.classList.add('tutor-practice-entry');moves.append(note);}
      board.append(moves);
    }
    if (tab==='ask' || !twin) {
      // Default surface: one step control row and the current explanation only. Everything else sits in quiet disclosures.
      if(stage){
        const card=el('div','tutor-current');
        // A board may carry its own short teacher explanation; the full authored sentence stays one disclosure away.
        const short=found?.scene?.render.explain?.(stage,languageIndex);
        const main=math(el('p','tutor-current-text'),short||v.steps[stage-1]);
        main.setAttribute('aria-current','step');
        card.append(main);
        if(!found?.scene&&motionLoader?.ready(pack.paper)){
          card.append(el('p','tutor-note',t('noScene')));
          if(found?.registered)card.append(deskLink(item));
        }else if(found?.scene&&!mounted&&tab==='ask'){
          card.append(el('p','tutor-note',t('noArt')));
        }
        if(v.grid){const grid=el('table','edited-solution-grid');for(const r of v.grid){const tr=el('tr');for(const cell of r){const td=el('td','',cell);td.dataset.tile=cell;tr.append(td);}grid.append(tr);}card.append(grid);}
        if(short){const full=disclosure('full',t('fullStep'));full.append(math(el('p','tutor-full-step'),v.steps[stage-1]));card.append(full);}
        if(stage>1){
          const prior=disclosure('prior',t('prior')),list=el('ol','tutor-prior');list.start=1;
          v.steps.slice(0,stage-1).forEach(line=>list.append(math(el('li'),line)));
          prior.append(list);card.append(prior);
        }
        board.append(card);
      }
      // Question disclosure. It uses only this question's prepared steps; no model, no network.
      const askBox=disclosure('ask',t('askOpen'));
      askBox.append(el('p','tutor-limit',t('limit')));
      const form=el('form','tutor-question');form.dataset.ask='';
      const input=el('input');input.name='question';input.autocomplete='off';input.maxLength=200;
      input.placeholder=t('about');input.setAttribute('aria-label',t('askLabel'));
      const send=button('send',t('ask'));send.type='submit';form.append(input,send);
      askBox.append(form);
      const options=el('div','tutor-chips tutor-help');
      options.append(button('start',t('hint')),button('idea',lang==='ko'?'핵심 설명':lang==='en'?'Key idea':'关键思路'));
      askBox.append(options);
      const talk=el('div','tutor-reply');talk.setAttribute('aria-live',playing?'off':'polite');
      if(response==='fallback')talk.append(el('p','',v?introText(n):copy.fallback));
      if(response==='stepRange'&&v)talk.append(el('p','',stepRangeCopy[lang](v.steps.length)));
      if(response==='noPractice')talk.append(el('p','',practiceCopy[lang].none));
      // The first hint never shows an authored step when that step is the only (final-answer) step.
      if(response==='hint'){
        const cue=found?.scene?.cue?.(1,0,languageIndex);
        talk.append(math(el('p'),cue||(v&&v.steps.length>1?v.steps[0]:strategy)));
      }
      if(response==='idea')talk.append(math(el('p'),strategy));
      if(response==='check')talk.append(math(el('p'),v?.check || copy.check));
      if(response==='explain'&&stage)talk.append(el('p','',t('stepOf')+' '+stage+' · '+t('seeAbove')));
      if(talk.childNodes.length)askBox.append(talk);
      board.append(askBox);
      // Answer area: entering my answer and (only after the last step) revealing the key.
      const key=originalKey(),atEnd=Boolean(v&&stage===v.steps.length);
      if(key||atEnd){
        const answerBox=disclosure('answer',t('answerArea'));
        if(key)answerBox.append(originalAnswerForm(key));
        if(atEnd&&answerOpen){
          const answer=item.answer===null?calculatedResult[lang]+' '+item.result:t('answer')+' '+item.answer+(item.result!==item.answer?' · '+item.result:'');
          answerBox.append(math(el('strong','tutor-key'),answer));
        }else if(atEnd){
          const reveal=item.answer===null
            ? (lang==='ko'?'풀이 결과 보기':lang==='en'?'Show result':'查看推导结果')
            : (lang==='ko'?'정답 보기':lang==='en'?'Show answer':'查看答案');
          answerBox.append(button('showAnswer',reveal));
        }
        board.append(answerBox);
      }
      const notebook=notebookFor(pack.paper);
      const course=window.GFIELDPaperReviewCourse?.linkFor(pack.paper,n,lang);
      if(v||step||response||notebook||course){
        const moreBox=disclosure('more',t('more')),row=el('div','tutor-chips');
        if(v)row.append(button(playing?'pausePlay':'continue',t(playing?'pause':'cont')));
        if(v)row.lastChild.disabled=step>=v.steps.length&&!playing;
        if(step||response){const b=button('reset',t('reset'));b.className='tutor-text';row.append(b);}
        if(course){
          const link=el('a','tutor-notebook-link tutor-course-link',course.text);
          link.href=course.href;
          link.setAttribute('aria-label',course.ariaLabel);
          link.dataset.reviewCourse=course.node.id;
          link.dataset.contentOriginal='';
          link.dataset.readingLocale=lang;
          link.target='_blank';
          link.rel='noopener';
          moreBox.append(link);
        }
        if(row.childElementCount)moreBox.append(row);
        if(notebook)moreBox.append(notebookActions(pack.paper,n,notebook));
        board.append(moreBox);
      }
    }else{
      if(!bank[n].draw)board.append(el('p','tutor-kicker',direct?t('own'):practiceInfo[n]?.status==='exact'?practiceCopy[lang].exact:copy.tag));
      if(!direct&&practiceInfo[n]){const basis=el('p','tutor-practice-basis',basisText(n));basis.dataset.practiceBasis=practiceInfo[n].status;board.append(basis);}
      const form=el('form','tutor-answer');form.dataset.grade='';const label=el('label','',t('my'));const input=el('input');input.name='answer';input.inputMode=String(bank[n].answer).includes('/')?'text':'numeric';input.autocomplete='off';input.maxLength=20;input.value=draft;input.disabled=feedback==='yes';label.append(input);
      const grade=button('grade',t('submit'));grade.type='submit';grade.disabled=feedback==='yes';form.append(label,grade);board.append(form);
      const status=el('p','tutor-feedback',feedback?t(feedback):'');status.setAttribute('role','status');board.append(status);
      const choices=el('div','tutor-chips');const h=button('hint',t('hint'));h.setAttribute('aria-expanded',String(showHint));choices.append(h);
      if(feedback==='no'||feedback==='yes'||showWork){const w=button('worked',t('worked'));w.setAttribute('aria-expanded',String(showWork));choices.append(w);}
      if(feedback==='yes'){choices.append(button('retry',t('retry')));}
      board.append(choices);
      if(showHint)board.append(math(el('p','tutor-reply'),twin.hint));
      if(showWork){
        const worked=math(el('p','tutor-reply tutor-practice-work'),twin.working);
        worked.tabIndex=-1;
        board.append(worked);
      }
      board.append(el('small','tutor-note',t('separate')));
      syncPracticeCompletion();
    }
    if(!mounted)clearMotion();
    sceneShown=mounted;animate=false;dlg.dataset.art=String(mounted);
    const order=numbers(rows),index=order.indexOf(n);if(index>=0 && index<order.length-1){const next=button('nextQ',t('nextQ')+'  →');next.className='tutor-next';board.append(next);}
  }
  function render(){if(!pack||locked()){close();return;}const rows=evidence();if(missedOnly&&!rows.size)missedOnly=false;
    dlg.lang=lang;
    const languageLabel=lang==='ko'?'학습 언어':lang==='en'?'Study language':'学习语言';
    const group=$('tutor-language-group');group?.setAttribute('aria-label',languageLabel);
    group?.querySelectorAll('[data-tutor-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tutorLang===lang)));
    const paper=pack.paper, library=window.GFIELDAMCOriginalPaperLibrary;
    const canonical=window.GFIELDPaperLearningProfileUI?.identityLabel({programId:paper.program,paper});
    const name=canonical||[paper.year,library?.archiveFor(paper.program)?.title||pack.label,paper.form].filter(Boolean).join(' ');
    const seasons={en:{'가을':'Fall','봄':'Spring'},'zh-Hans':{'가을':'秋季','봄':'春季'}};
    $('tutor-paper').textContent=name.replace(/ · (가을|봄)$/,(_,season)=>' · '+(seasons[lang]?.[season]||season));
    $('tutor-item').textContent=labelQ(n);stageEl?.setAttribute('aria-label',t('fig'));
    $('tutor-heading').textContent=t('title');$('tutor-close').textContent=t('close');drawNav(rows);drawBoard(rows);watchReading();
    try{sessionStorage.setItem(positionKey(),JSON.stringify({n,step,boardPage}));}catch{}
  }
  function act(action,b){
    if(!pack||locked()){close();return;}
    if(action==='pausePlay'){stopPlay(false);window.GFIELDProcessPlayer?.pause();render();return;}
    if(action!=='continue')stopPlay();
    animate=false;
    if(action==='all'||action==='miss'){missedOnly=action==='miss'&&evidence().size>0;if(!numbers().includes(n)){n=numbers()[0];resetItem();}}
    else if(action==='pick'||action==='nextQ'){n=action==='pick'?Number(b.dataset.number):numbers()[numbers().indexOf(n)+1];resetItem();}
    else if(action==='askMode')tab='ask';
    else if(action==='practice'&&bank[n])tab='practice';
    else if(action==='practice')response='noPractice';
    else if(action==='start')response='hint';
    else if(action==='idea')response='idea';
    else if(action==='showAnswer'&&step===solution()?.steps.length)answerOpen=true;
    else if(action==='drawScene'&&step>0)response='steps';
    else if(action==='next'||action==='drawScene'){
      const v=solution();
      if(v)stepForward(v);else response='fallback';
    }
    else if(action==='continue'){
      const v=solution();
      if(!v)response='fallback';
      else if(step<v.steps.length){stepForward(v);playing=step<v.steps.length;}
    }
    else if(action==='prev'){step=Math.max(0,step-1);boardPage=0;answerOpen=false;response=step?'steps':'';}
    else if(action==='explain'&&solution()&&matchedLine>=0&&matchedLine<solution().steps.length){step=matchedLine+1;answerOpen=false;boardPage=0;response='explain';animate=true;nonce++;}
    else if(action==='stepRange')response='stepRange';
    else if(action==='check')response='check';
    else if(action==='hint')showHint=!showHint;
    else if(action==='worked')showWork=!showWork;
    else if(action==='reset'){resetItem();}
    else if(action==='retry'){draft='';feedback='';showWork=false;showHint=false;}
    else response='fallback';
    const stageNav=(compactMQ.matches||(stackedMQ.matches&&$('tutor-stage-prompt')))&&(action==='next'||action==='prev'||action==='explain'||action==='drawScene'||action==='continue');
    // Begin each step with the question still visible, without the previous highlight.
    if(stageNav)promptEmphasized=false;
    render();
    // On compact stages, stepping returns the reading panes to the top so the new explanation is not left off screen.
    if(stageNav||action==='practice'||action==='askMode'||(action==='prev'&&!step))resetReading();
    if(['next','prev','continue','askMode'].includes(action))revealStep();
    if(action==='continue'&&playing)schedule(solution());
  }
  function questionTerms(text) {
    return text.normalize('NFKC').toLowerCase()
      .replace(/서로\s*만나는\s*점|만나는\s*점/g, '교점')
      .replace(/\bintersections\b/g, 'intersection')
      .replace(/相交点/g, '交点');
  }
  function intent(text) {
    const s=questionTerms(text.trim());
    const explicit=s.match(/(?:\bstep\s*(-?\d+(?:\.\d+)?)\b|\b(\d+)(?:st|nd|rd|th)?\s+step\b|단계\s*(-?\d+(?:\.\d+)?)|第\s*(-?\d+(?:\.\d+)?)\s*步|步骤\s*(-?\d+(?:\.\d+)?)|(-?\d+(?:\.\d+)?)\s*(?:번째\s*)?단계)/u);
    const v=solution();
    if(explicit){
      if(!v)return 'fallback';
      const number=Number(explicit.slice(1).find(Boolean));
      if(!Number.isInteger(number)||number<1||number>v.steps.length)return 'stepRange';
      matchedLine=number-1;
      return 'explain';
    }
    if(/^(?:이전\s*단계|previous step(?: please)?|上一步)[?？!., ]*$/u.test(s))return 'prev';
    if(/^(?:다음\s*단계|next step(?: please)?|下一步)[?？!., ]*$/u.test(s))return 'next';
    if(/유사(?:한)?\s*문제|비슷한\s*문제|연습\s*문제|\b(?:similar (?:problem|question|exercise|one)|practice (?:problem|question|exercise))\b|(?:同类|类似|练习)(?:的)?题/.test(s) ||
      /^(?:유사|비슷|연습|similar|practice|同类|类似|练习)[?？!., ]*$/u.test(s))return 'practice';
    if(/^(?:검산|확인|점검|check|verify|检查|检验)[?？!., ]*$/u.test(s))return 'check';
    if(/^(?:힌트(?:\s*주세요)?|hint(?: please)?|提示|start|begin|처음부터)[?？!., ]*$/u.test(s) ||
      /어디서\s*시작|어디부터|모르겠|\b(?:how|where) (?:do|should|can) i (?:start|begin)\b|\b(?:give me|have) a hint\b|怎么开始|如何入手|给我(?:一个)?提示/u.test(s))return 'start';
    if(!v || /^(?:question\s*\d+|\d+\s*번\s*(?:문제|문항)|第\s*\d+\s*题)[?？!., ]*$/u.test(s))return 'fallback';
    // Reuse the authored explanation. Match whole numbers, not digits inside a different score or value.
    const normalized=s.replace(/(에서는|에서|에는|까지|인가요|이에요|예요|으로|은|는|을|를|가|이|의|에|과|와)(?=\s|[?？.,]|$)/g,' ');
    const words=[...new Set((normalized.match(/\d+(?:[./]\d+)?%?|[a-z]{3,}|[가-힣]{2,}|[\u3400-\u9fff]+/g)||[])
      .flatMap(word=>/^[\u3400-\u9fff]{3,}$/.test(word)?Array.from({length:word.length-1},(_,i)=>word.slice(i,i+2)):[word])
      .filter(word=>!['why','how','the','what','this','that','does','can','you','are','explain','왜','어떻게','설명','이유','풀이','나요','为什么','什么'].includes(word)))];
    const scores=v.steps.map(function (line) {
      const indexed=questionTerms(line);
      const numbers=new Set(indexed.match(/\d+(?:[./]\d+)?%?/g)||[]);
      return words.reduce((sum,word)=>sum+((/^\d/.test(word)?numbers.has(word):indexed.includes(word))?1:0),0);
    });
    const best=Math.max(...scores);
    if(best>0){matchedLine=scores.indexOf(best);return 'explain';}
    if(/^(풀이|설명|이유|왜|why|explain|解法|为什么)[?？! .]*$/.test(s))return 'next';
    return 'fallback';
  }
  nav.addEventListener('click',e=>{
    const b=e.target.closest('[data-action]');if(!b)return;
    if(b.dataset.action==='list'){
      listExpanded=!listExpanded;
      drawNav(evidence());
      nav.querySelector('.tutor-list-toggle').focus();
      return;
    }
    // Only the folded portrait picker (its toggle is displayed) collapses and hands focus to the problem; the rail stays put.
    const toggleButton=nav.querySelector('.tutor-list-toggle');
    const mobilePick=b.dataset.action==='pick'&&!!toggleButton&&getComputedStyle(toggleButton).display!=='none';
    if(mobilePick)listExpanded=false;
    act(b.dataset.action,b);
    const replacement=b.dataset.number?nav.querySelector('[data-number="'+n+'"]'):nav.querySelector('[data-action="'+b.dataset.action+'"]');
    if(mobilePick)focusProblem();else{if(b.dataset.action==='pick')resetReading();replacement?.focus({preventScroll:true});revealCurrent();}
  });
  // `toggle` does not bubble, so listen in the capture phase.
  board.addEventListener('toggle',e=>{const d=e.target;if(d.matches?.('details[data-fold]'))folds[d.dataset.fold]=d.open;},true);
  stageEl?.addEventListener('toggle',e=>{const d=e.target;if(d.matches?.('details[data-fold="playback"]'))folds.playback=d.open;},true);
  board.addEventListener('input',e=>{
    if(e.target.name==='answer')draft=e.target.value;
    if(e.target.name==='originalAnswer')originalDraft=e.target.value;
  });
  function focusPracticeWork(){
    const worked=board.querySelector('.tutor-practice-work');
    worked?.focus({preventScroll:true});
    if(worked&&compactMQ.matches){
      // A long stem on a short phone may leave part of the worked drawing below the fold.
      stageEl.querySelector('.tutor-practice-figure')?.scrollIntoView({block:'nearest'});
      // Keep the sticky return controls above the first line of the explanation.
      board.scrollTop+=worked.getBoundingClientRect().top-board.querySelector('.tutor-practice-bar').getBoundingClientRect().bottom-8;
    }else worked?.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  board.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||b.type==='submit')return;const a=b.dataset.action;
    if(a==='notebookAdd'){saveNotebookQuestion(b);return;}
    act(a,b);if(a==='nextQ'){focusProblem();return;}
    if(a==='worked'&&showWork&&bank[n]?.draw){focusPracticeWork();return;}
    if(a==='askMode'){const fp=stageEl?.querySelector('.tutor-figure-practice');if(fp){fp.focus({preventScroll:true});return;}}
    const to=a==='continue'?'pausePlay':a==='pausePlay'?'continue':a==='practice'?'askMode':a==='askMode'?'practice':a,next=board.querySelector('[data-action="'+to+'"]:not(:disabled)')||(a==='continue'||a==='pausePlay'?board.querySelector('[data-action="prev"]:not(:disabled)'):null);(next||board).focus({preventScroll:true});});
  board.addEventListener('submit',e=>{e.preventDefault();if(!pack||locked()){close();return;}
    if(e.target.hasAttribute('data-ask')){
      const text=e.target.elements.question.value.trim();
      if(!text)return;
      folds.ask=true;
      const action=intent(text);
      act(action);
      if(tab==='practice'){
        (board.querySelector('[data-action="askMode"]')||board).focus({preventScroll:true});
        return;
      }
      if(['explain','next','prev'].includes(action)){
        const current=board.querySelector('.tutor-current-text[aria-current="step"]');
        if(current){
          current.tabIndex=-1;
          current.focus({preventScroll:compactMQ.matches});
          return;
        }
      }
      board.querySelector('input[name="question"]')?.focus();
      return;
    }
    else if(e.target.hasAttribute('data-original-answer')){
      originalDraft=e.target.elements.originalAnswer.value;
      const value=originalDraft.normalize('NFKC').trim();
      originalFeedback=!value?'empty':window.GFIELDAMCOriginalAnswerKeyReference.accepts(originalKey(),value)?'yes':'no';
      render();
      board.querySelector('input[name="originalAnswer"]')?.focus();
      return;
    }
    else {draft=e.target.elements.answer.value;const value=draft.normalize('NFKC').trim();feedback=!value?'empty':window.GFIELDPaperReviewStudy.accepts(value,bank[n].answer)?'yes':'no';
      if(feedback==='yes'){
        savePractice();showWork=true;
        if(isDirect(n))notebookFor(pack.paper)?.markPractice(pack.paper,n,true);
      }
      render();
      if(feedback==='yes'&&bank[n].draw){focusPracticeWork();return;}
    }
    (board.querySelector('input:not(:disabled)')||board).focus();
  });
  $('report-review-items-list').addEventListener('click',e=>{const b=e.target.closest('[data-open-tutor]');if(b)open(Number(b.dataset.openTutor),true);});
  $('tutor-report-open').addEventListener('click',()=>{const rows=[...evidence()];const first=rows.find(([,r])=>r.reviewStatus==='wrong')||rows[0];if(first)open(first[0],true);});
  function setLanguage(value){
    stopPlay();
    animate = false;
    languageOverride = value;
    lang = value;
    // The current step is kept: the same step is shown statically in the new language.
    const v = solution();
    if (v && step > v.steps.length) step = v.steps.length;
    render();
  }
  $('tutor-language-group')?.addEventListener('click', event => {
    const b = event.target.closest('[data-tutor-lang]');
    if (b && b.dataset.tutorLang !== lang) { setLanguage(b.dataset.tutorLang); b.focus(); }
  });
  window.addEventListener('storage',event=>{
    if(locked()||!pack?.paper||!practiceProgress.isPracticeChange(pack.paper,event))return;
    records=restore(pack.paper);updateProgress();syncReportCompletion();
    const rows=evidence();
    for(const b of nav.querySelectorAll('.tutor-numbers button[data-number]'))updateQuestionButton(b,Number(b.dataset.number),rows);
    if(dlg.open)syncPracticeCompletion();
  });
  trigger.addEventListener('click',()=>open());$('tutor-close').addEventListener('click',close);
  window.GFIELDPaperTutor=Object.freeze({sync,
    openRound(paper,number,locale) {
      if(locked() || !pack || paperKey(pack.paper)!==paperKey(paper) || !pack.items[number-1])return false;
      lang=languageOverride=locale;
      open(number);
      if(!step && solution())act('next');
      return dlg.open;
    }
  });
})();
