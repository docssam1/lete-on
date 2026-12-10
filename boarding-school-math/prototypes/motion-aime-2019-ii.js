(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const title=s=>text(250,29,s,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=23)=>write(x,y,parts,t,{size,color:C.teal});
  const marker=(name,body)=>group(body,'data-mark="'+name+'"');
  const segment=(a,b,color=C.line,width=2)=>line(...a,...b,{color,width});
  const pen=(a,b,t,color=C.teal)=>segment(a,a.map((v,i)=>mix(v,b[i],t)),color,3);
  const node=(x,y,s,dx=0,dy=-10)=>dot(x,y,3)+text(x+dx,y+dy,s,{size:15});
  const table=(rows,x,y,w,h,highlight=()=>false)=>rows.map((row,i)=>row.map((v,j)=>
    rect(x+j*w,y+i*h,w,h,{fill:highlight(i,j)?C.light:C.paper,stroke:C.line})+
    text(x+(j+.5)*w,y+(i+.5)*h+5,v,{size:16})
  ).join('')).join('');

  const overlapLabels=[
    ['두 변의 길이로 점 C의 좌표 구하기','수직이등분선을 기준으로 대칭이동','겹치는 삼각형의 꼭짓점','밑변과 높이로 넓이 구하기'],
    ['Locate C from the two side lengths','Reflect C across the perpendicular bisector','Find the vertex of the overlap','Find the area from the base and height'],
    ['用两条边的长度确定 C','把 C 关于垂直平分线对称','求重叠三角形的顶点','用底和高求面积']
  ];
  function intersectMirroredTriangles(step,t,locale){
    const h=title(overlapLabels[locale][step-1]),at=([x,y])=>[125+11.5*x,228-18*y];
    const A=[0,0],B=[9,0],C1=[15,8],D=[-6,8],E=[4.5,2.4];
    const edge=(p,q,color)=>segment(at(p),at(q),color);
    const label=(p,n,dx=0,dy=-8)=>node(...at(p),n,dx,dy);
    const triangle=(p,q,r,color)=>edge(p,q,color)+edge(q,r,color)+edge(r,p,color);
    const fill=step>=3?'<polygon points="'+[A,B,E].map(p=>at(p).join(',')).join(' ')+'" fill="'+C.light+'"/>':'';
    const figure=h+fill+triangle(A,B,C1,C.teal)+label(A,'A',-6,16)+label(B,'B',6,16)+label(C1,'C');
    if(step===1)return marker('overlap-subtract-squared-distances',figure+
      formula(393,92,['AC²−BC²=189'],part(t,0,.57),19)+formula(393,181,['18x−81=189'],part(t,.39,1),19));
    const mirror=triangle(A,B,D,C.gold)+label(D,'D')+edge([4.5,8.8],[4.5,0],C.line);
    if(step===2)return marker('overlap-reflect-the-coordinate',figure+mirror+
      formula(393,92,['C=(15,8)'],part(t,0,.56),21)+formula(393,181,['D=(−6,8)'],part(t,.40,1),21));
    const common=edge(A,E,C.teal)+edge(B,E,C.teal)+label(E,'E',-9,-8);
    if(step===3)return marker('overlap-find-shared-apex',figure+mirror+common+
      formula(394,92,['x=', ['9','2']],part(t,0,.55),22)+formula(394,181,['y=', ['12','5']],part(t,.42,1),22));
    return marker('overlap-evaluate-common-area',figure+mirror+common+
      formula(394,90,[['1','2'],'·9·', ['12','5'],' = ',['54','5']],part(t,0,.61),18)+
      formula(394,181,['54+5=59'],part(t,.45,1),20));
  }

  const padLabels=[
    ['두 가지 마지막 점프의 확률 더하기','첫 두 값에서 시작하기','7번 연잎에 도착할 확률'],
    ['Add the probabilities of the two last jumps','Start from the first two probabilities','Find the probability of visiting pad 7'],
    ['相加最后两种跳法的概率','从前两个概率开始','求到达第 7 片荷叶的概率']
  ];
  function frogLilyPadProbabilities(step,t,locale){
    const h=title(padLabels[locale][step-1]);
    if(step===1)return marker('lily-pad-two-incoming-jumps',h+
      group('<path d="M80 131 Q240 15 410 131 M247 131 Q327 77 410 131" fill="none" stroke="'+C.teal+'" stroke-width="3"/>')+
      node(80,131,'k−2',0,22)+node(247,131,'k−1',0,22)+node(410,131,'k',0,22)+
      formula(250,211,['pₖ=', ['pₖ₋₁+pₖ₋₂','2']],part(t,.30,1),27));
    if(step===2)return marker('lily-pad-seed-two-probabilities',h+
      table([['k','1','2','3','4'],['pₖ','1','½','¾','⅝']],38,66,85,50,(i,j)=>i===1&&j<3)+
      formula(250,219,['p₃=', ['1+½','2'],' = ', ['3','4']],t,23));
    return marker('lily-pad-compute-seventh-probability',h+
      [5,6,7].map((n,i)=>{
        const x=110+140*i;
        return rect(x-58,62,116,110,{fill:n===7?C.light:C.paper,stroke:C.line})+
          text(x,92,'p'+['₅','₆','₇'][i],{size:18})+
          formula(x,132,[[['11','16'],['21','32'],['43','64']][i]],part(t,i*.15,.57+i*.11),20);
      }).join('')+
      formula(250,220,['43+64=107'],part(t,.64,1),26));
  }

  const tupleLabels=[
    ['소수 71이 들어가는 자리','70과 72의 약수 선택','두 약수 선택을 곱하기'],
    ['Locate the prime 71','Choose divisors of 70 and 72','Multiply the two choice counts'],
    ['确定质数 71 的位置','分别选择 70 和 72 的因数','把两种选择数相乘']
  ];
  function organizePrimeFactorTuples(step,t,locale){
    const h=title(tupleLabels[locale][step-1]);
    if(step===1)return marker('factor-tuple-place-middle-prime',h+
      formula(250,83,['abc=70, cde=71, efg=72'],part(t,0,.54),23)+
      table([['c','d','e'],['1','71','1']],70,122,120,44,(i,j)=>j===1));
    if(step===2)return marker('factor-tuple-count-divisors',h+
      table([['70','2·5·7','2·2·2=8'],['72','2³·3²','4·3=12']],52,65,132,59,(i,j)=>j===2));
    return marker('factor-tuple-multiply-independent-choices',h+
      formula(250,90,['b=', ['70','a'],',  g=', ['72','f']],part(t,0,.58),25)+
      formula(250,190,['8·12=96'],part(t,.40,1),28));
  }

  const squareRollLabels=[
    ['5가 나오는 횟수','눈에 따른 2와 3의 지수 홀짝','5의 횟수별로 세기','전체 시행으로 나누기'],
    ['Count the possible occurrences of 5','Classify the exponents of 2 and 3','Count each case by the number of 5s','Divide by the total number of outcomes'],
    ['确定 5 出现的可能次数','按 2 和 3 的指数奇偶分类','按 5 的出现次数计数','除以总的掷骰结果数']
  ];
  function diceSquareByParity(step,t,locale){
    const h=title(squareRollLabels[locale][step-1]);
    if(step===1)return marker('dice-square-even-number-of-fives',h+
      formula(250,89,['2ᵃ·3ᵇ·5ᶜ'],part(t,0,.58),28)+
      table([['c','0','2','4']],57,143,96,52,(i,j)=>j>0));
    if(step===2)return marker('dice-square-face-parity-patterns',h+
      table([['','1, 4','2','3','6'],['2','0','1','0','1'],['3','0','0','1','1']],36,62,86,50,(i,j)=>j===1));
    if(step===3)return marker('dice-square-counts-for-0-2-4-fives',h+
      table([['0','125+32','157'],['2','6·(4+3)','42'],['4','1','1']],55,61,130,50,(i,j)=>j===2));
    return marker('dice-square-reduce-probability',h+
      formula(250,92,[['157+42+1','6⁴'],' = ',['25','162']],part(t,0,.62),25)+
      formula(250,190,['25+162=187'],part(t,.43,1),27));
  }

  const circularSeatLabels=[
    ['여섯 짝수 자리에서 빈 두 자리 고르기','연속한 자리에서 좌우 선택','빈 두 자리 사이 거리로 분류','네 쌍의 순서 반영'],
    ['Choose two vacant even seats','Choose left or right on one block','Classify by the separation of the vacancies','Assign the four named pairs'],
    ['从偶数号座位选两个空位','在连续座位上选择左右方向','按空位之间的距离分类','安排四对大使和顾问']
  ];
  function seatAmbassadorsAndAdvisors(step,t,locale){
    const h=title(circularSeatLabels[locale][step-1]);
    const circle=(x,y,r,empty)=>Array.from({length:12},(_,i)=>{
      const a=i*Math.PI/6-Math.PI/2,p=[x+r*Math.cos(a),y+r*Math.sin(a)];
      const odd=i%2===0,vacant=empty.includes(i+1);
      return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r*(odd?.105:.15)+'" fill="'+
        (odd?C.paper:vacant?C.gold:C.light)+'" stroke="'+(odd?C.line:C.teal)+'"/>'+
        (r>60?text(p[0],p[1]+4,String(i+1),{size:12}):'');
    }).join('');
    if(step===1)return marker('advisor-circle-empty-even-chairs',h+circle(137,144,80,[2,6])+
      formula(368,92,['2, 4, 6, 8, 10, 12'],part(t,0,.61),19)+formula(368,189,['C(6,2)=15'],part(t,.44,1),24));
    if(step===2)return marker('advisor-circle-no-right-left-transition',h+
      table([['← ← ←','← ← →','← → →','→ → →']],40,61,105,55)+
      rect(202,130,96,52,{fill:C.light,stroke:C.gold})+formula(250,165,['→ ←'],part(t,0,.58),24)+
      formula(250,224,['3+1=4'],part(t,.43,1),24));
    if(step===3)return marker('advisor-circle-three-vacancy-separations',h+
      [[95,4,'4 → 5'],[250,6,'1+3 → 8'],[405,8,'2+2 → 9']].map(([x,n,caption])=>
        circle(x,126,52,[2,n])+formula(x,226,[caption],t,20)).join(''));
    return marker('advisor-circle-arrange-four-pairs',h+
      formula(250,79,['6·5+6·8+3·9=105'],part(t,0,.48),25)+
      formula(250,152,['105·4!=2520'],part(t,.32,.75),26)+
      formula(250,226,['2520 ≡ 520 (mod 1000)'],part(t,.60,1),23));
  }

  const martianLogLabels=[
    ['새 변수와 밑 변환 공식','로그 식을 일차방정식으로 정리','로그의 밑 구하기'],
    ['Change bases with a new variable','Reduce the two log equations to one','Find the logarithm base'],
    ['换底并引入新变量','把两个对数方程化为一个','求对数的底']
  ];
  function workOutMartianLogBase(step,t,locale){
    const h=title(martianLogLabels[locale][step-1]);
    if(step===1)return marker('martian-log-change-base',h+
      formula(250,69,['y=logᵦ x'],part(t,0,.40),24)+
      formula(250,167,[['y','logᵦ y'],' = 54 ⇒ logᵦ y=', ['y','54']],part(t,.29,1),24));
    if(step===2)return marker('martian-log-reduce-to-linear',h+
      formula(250,89,[['y','2'],' + logᵦ y = ',['56','3']],part(t,0,.60),26)+
      formula(250,193,[['y','2'],' + ', ['y','54'],' = ',['56','3']],part(t,.42,1),27));
    return marker('martian-log-evaluate-base',h+
      formula(250,76,['y=36'],part(t,0,.44),27)+
      formula(250,151,['logᵦ 36=', ['2','3']],part(t,.30,.76),23)+
      formula(250,230,['b=(√36)³=216'],part(t,.60,1),25));
  }

  const parallelCutLabels=[
    ['세 절단선과 닮음비','원래 세 변에서 잰 높이의 비','연장한 두 직선의 교점','세 변의 길이 비로 둘레 구하기'],
    ['Show the three cuts and their scale factors','Measure height relative to each side','Intersect the extended lines','Scale the entire perimeter'],
    ['标出三条截线及其相似比','量出相对于三边的高度比','求延长线的两个交点','按相似比求周长']
  ];
  function buildTriangleFromThreeParallelCuts(step,t,locale){
    const h=title(parallelCutLabels[locale][step-1]),height=Math.sqrt(120**2-(760/11)**2);
    const A=[760/11,height], B=[0,0], D=[220,0];
    const at=([x,y])=>[72+x*.80,158-y*.94];
    const w=(a,b,c)=>[a*A[0]+220*c,a*height];
    const edge=(p,q,color)=>segment(at(p),at(q),color);
    const label=(p,n,x=0,y=-9)=>node(...at(p),n,x,y);
    const small=[[w(.75,.25,0),w(.75,0,.25)],[w(.25,.75,0),w(0,.75,.25)],[w(.125,0,.875),w(0,.125,.875)]];
    const fig=h+[[A,B],[B,D],[D,A]].map(([p,q])=>edge(p,q,C.muted)).join('')+
      label(A,'A')+label(B,'B',0,15)+label(D,'C',0,15);
    if(step===1)return marker('three-parallel-cuts-draw-short-segments',fig+
      small.map(([p,q],i)=>pen(at(p),at(q),t,i===0?C.teal:C.gold)).join('')+
      formula(366,74,[['55','220'],' = ',['1','4']],part(t,0,.45),21)+
      formula(366,143,[['45','180'],' = ',['1','4']],part(t,.29,.76),21)+
      formula(366,220,[['15','120'],' = ',['1','8']],part(t,.59,1),21));
    if(step===2)return marker('three-parallel-cuts-signed-relative-heights',fig+
      small.map(([p,q],i)=>edge(p,q,i===0?C.teal:C.gold)).join('')+
      formula(369,79,['α+β+γ=1'],part(t,0,.43),22)+
      formula(369,145,['α=β=', ['3','4']],part(t,.31,.74),21)+
      formula(369,223,['γ=', ['7','8']],part(t,.60,1),23));
    const X=w(.75,.75,-.5),Y=w(.75,-.625,.875),Z=w(-.625,.75,.875);
    if(step===3)return marker('three-parallel-cuts-extend-to-intersections',fig+
      edge(X,Z,C.gold)+edge(Y,Z,C.gold)+pen(at(X),at(Y),t)+label(X,'X')+label(Y,'Y')+
      formula(373,98,['β:  ', ['3','4'],' → −', ['5','8']],part(t,0,.61),22)+
      formula(373,188,[['XY','BC'],' = ', ['11','8']],part(t,.43,1),22));
    return marker('three-parallel-cuts-scale-perimeter',fig+
      edge(X,Y,C.teal)+edge(Y,Z,C.teal)+edge(Z,X,C.teal)+
      formula(371,91,['120+220+180=520'],part(t,0,.60),19)+
      formula(371,192,['520·', ['11','8'],' = 715'],part(t,.41,1),24));
  }

  const sixthRootLabels=[
    ['단위원에서 60°씩 회전','실수부와 허수부 확인','계수의 합과 상한','x=1을 대입하고 나머지 구하기'],
    ['Mark the 60° rotations on the unit circle','Match the real and imaginary coordinates','Apply the upper bounds on the coefficients','Evaluate at 1 and find the remainder'],
    ['在单位圆上标出每次 60° 的旋转','比较实部与虚部','利用系数的上限','代入 1 并求余数']
  ];
  function matchPowersOfSixthRoot(step,t,locale){
    const h=title(sixthRootLabels[locale][step-1]),x=133,y=145,r=77;
    const circle='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+C.line+'" stroke-width="2"/>';
    const axes=segment([28,y],[233,y],C.line)+segment([x,54],[x,238],C.line);
    const pts=Array.from({length:6},(_,i)=>[x+r*Math.cos(i*Math.PI/3),y-r*Math.sin(i*Math.PI/3)]);
    const fig=h+circle+axes+pts.map(([a,b],i)=>node(a,b,['1','ω','ω²','−1','ω⁴','ω⁵'][i],i===3?-10:8,-8)).join('');
    if(step===1)return marker('sixth-root-six-rotations',fig+
      pen([x,y],pts[1],t)+pen([x,y],pts[2],t,C.gold)+
      formula(367,84,['ω⁶=1'],part(t,0,.52),26)+
      formula(367,182,['f(ω)=aω²+bω+c'],part(t,.39,1),20));
    if(step===2)return marker('sixth-root-equal-imaginary-coordinates',fig+
      pen(pts[1],pts[2],t,C.gold)+
      formula(367,88,['Im ω=Im ω²=', ['√3','2']],part(t,0,.55),18)+
      formula(367,190,['a+b=4038'],part(t,.44,1),24));
    if(step===3)return marker('sixth-root-use-coefficient-upper-bounds',h+
      formula(250,92,['a,b≤2019 ⇒ a=b=2019'],part(t,0,.60),24)+
      formula(250,186,['Re f(ω)=c=2015'],part(t,.41,1),24));
    return marker('sixth-root-polynomial-at-one',h+
      formula(250,85,['f(1)=2019+2019+2015=6053'],part(t,0,.61),22)+
      formula(250,184,['6053 ≡ 53 (mod 1000)'],part(t,.42,1),24));
  }

  const prettyNumberLabels=[
    ['약수 20개와 20의 배수 조건','첫 번째 지수 후보 거르기','남은 지수에서 가능한 수','해당하는 수의 합'],
    ['Use the two conditions involving 20','Filter the exponent candidates','List the remaining forms of n','Sum the eligible integers'],
    ['用到关于 20 的两个条件','筛选第一个指数','找出剩下的 n','求符合条件的整数和']
  ];
  function classifyTwentyPrettyIntegers(step,t,locale){
    const h=title(prettyNumberLabels[locale][step-1]);
    if(step===1)return marker('twenty-pretty-factor-and-divisor-count',h+
      formula(250,86,['n=2ᵃ·5ᵇ·u,  a≥2, b≥1'],part(t,0,.58),25)+
      formula(250,189,['(a+1)(b+1)τ(u)=20'],part(t,.41,1),25));
    if(step===2)return marker('twenty-pretty-eliminate-exponents',h+
      table([['a+1','4','5','10','20'],['n ≥','5000','80','2560','—']],40,63,84,51,(i,j)=>j===2)+
      formula(250,219,['n<2019 ⇒ a+1=5'],t,23));
    if(step===3)return marker('twenty-pretty-solve-two-remaining-forms',h+
      table([['b+1','2','4'],['τ(u)','2','1'],['n','80p','2000']],58,52,128,44,(i,j)=>i===2)+
      formula(250,227,['p=3, 7, 11, 13, 17, 19, 23'],t,22));
    return marker('twenty-pretty-add-and-divide',h+
      formula(250,88,['S=2000+80·93=9440'],part(t,0,.61),25)+
      formula(250,193,[['S','20'],' = 472'],part(t,.41,1),27));
  }

  const tangentCycleLabels=[
    ['탄젠트의 부호가 세 단계마다 반복','유일한 해를 이용해 각의 후보 찾기','세 나머지 순서의 부호 비교','각을 분수로 계산'],
    ['The tangent sign repeats every three steps','Use uniqueness to get angle candidates','Compare the signs of the three orbits','Calculate the angle as a fraction'],
    ['正切符号每三步重复','利用唯一性求角度的候选值','比较三组余数的符号','把角度写成分数']
  ];
  function traceTangentSigns(step,t,locale){
    const h=title(tangentCycleLabels[locale][step-1]);
    if(step===1)return marker('tangent-cycle-three-doublings',h+
      table([['θ','2θ','4θ','8θ'],['+','−','−','+']],51,61,99,51,(i,j)=>j===0||j===3)+
      formula(250,216,['tan(8θ) > 0'],t,25));
    if(step===2)return marker('tangent-cycle-uniqueness-modulo-180',h+
      formula(250,76,['8θ ≡ θ (mod 180°)'],part(t,0,.44),25)+
      formula(250,150,['θ=', ['180k','7']],part(t,.30,.72),23)+
      formula(250,228,['k ∈ {1,2,3}'],part(t,.59,1),24));
    if(step===3)return marker('tangent-cycle-compare-orbit-signs',h+
      table([['k','2k','4k','±'],['1','2','4','+ + −'],['2','4','1','+ − +'],['3','6','5','+ − −']],52,47,99,48,(i,j)=>i===3));
    return marker('tangent-cycle-compute-angle',h+
      formula(250,89,['θ=', ['180·3','7'],' = ',['540','7'],'°'],part(t,0,.61),27)+
      formula(250,185,['540+7=547'],part(t,.41,1),25));
  }

  const mutualTangentLabels=[
    ['두 접선과 현에서 같은 각 찾기','닮음비와 K에서 남는 각','두 삼각형에서 코사인 법칙 이용','공통 현의 길이 구하기'],
    ['Match the tangent-chord angles','Find the ratios and the angle at K','Apply the law of cosines twice','Find the common chord length'],
    ['找出相等的弦切角','求相似比及 K 处的角','两次利用余弦定理','求公共弦的长']
  ];
  function matchTwoTangentCircles(step,t,locale){
    const h=title(mutualTangentLabels[locale][step-1]),A=[0,0],B=[7,0],D=[33/7,9*Math.sqrt(1-(11/21)**2)];
    const O1=[3.5,-3.5*D[0]/D[1]],O2=[0,81/(2*D[1])],K=[57/14,D[1]/4];
    const at=([x,y])=>[128+12*x,170-12*y];
    const edge=(p,q,color)=>segment(at(p),at(q),color);
    const circle=p=>'<circle cx="'+at(p)[0]+'" cy="'+at(p)[1]+'" r="'+12*Math.hypot(...p)+'" fill="none" stroke="'+C.line+'"/>';
    const label=(p,n,x=0,y=-9)=>node(...at(p),n,x,y);
    const fig=h+circle(O1)+circle(O2)+edge(A,B,C.muted)+edge(B,D,C.muted)+edge(A,D,C.muted)+
      label(A,'A',-10,13)+label(B,'B',7,15)+label(D,'C',5,-9)+label(K,'K',-8,9);
    if(step===1)return marker('two-circles-match-tangent-chord-angles',fig+
      pen(at(A),at(K),t)+edge(K,B,C.teal)+edge(K,D,C.gold)+
      formula(371,88,['∠KBA=∠KAC'],part(t,0,.57),18)+
      formula(371,184,['∠KAB=∠KCA'],part(t,.42,1),18));
    if(step===2)return marker('two-circles-similarity-and-double-angle',fig+
      edge(A,K,C.teal)+pen(at(K),at(B),t)+pen(at(K),at(D),t,C.gold)+
      formula(371,82,[['KB','t'],' = ', ['t','KC'],' = ', ['7','9']],part(t,0,.61),20)+
      formula(371,185,['∠BKC=2∠A'],part(t,.40,1),20));
    if(step===3)return marker('two-circles-cosine-laws',h+
      formula(250,87,['cos A=', ['11','21']],part(t,0,.58),24)+
      formula(250,190,[['BC²','t²'],' = (', ['7','9'],')² + (', ['9','7'],')² − 2cos(2A)'],part(t,.42,1),23));
    return marker('two-circles-common-chord-length',h+
      formula(250,91,[['64','t²'],' = ', ['64·196','63²']],part(t,0,.47),25)+
      formula(250,155,['t=', ['63','14'],' = ', ['9','2']],part(t,.32,.76),22)+
      formula(250,229,['9+2=11'],part(t,.62,1),23));
  }

  const progressionsLabels=[
    ['첫째 항을 빼고 공통인수로 나누기','작은 합으로 되돌아가는 점화식','작은 합부터 순서대로 계산','360의 진약수에서 나온 경우 더하기'],
    ['Remove the first term and rescale','Reduce the count to smaller sums','Work upward from small sums','Add the counts for the proper divisors'],
    ['去掉首项后除以公因数','把计数化为较小的总和','从较小的总和开始计算','合计 360 真因数对应的数目']
  ];
  function countIncreasingDivisorProgressions(step,t,locale){
    const h=title(progressionsLabels[locale][step-1]);
    if(step===1)return marker('progressive-sequence-rescale-tail',h+
      table([['d','a₂','a₃','…'],['—','a₂/d','a₃/d','…']],47,57,101,53,(i,j)=>i===1&&j>0)+
      formula(250,216,['s′=', ['360−d','d'],' = ',['360','d'],' − 1'],t,23));
    if(step===2)return marker('progressive-sequence-count-by-divisor',h+
      formula(250,89,['g(s)=1+Σ g(', ['s','e'],'−1)'],part(t,0,.57),26)+
      formula(250,186,['2≤e<s,  e∣s'],part(t,.40,1),24));
    if(step===3)return marker('progressive-sequence-fill-from-smaller-sums',h+
      table([['s','2','6','16','119'],['g(s)','1','2','3','6']],42,60,84,52,(i,j)=>j===4)+
      formula(250,218,['g(119)=1+3+2=6'],t,24));
    return marker('progressive-sequence-total-plus-single',h+
      table([['d','1…4','5…10','11…30','31…359'],['Σg','9','20','8','9']],32,59,87,49,(i,j)=>i===1)+
      formula(250,216,['9+20+8+9+1=47'],t,24));
  }

  const octagonLabels=[
    ['원의 중심에서 나눈 여덟 부채꼴','꼭짓점을 P로 옮겼을 때의 넓이','주어진 두 넓이에서 법선 성분 구하기','여섯째 영역 넓이 구하기'],
    ['Eight sectors from the circle center','Move the vertex from the center to P','Find two normal components from the areas','Find the area next to the sixth side'],
    ['从圆心画出八个扇形','把顶点从圆心移到 P','由两个面积求法向分量','求第六条边对应的区域面积']
  ];
  function regularOctagonAreas(step,t,locale){
    const h=title(octagonLabels[locale][step-1]),O=[133,149],r=88;
    const point=(angle,d=r)=>[O[0]+d*Math.cos(angle),O[1]-d*Math.sin(angle)];
    const vertices=Array.from({length:8},(_,i)=>point((i-.5)*Math.PI/4));
    const side=2*Math.sin(Math.PI/8),P=[O[0]-r*2*Math.PI/(56*side),O[1]-r*2*Math.PI/(72*side)];
    const region=(i,source,color)=>'<path d="M'+source.join(' ')+'L'+vertices[i].join(' ')+
      'A'+r+' '+r+' 0 0 0 '+vertices[(i+1)%8].join(' ')+'Z" fill="'+color+'" opacity=".35"/>';
    const base='<circle cx="'+O[0]+'" cy="'+O[1]+'" r="'+r+'" fill="none" stroke="'+C.line+'"/>'+
      vertices.map((p,i)=>segment(p,vertices[(i+1)%8],C.line)).join('');
    const label=(i)=>text(...point((i-.5)*Math.PI/4,r+13),'A'+(i+1),{size:12});
    const center=node(...O,'O',8,14);
    if(step===1)return marker('octagon-eight-equal-central-sectors',h+region(0,O,C.teal)+base+
      vertices.map(p=>pen(O,p,t,C.line)).join('')+vertices.map((_,i)=>label(i)).join('')+center+
      formula(372,89,['8'],part(t,0,.49),27)+formula(372,184,[['1','8']],part(t,.40,1),27));
    const pn=node(...P,'P',-10,-6);
    if(step===2)return marker('octagon-shift-vertex-signed-area',h+region(0,P,C.teal)+base+
      segment(O,vertices[0],C.line)+segment(O,vertices[1],C.line)+
      pen(P,vertices[0],t)+pen(P,vertices[1],t)+pen(O,point(0,60),t,C.gold)+
      label(0)+label(1)+center+pn+
      formula(371,91,['P·uᵢ'],part(t,0,.50),22)+
      formula(371,184,[['1','8'],' − ',['s','2'],'(P·uᵢ)'],part(t,.37,1),21));
    if(step===3)return marker('octagon-project-on-perpendicular-normals',h+region(0,P,C.teal)+region(2,P,C.gold)+base+
      pen(O,point(0,63),t)+pen(O,point(Math.PI/2,63),t,C.gold)+
      text(205,145,'u₁',{size:13})+text(139,79,'u₃',{size:13})+center+pn+
      formula(370,82,[['s','2'],'(P·u₁)=−', ['1','56']],part(t,0,.57),20)+
      formula(370,180,[['s','2'],'(P·u₃)=', ['1','72']],part(t,.41,1),20));
    return marker('octagon-sixth-region-from-two-projections',h+region(5,P,C.teal)+base+
      pen(O,point(5*Math.PI/4,73),t)+text(70,205,'u₆',{size:13})+label(5)+label(6)+center+pn+
      formula(372,76,['u₆=−', ['u₁+u₃','√2']],part(t,0,.44),20)+
      formula(372,148,[['1','8'],' − ', ['√2','504']],part(t,.30,.74),24)+
      formula(372,225,['n=504'],part(t,.60,1),24));
  }

  const stampLabels=[
    ['5센트씩 같은 나머지의 금액 만들기','나머지별 최소 금액과 마지막 빈칸','다섯 가지 나머지의 최소 금액 비교','두 조건을 만족하는 값의 합'],
    ['Move by five within one residue class','Find the last gap from the first amount','Compare the first amounts across all residues','Add the two feasible stamp values'],
    ['在同一余数类中每次增加五分','由起点求同一余数类的最后空缺','比较五种余数的最小金额','求两个可行面值的和']
  ];
  function largestUnattainableStampAmount(step,t,locale){
    const h=title(stampLabels[locale][step-1]);
    if(step===1)return marker('stamp-amount-range-and-five-step',h+
      formula(250,90,['kn+c,  0≤c≤k'],part(t,0,.55),25)+
      table([['kn+c','+5','+10','+15','…']],44,153,82,55,(i,j)=>j===0));
    if(step===2)return marker('stamp-last-gap-and-first-amount',h+
      table([['…','mᵣ−5','mᵣ','mᵣ+5','…'],['…','91','96','101','…']],42,66,83,46,(i,j)=>j===1||j===2)+
      formula(250,220,['max(mᵣ)=m₁=96'],t,24));
    if(step===3)return marker('stamp-first-amounts-by-residue-table',h+
      table([['n mod 5','m₁','m₂','m₃','m₄'],['0','n+1','2(n+1)','3(n+1)','4(n+1)'],
        ['1','n','n+1','2n+1','2(n+1)'],['2','2(n+1)','n','n+1','2n'],
        ['3','2n','2n+1','n','n+1'],['4','4n','3n','2n','n']],34,46,86,33,
        (i,j)=>(i===1||i===2)&&j===4||i===4&&j===2||(i===3||i===5)&&j===1));
    return marker('stamp-two-valid-values-sum',h+
      formula(250,76,['2(n+1)=96 ⇒ n=47'],part(t,0,.44),25)+
      formula(250,151,['4n=96 ⇒ n=24'],part(t,.31,.74),24)+
      formula(250,225,['47+24=71'],part(t,.59,1),26));
  }

  const chordLabels=[
    ['두 수선의 발에서 닮은삼각형 찾기','원 안에서 두 현의 곱 구하기','같은 곱을 길이 u와 v로 나타내기','코사인 법칙으로 식 연결하기','두 변의 길이의 곱 구하기'],
    ['Use the perpendicular feet to find similar triangles','Multiply the intersecting chord segments','Write the same products using u and v','Combine the equations with the law of cosines','Find the product of the two sides'],
    ['用两个垂足找出相似三角形','求圆内相交弦的乘积','用长度 u 与 v 表示弦长乘积','用余弦定理联系各方程','求两条边长的乘积']
  ];
  function altitudeFeetAndChordProducts(step,t,locale){
    const h=title(chordLabels[locale][step-1]),k=5/Math.sqrt(56),s=Math.sqrt(1-k*k);
    const u=Math.sqrt(1000),v=Math.sqrt(875),b=u/k,c=v/k;
    const A=[0,0],B=[c,0],D=[b*k,b*s],P=[u,0],Q=[v*k,v*s];
    const dx=(Q[0]-P[0])/25,dy=Q[1]/25;
    const X=[P[0]-10*dx,-10*dy],Y=[Q[0]+15*dx,Q[1]+15*dy],O=[c/2,(b-k*c)/(2*s)];
    const at=([x,y])=>[53+3.55*x,199-3.55*y];
    const edge=(a,b,color)=>segment(at(a),at(b),color);
    const label=(p,n,x=0,y=-8)=>node(...at(p),n,x,y);
    const radius=3.55*Math.hypot(...O);
    const triangle=h+edge(A,B,C.muted)+edge(B,D,C.muted)+edge(D,A,C.muted)+
      label(A,'A',-10,10)+label(B,'B',11,8)+label(D,'C',0,-8)+label(P,'P',-10,16)+label(Q,'Q',-12,-5);
    if(step===1)return marker('altitude-feet-similar-triangles',triangle+
      pen(at(D),at(P),t,C.line)+pen(at(B),at(Q),t,C.line)+pen(at(P),at(Q),t)+
      edge([u-2,0],[u-2,2],C.line)+edge([u-2,2],[u,2],C.line)+
      edge([Q[0]+2*k,Q[1]+2*s],[Q[0]+2*(k+s),Q[1]+2*(s-k)],C.line)+
      edge([Q[0]+2*(k+s),Q[1]+2*(s-k)],[Q[0]+2*s,Q[1]-2*k],C.line)+
      formula(366,85,['AP=bk,  AQ=ck'],part(t,0,.57),19)+
      formula(366,188,['PQ=k·BC=25'],part(t,.40,1),20));
    const circle='<circle cx="'+at(O)[0]+'" cy="'+at(O)[1]+'" r="'+radius+'" fill="none" stroke="'+C.line+'"/>';
    if(step===2)return marker('altitude-feet-ordered-chord-products',circle+triangle+pen(at(X),at(Y),t)+
      label(X,'X',6,4)+label(Y,'Y',-11,-8)+
      formula(367,92,['XP·PY=10·40=400'],part(t,0,.57),20)+
      formula(367,186,['YQ·QX=15·35=525'],part(t,.42,1),20));
    if(step===3)return marker('altitude-feet-reexpress-the-products',h+
      formula(250,77,['u²=w−400'],part(t,0,.43),25)+
      formula(250,149,['v²=w−525'],part(t,.29,.74),25)+
      formula(250,225,['uv=wk'],part(t,.59,1),26));
    if(step===4)return marker('altitude-feet-link-cosine-equation',h+
      formula(250,70,['625=u²+v²−2uvk'],part(t,0,.43),24)+
      formula(250,145,['wk²=w−775'],part(t,.30,.74),25)+
      formula(250,225,['w(w−775)=(w−400)(w−525)'],part(t,.59,1),22));
    return marker('altitude-feet-compute-sides-product',h+
      formula(250,74,['w=1400, k²=', ['25','56']],part(t,0,.43),24)+
      formula(250,153,['bc=', ['w','k'],' = 560√14'],part(t,.30,.74),24)+
      formula(250,232,['560+14=574'],part(t,.60,1),25));
  }

  const scenes={1:intersectMirroredTriangles,2:frogLilyPadProbabilities,3:organizePrimeFactorTuples,4:diceSquareByParity,
    5:seatAmbassadorsAndAdvisors,6:workOutMartianLogBase,7:buildTriangleFromThreeParallelCuts,8:matchPowersOfSixthRoot,
    9:classifyTwentyPrettyIntegers,10:traceTangentSigns,11:matchTwoTangentCircles,12:countIncreasingDivisorProgressions,
    13:regularOctagonAreas,14:largestUnattainableStampAmount,15:altitudeFeetAndChordProducts};
  for(const [n,count] of [[1,4],[2,3],[3,3],[4,4],[5,4],[6,3],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],[13,4],[14,4],[15,5]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEII2019=Object.freeze(scenes);
})();
