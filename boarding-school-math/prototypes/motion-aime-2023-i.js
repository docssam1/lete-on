(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const label=(x,y,s)=>text(x,y,s,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=23)=>write(x,y,parts,t,{size,color:C.teal});
  const marker=(name,body)=>group(body,'data-mark="'+name+'"');
  const segment=(a,b,color=C.line,width=2)=>line(...a,...b,{color,width});
  const pen=(a,b,t,color=C.teal)=>segment(a,a.map((v,i)=>mix(v,b[i],t)),color,3);
  const table=(rows,{left=50,top=67,w=100,h=40,active=()=>false}={})=>
    rows.map((row,i)=>row.map((v,j)=>{
      const x=left+w*j,y=top+h*i,on=active(i,j);
      const content=Array.isArray(v)?formula(x+w/2,y+h/2,v,1,14):
        text(x+w/2,y+h/2+5,v,{size:16,color:on?C.teal:C.ink});
      return rect(x,y,w,h,{fill:on?C.light:C.paper,stroke:C.line})+content;
    }).join('')).join('');

  const seatsLabels=[
    ['마주 보는 자리 일곱 쌍','남자 다섯 명의 자리 고르기','전체 배치와 비교'],
    ['Seven pairs of opposite seats','Choose five seats for the men','Compare with all seating patterns'],
    ['七对相对的座位','为五位男士选座位','与全部座位组合比较']
  ];
  function seatsPicture(t,choose){
    const p=Array.from({length:14},(_,i)=>[127+82*Math.sin(i*Math.PI/7),140-82*Math.cos(i*Math.PI/7)]);
    const pairIds=[0,1,3,4,6],men=[0,8,3,11,6];
    return dot(127,140,82,{fill:'none',stroke:C.line})+
      p.slice(0,7).map((a,i)=>choose&&pairIds.includes(i)?pen(a,p[i+7],part(t,i/10,(i+4)/10)):
        segment(a,p[i+7],C.line,1.05)).join('')+
      p.map((a,i)=>dot(...a,4.5,{fill:choose&&men.includes(i)?C.blue:choose?C.gold:C.muted})).join('');
  }
  function pairedSeats(step,t,locale){
    const title=label(250,31,seatsLabels[locale][step-1]);
    if(step===1)return marker('seats-seven-opposite-pairs',title+seatsPicture(t,false)+
      formula(354,85,['14 = 7 × 2'],part(t,0,.49),24)+formula(354,184,['C(14,5) = 2002'],part(t,.42,1),22));
    if(step===2)return marker('seats-five-distinct-pairs',title+seatsPicture(t,true)+
      formula(356,96,['C(7,5) × 2⁵'],part(t,0,.55),24)+formula(356,190,['= 672'],part(t,.44,1),26));
    return marker('seats-probability-final',title+
      formula(250,101,[['672','2002'],' = ',['48','143']],part(t,0,.55),30)+
      formula(250,191,['48 + 143 = 191'],part(t,.45,1),26));
  }

  const logLabels=[
    ['로그를 하나의 문자로 치환','가능한 두 해 확인','로그의 밑과 n 구하기'],
    ['Substitute one variable for the log','Check the two possible roots','Solve for the base and for n'],
    ['用一个变量代换对数','检查两个可能的根','求底数与 n']
  ];
  function logarithmBase(step,t,locale){
    const title=label(250,31,logLabels[locale][step-1]);
    if(step===1)return marker('log-base-substitution',title+
      formula(250,84,['x = logᵦ n'],part(t,0,.41),26)+formula(250,150,['√x = ',['x','2']],part(t,.29,.75),25)+
      formula(250,222,['x(x − 4) = 0'],part(t,.61,1),26));
    if(step===2)return marker('log-base-check-roots',title+
      table([['x','0','4'],['bx = 1 + x','0 = 1','4b = 5']],{left:53,w:131,active:(i,j)=>i===1&&j===2})+
      formula(250,215,['b = ',['5','4']],t,28));
    return marker('log-base-recover-number',title+
      formula(250,102,['n = (', ['5','4'], ')⁴ = ',['625','256']],part(t,0,.56),28)+
      formula(250,206,['625 + 256 = 881'],part(t,.43,1),25));
  }

  const meetLabels=[
    ['직선 두 개를 한 쌍으로','한 점을 지나는 여러 직선','남은 직선 쌍의 수'],
    ['Choose a pair of lines','Several lines through one point','Count the remaining pairs of lines'],
    ['选出一对直线','经过同一点的多条直线','数出剩下的直线对']
  ];
  function lineMeet(cx,cy,n,t){
    return Array.from({length:n},(_,i)=>{
      const a=(i+.35)*Math.PI/n,d=[62*Math.cos(a),62*Math.sin(a)];
      return pen([cx-d[0],cy-d[1]],[cx+d[0],cy+d[1]],part(t,i/(n+3),(i+3)/(n+3)),i<2?C.teal:C.blue);
    }).join('')+dot(cx,cy,5,{fill:C.gold});
  }
  function crossingLines(step,t,locale){
    const title=label(250,31,meetLabels[locale][step-1]);
    if(step===1)return marker('intersections-choose-line-pair',title+lineMeet(127,143,2,t)+
      formula(354,105,['C(40,2)'],part(t,0,.58),27)+formula(354,194,['= 780'],part(t,.44,1),29));
    if(step===2)return marker('intersections-multiply-by-multiplicity',title+lineMeet(90,136,4,t)+
      table([['k','3','4','5','6'],['C(k,2)','3','6','10','15'],['k·C(k,2)','9','24','50','90']],
        {left:168,top:61,w:62,h:41,active:i=>i===2})+
      formula(250,225,['9 + 24 + 50 + 90 = 173'],t,23));
    return marker('intersections-two-line-points',title+lineMeet(127,144,2,t)+
      formula(351,100,['780 − 173'],part(t,0,.53),27)+formula(351,194,['= 607'],part(t,.46,1),32));
  }

  const primeLabels=[
    ['13!의 소인수분해','짝수 지수를 남기는 선택','선택한 수를 모두 더하기','곱을 소인수분해'],
    ['Prime factorisation of 13!','Choose exponents that leave squares','Add all the allowed integers','Factor the resulting product'],
    ['把 13! 分解质因数','让剩余的指数都是偶数','把所有符合条件的整数相加','把乘积分解质因数']
  ];
  function factorialSquare(step,t,locale){
    const title=label(250,31,primeLabels[locale][step-1]);
    if(step===1)return marker('factorial-prime-exponents',title+
      table([['p','2','3','5','7','11','13'],['e','10','5','2','1','1','1']],{left:40,w:60})+
      formula(250,220,['13! = 2¹⁰·3⁵·5²·7·11·13'],t,24));
    if(step===2)return marker('factorial-square-parities',title+
      table([['p','2','3','5','7,11,13'],['e(m)','0,2,…,10','1,3,5','0,2','1']],
        {left:40,w:84,active:i=>i===1})+
      formula(250,219,['e(13!) − e(m) ≡ 0  (mod 2)'],t,22));
    if(step===3)return marker('factorial-independent-geometric-sums',title+
      formula(250,73,['(1+4+···+1024)(3+27+243)'],part(t,0,.43),22)+
      formula(250,138,['× (1+25) × 7 × 11 × 13'],part(t,.31,.78),22)+
      formula(250,215,['= 1365 × 273 × 26 × 1001'],part(t,.62,1),23));
    return marker('factorial-final-exponent-sum',title+
      formula(250,92,['2 · 3² · 5 · 7³ · 11 · 13⁴'],part(t,0,.55),26)+
      formula(250,203,['1+2+1+3+1+4 = 12'],part(t,.45,1),27));
  }

  const squareLabels=[
    ['외접원의 중심과 반지름','서로 마주 보는 점까지 거리','사인과 코사인의 제곱 더하기','정사각형의 넓이'],
    ['The centre and radius of the circle','Distances to opposite vertices','Add the squared sine and cosine','Area of the square'],
    ['外接圆的圆心与半径','到相对顶点的距离','把正弦与余弦的平方相加','正方形的面积']
  ];
  function squarePicture(step,t){
    const O=[131,142],r=81,A=[212,142],B=[131,61],C1=[50,142],D=[131,223];
    const P=[O[0]+r*90/106,O[1]-r*56/106],v=[A,B,C1,D];
    return dot(...O,r,{fill:'none',stroke:C.line})+
      v.map((p,i)=>segment(p,v[(i+1)%4],C.ink,1.7)).join('')+
      (step===2?pen(P,A,t)+pen(P,C1,t)+segment(P,B,C.blue,1.5)+segment(P,D,C.blue,1.5):
      step===4?pen(A,C1,t):pen(O,P,t))+
      [[A,'A',13,5],[B,'B',0,-8],[C1,'C',-13,5],[D,'D',0,16],[P,'P',11,-8],[O,'O',-8,16]]
        .map(([p,k,x,y])=>dot(...p,3)+text(p[0]+x,p[1]+y,k,{size:15})).join('');
  }
  function inscribedSquare(step,t,locale){
    const title=label(250,31,squareLabels[locale][step-1]),art=squarePicture(step,t);
    if(step===1)return marker('square-coordinate-radius',title+art+
      formula(356,103,['P = (R cos θ, R sin θ)'],part(t,0,.58),20)+formula(356,192,['AC = BD = 2R'],part(t,.49,1),23));
    if(step===2)return marker('square-opposite-distance-products',title+art+
      formula(358,85,['PA · PC = 2R²|sin θ|'],part(t,0,.57),20)+
      formula(356,185,['PB · PD = 2R²|cos θ|'],part(t,.45,1),20));
    if(step===3)return marker('square-sum-squared-products',title+
      formula(250,83,['(2R²)² = 56² + 90²'],part(t,0,.43),25)+
      formula(250,145,['56² + 90² = 11236'],part(t,.34,.76),24)+
      formula(250,223,['2R² = 106'],part(t,.62,1),27));
    return marker('square-final-area',title+art+
      formula(355,105,[['(2R)²','2'],' = 2R²'],part(t,0,.55),24)+formula(355,197,['= 106'],part(t,.46,1),30));
  }

  const cardsLabels=[
    ['남은 카드에서 더 많은 색','한 장 뒤집은 다음의 상태','작은 상태부터 기대값 계산','처음 상태의 기대값'],
    ['Guess the colour with more cards','Track the state after one card','Work up from smaller counts','Expected score at the start'],
    ['猜剩余张数较多的颜色','翻一张牌后的状态','从较小的状态求期望','初始状态的期望']
  ];
  function cardExpectation(step,t,locale){
    const title=label(250,31,cardsLabels[locale][step-1]);
    if(step===1){
      const deck=['#a63332','#a63332','#a63332',C.ink,C.ink].map((colour,i)=>
        rect(63+76*i,75,66,89,{fill:C.paper,stroke:colour,width:2.4,rx:5})+
        dot(96+76*i,119,16,{fill:colour})).join('');
      return marker('cards-guess-majority-colour',title+deck+formula(250,220,['3 > 2  ⇒  ',['3','5']],t,26));
    }
    if(step===2)return marker('cards-state-recurrence',title+
      table([['(r−1,b)','(r,b)','(r,b−1)']],{left:61,w:126,active:(_,j)=>j===1})+
      label(118,132,['빨강','Red','红色'][locale])+label(379,132,['검정','Black','黑色'][locale])+
      formula(250,194,['E(r,b) = ',['max(r,b) + rE(r−1,b) + bE(r,b−1)','r + b']],t,19));
    if(step===3)return marker('cards-fill-expectation-table',title+
      table([['r ∖ b','0','1','2','3'],['0','0','1','2','3'],
        ['1','1',[['3','2']],[['7','3']],[['13','4']]],
        ['2','2',[['7','3']],[['17','6']],[['18','5']]],
        ['3','3',[['13','4']],[['18','5']],'?']],{left:42,top:49,w:83,h:34,active:(i,j)=>i===4&&j===3||i===3&&j===4})+
      formula(250,243,['E(3,2) = ',['18','5']],t,19));
    return marker('cards-final-expected-score',title+
      formula(250,100,['E(3,3) = ',['1','2'],' + ',['18','5'],' = ',['41','10']],part(t,0,.57),25)+
      formula(250,207,['41 + 10 = 51'],part(t,.46,1),27));
  }

  const modLabels=[
    ['같은 홀짝인 나머지 세 개','짝수와 홀수로 나누기','60으로 나눈 나머지 세 개','1000보다 작은 양의 정수 세기'],
    ['Three remainders share a parity','Split by even and odd','Three residues modulo 60','Count positive integers below 1000'],
    ['三个余数的奇偶性相同','分奇数和偶数讨论','模 60 的三个余数','数出小于 1000 的正整数']
  ];
  function distinctRemainders(step,t,locale){
    const title=label(250,31,modLabels[locale][step-1]);
    if(step===1)return marker('remainders-parity-and-period',title+
      table([['k','2','3','4','5','6'],['rₖ','0,1','0…2','0…3','0…4','0…5']],
        {left:31,w:73,active:(i,j)=>i===1&&[1,3,5].includes(j)})+
      formula(250,192,['r₂ ≡ r₄ ≡ r₆  (mod 2)'],part(t,0,.56),21)+
      formula(250,235,['lcm(2,3,4,5,6) = 60'],part(t,.45,1),20));
    if(step===2)return marker('remainders-even-odd-cases',title+
      table([['r₂','r₄','r₆','r₃','r₅'],['0','2','4','1','3'],['1','3','5','2','0,4']],{left:50,w:80,active:(i,j)=>i>0&&j===4})+
      formula(250,219,['r₃ ≡ r₆  (mod 3)'],t,23));
    if(step===3)return marker('remainders-three-modular-classes',title+
      table([['n mod 60','r₂','r₃','r₄','r₅','r₆'],['35','1','2','3','0','5'],['58','0','1','2','3','4'],['59','1','2','3','4','5']],
        {left:34,w:72,top:55,h:39,active:(i,j)=>i>0&&j===0}));
    return marker('remainders-count-below-limit',title+
      table([['n mod 60','35','58','59'],['N','17','16','16']],{left:48,w:101,active:i=>i===1})+
      formula(250,217,['17 + 16 + 16 = 49'],t,26));
  }

  const rhombusLabels=[
    ['마주 보는 두 변 사이의 높이','내접원 위 점의 좌표','한 변까지의 거리로 각 구하기','마름모의 둘레'],
    ['Height between opposite sides','Coordinates on the incircle','Use distance to a side to find the angle','Perimeter of the rhombus'],
    ['两条对边之间的高','内切圆上点的坐标','用点到一条边的距离求角','菱形的周长']
  ];
  function rhombusPicture(step,t){
    const at=([x,y])=>[136+3.8*x,141-3.8*y];
    const [A,B,C1,D,O,P,X,Y,F]=[[-25,12.5],[-6.25,-12.5],[25,-12.5],[6.25,12.5],[0,0],[-12,3.5],[-12,12.5],[-12,-12.5],[-16,.5]].map(at);
    const pts=[A,B,C1,D];
    const base=pts.map((p,i)=>segment(p,pts[(i+1)%4],C.ink,1.8)).join('')+dot(...O,47.5,{fill:'none',stroke:C.line});
    const detail=step===1?pen(P,X,t)+pen(P,Y,t):step===2?pen(O,P,t):step===3?pen(P,F,t,C.gold):pen(A,B,t);
    return base+detail+[[A,'A',-10,-6],[B,'B',-8,13],[C1,'C',11,12],[D,'D',9,-6],[O,'O',7,13],[P,'P',-11,-7]]
      .map(([p,k,x,y])=>dot(...p,3)+text(p[0]+x,p[1]+y,k,{size:15})).join('');
  }
  function incircleRhombus(step,t,locale){
    const title=label(250,31,rhombusLabels[locale][step-1]),art=rhombusPicture(step,t);
    if(step===1)return marker('rhombus-height-from-two-distances',title+art+
      formula(358,84,['h = 9 + 16 = 25'],part(t,0,.55),23)+formula(359,190,['r = ',['25','2']],part(t,.44,1),26));
    if(step===2)return marker('rhombus-pinpoint-incircle-point',title+art+
      formula(357,83,['y = ',['25','2'],' − 9 = ',['7','2']],part(t,0,.53),22)+
      formula(357,187,['x² = 144  ⇒  x = ±12'],part(t,.43,1),22));
    if(step===3)return marker('rhombus-angle-from-tangent-distance',title+art+
      formula(355,78,['24 sin α − 7 cos α = 15'],part(t,0,.43),19)+
      formula(355,148,['sin² α + cos² α = 1'],part(t,.31,.76),21)+
      formula(355,223,['sin α = ',['4','5']],part(t,.63,1),24));
    return marker('rhombus-perimeter-final',title+art+
      formula(356,95,['AB = ',['25','sin α'],' = ',['125','4']],part(t,0,.57),23)+
      formula(357,200,['4 × AB = 125'],part(t,.47,1),25));
  }

  const cubicLabels=[
    ['p(2)를 빼고 x−2로 묶기','이차식의 근이 2와 k인 경우','이차식이 중근 k를 갖는 경우','계수 c의 선택까지 세기'],
    ['Subtract p(2) and factor x−2','Quadratic roots 2 and k','A repeated quadratic root k','Include the choices of c'],
    ['减去 p(2) 并提出 x−2','二次式的两个根是 2 和 k','二次式有重根 k','再计入系数 c 的选择']
  ];
  function cubicRoots(step,t,locale){
    const title=label(250,31,cubicLabels[locale][step-1]);
    if(step===1)return marker('cubic-factor-out-known-root',title+
      formula(250,80,['p(x) − p(2) = (x−2)Q(x)'],part(t,0,.49),23)+
      formula(250,180,['Q(x) = x²+(a+2)x+(b+2a+4)'],part(t,.42,1),21));
    if(step===2)return marker('cubic-quadratic-has-root-two',title+
      formula(250,74,['Q(x) = (x−2)(x−k)'],part(t,0,.41),24)+
      formula(250,135,['a = −4−k,   b = 4k+4'],part(t,.30,.76),22)+
      formula(250,218,['−6 ≤ k ≤ 4,   k ≠ 2'],part(t,.63,1),23));
    if(step===3)return marker('cubic-quadratic-repeated-root',title+
      formula(250,74,['Q(x) = (x−k)²'],part(t,0,.41),24)+
      formula(250,137,['a = −2k−2,   b = k²+4k'],part(t,.31,.76),22)+
      formula(250,219,['−6 ≤ k ≤ 1'],part(t,.63,1),24));
    return marker('cubic-count-coefficients',title+
      table([['Q(x)','(x−2)(x−k)','(x−k)²'],['N','10','8']],{left:48,w:135,active:i=>i===1})+
      formula(250,214,['(10 + 8) × 41 = 738'],t,26));
  }

  const floorLabels=[
    ['내림 전 분자의 합','가능한 정수 a는 하나','5로 나눈 나머지 주기','내림값의 합에서 답 구하기'],
    ['Sum the numerators before flooring','Only one integer a can work','A five-term remainder cycle','Use the floor sum to find the answer'],
    ['向下取整前的分子和','只有一个整数 a 符合条件','除以 5 的余数周期','用向下取整之和求答案']
  ];
  function floorSums(step,t,locale){
    const title=label(250,31,floorLabels[locale][step-1]);
    if(step===1)return marker('floors-sum-before-rounding',title+
      formula(250,88,['Σ(n² − na) = Σn² − a Σn'],part(t,0,.49),23)+
      formula(250,190,['= (1349 − a) × 2047276'],part(t,.41,1),23));
    if(step===2)return marker('floors-isolate-integer-a',title+
      formula(250,84,['|', ['2047276','5'], '(1349 − a)|'],part(t,0,.46),24)+
      formula(250,146,['a ≠ 1349  ⇒  |S(a)| > 1000'],part(t,.34,.76),22)+
      formula(250,225,['a = 1349'],part(t,.62,1),26));
    if(step===3)return marker('floors-five-remainder-values',title+
      table([['n mod 5','0','1','2','3','4'],['r','0','2','1','2','0']],{left:39,w:70,active:i=>i===1})+
      formula(250,216,['404 × 5 + (2 + 1 + 2) = 2025'],t,21));
    return marker('floors-final-value',title+
      formula(250,102,['S(1349) = ',['0 − 2025','5'],' = −405'],part(t,0,.57),24)+
      formula(250,210,['1349 − 405 = 944'],part(t,.46,1),25));
  }

  const consecutiveLabels=[
    ['연속한 한 쌍의 자리 고르기','붙어 있는 양옆 자리는 제외','인접하지 않게 고르는 방법','아홉 위치의 경우를 더하기'],
    ['Choose the only consecutive pair','Exclude its immediate neighbours','Count the choices with no adjacency','Add the nine possible positions'],
    ['选唯一的一对连续整数','排除这对数两旁的邻数','数出不相邻的选法','把九个位置的情况相加']
  ];
  function consecutiveSets(step,t,locale){
    const title=label(250,31,consecutiveLabels[locale][step-1]);
    const row=table([Array.from({length:10},(_,j)=>String(j+1))],
      {left:30,top:72,w:44,h:46,active:(_,j)=>j===4||j===5});
    if(step===1)return marker('consecutive-mark-pair',title+row+
      formula(250,201,['{k, k+1},   1 ≤ k ≤ 9'],t,27));
    if(step===2)return marker('consecutive-remove-neighbours',title+row+
      [184,316].map(x=>pen([x-10,82],[x+10,106],t,C.gold)+pen([x+10,82],[x-10,106],t,C.gold)).join('')+
      formula(250,204,['k−1,   k+2'],t,29));
    if(step===3)return marker('consecutive-fibonacci-choices',title+
      table([['m','0','1','2','3','4','5'],['N','1','2','3','5','8','13']],{left:40,w:60,active:i=>i===1})+
      formula(250,180,['Nₘ = Nₘ₋₁ + Nₘ₋₂'],part(t,0,.56),24)+
      formula(250,233,['Fₖ · F₁₀₋ₖ'],part(t,.46,1),24));
    return marker('consecutive-add-all-positions',title+
      table([['k','1','2','3','4','5','6','7','8','9'],['N','34','21','26','24','25','24','26','21','34']],
        {left:30,w:44,active:i=>i===1})+
      formula(250,216,['Σ FₖF₁₀₋ₖ = 235'],t,27));
  }

  const vectorsLabels=[
    ['정삼각형과 세 점의 좌표','내린 수선과 밑변 방향의 성분','세 방향의 식을 더하기','같은 각의 탄젠트 제곱'],
    ['Coordinates of the triangle and points','Project along and across each side','Add the three directional equations','Square the tangent of the common angle'],
    ['等边三角形及三个点的坐标','沿各边及垂直方向投影','把三个方向的等式相加','求公共角正切的平方']
  ];
  function equilateralDraw(step,t){
    const rt=Math.sqrt(3);
    const D1=[7,0],E1=[40,15*rt],F1=[7.5,7.5*rt],P1=[160/19,135*rt/19];
    const at=([x,y])=>[47+3.35*x,223-3.35*y];
    const [A,B,C1,D,E,F,P]=[[27.5,27.5*rt],[0,0],[55,0],D1,E1,F1,P1].map(at);
    const form=segment(A,B,C.ink)+segment(B,C1,C.ink)+segment(C1,A,C.ink);
    const dirs=[[C1,A,C.blue],[A,B,C.gold],[B,C1,C.teal]];
    const color=step===3?dirs.map(([a,b,ink])=>pen(a,b,t,ink)).join(''):'';
    const projections=step===2?[[D1,[1,0]],[E1,[-.5,rt/2]],[F1,[-.5,-rt/2]]].map(([s,u])=>{
      const scale=u[0]*(P1[0]-s[0])+u[1]*(P1[1]-s[1]);
      const foot=at([s[0]+scale*u[0],s[1]+scale*u[1]]);
      return segment(at(s),foot,C.gold,2)+line(...P,...foot,{color:C.blue,dash:'4 3',width:1.6});
    }).join(''):'';
    return form+color+projections+(step>1?[D,E,F].map(x=>pen(x,P,t)).join(''):'')+
      [[A,'A',0,-7],[B,'B',-10,13],[C1,'C',11,13],[D,'D',6,15],[E,'E',11,-5],[F,'F',-13,-6],[P,'P',11,-13]]
        .filter((_,i)=>i<6||step>1).map(([p,k,x,y])=>dot(...p,3)+text(p[0]+x,p[1]+y,k,{size:15})).join('');
  }
  function equalDirectionAngles(step,t,locale){
    const title=label(250,31,vectorsLabels[locale][step-1]),art=equilateralDraw(step,t);
    if(step===1)return marker('equilateral-given-points',title+art+
      formula(355,73,['D = (7,0)'],part(t,0,.43),21)+formula(355,135,['E = (40,15√3)'],part(t,.31,.78),20)+
      formula(356,222,['F = (', ['15','2'],', ',['15√3','2'],')'],part(t,.63,1),19));
    if(step===2)return marker('equilateral-project-equal-angles',title+art+
      formula(356,85,['(P−E) · u₁ = h₁ cot θ'],part(t,0,.59),20)+
      formula(355,191,['h₁ + h₂ + h₃ = ',['55√3','2']],part(t,.46,1),20));
    if(step===3)return marker('equilateral-cancel-three-projections',title+art+
      formula(357,75,['u₁ + u₂ + u₃ = 0'],part(t,0,.52),22)+
      formula(356,183,[['55√3','2'],' cot θ = ',['11','2']],part(t,.42,1),22));
    return marker('equilateral-tangent-square',title+art+
      formula(355,87,['cot θ = ',['1','5√3']],part(t,0,.56),23)+
      formula(356,201,['tan² θ = 75'],part(t,.45,1),27));
  }

  const volumeLabels=[
    ['마름모 대각선에서 모서리 길이','내적의 부호에 따른 두 입체','행렬식으로 부피 제곱 비교','부피의 비'],
    ['Find edge lengths from the diagonals','Two solids from the dot-product signs','Compare squared volumes','Ratio of the volumes'],
    ['由菱形对角线求棱长','内积符号给出两种立体','用行列式比较体积平方','体积之比']
  ];
  function solidProjection(cx,cy,scale,sign,highlight,t){
    const z=Math.sqrt(13),a=2.5/z,b=Math.sqrt(13-a*a),c=(sign*2.5-a*a)/b,d=Math.sqrt(13-a*a-c*c);
    const u=[z,0,0],v=[a,b,0],w=[a,c,d];
    const project=([x,y,h])=>[cx+scale*(x-.68*y),cy+scale*(.28*x+.43*y-h)];
    const at=([i,j,k])=>project(u.map((val,n)=>i*val+j*v[n]+k*w[n]));
    const verts=[0,1].flatMap(i=>[0,1].flatMap(j=>[0,1].map(k=>[i,j,k])));
    const mesh=verts.flatMap((q,i)=>verts.slice(i+1).filter(p=>q.filter((x,n)=>x!==p[n]).length===1)
      .map(p=>segment(at(q),at(p),C.ink,1.55))).join('');
    return mesh+(highlight?pen(at([0,0,0]),at([1,1,0]),t,C.blue)+pen(at([1,0,0]),at([0,1,0]),t,C.gold):'');
  }
  function gramVolumes(step,t,locale){
    const title=label(250,31,volumeLabels[locale][step-1]);
    if(step===1)return marker('volumes-face-diagonals',title+solidProjection(110,164,21,1,true,t)+
      formula(354,88,['|u + v|²,  |u − v|²'],part(t,0,.42),22)+
      formula(354,146,['21 + 31 = 52'],part(t,.30,.75),22)+
      formula(354,218,['|u|² = |v|² = 13'],part(t,.62,1),21));
    if(step===2)return marker('volumes-dot-product-signs',title+
      solidProjection(105,149,20,1,false,t)+solidProjection(345,149,20,-1,false,t)+
      formula(250,229,['u · v = ±', ['5','2']],t,25));
    if(step===3)return marker('volumes-gram-determinant',title+
      formula(250,69,['V² = det G'],part(t,0,.34),23)+
      formula(250,115,['13³ − 3·13(',['5','2'],')² ± 2(',['5','2'],')³'],part(t,.25,.75),23)+
      table([['sgn','+','−'],['V²',[['7938','4']],[['7688','4']]]],{left:52,w:132,top:154,h:44,active:i=>i===1}));
    return marker('volumes-ratio-final',title+
      formula(250,108,['√(', ['7938','7688'], ') = ', ['63','62']],part(t,0,.59),26)+
      formula(250,209,['63 + 62 = 125'],part(t,.48,1),26));
  }

  const clockLabels=[
    ['두 바늘의 위치를 좌표로 표시','윗줄로 나가는 칸의 규칙','12번 움직이면 바뀌는 행','한 바퀴를 만드는 선택들'],
    ['Represent the two hands by coordinates','Track the exits to the next row','The row changes after twelve moves','Choices that make one full cycle'],
    ['用坐标表示两个指针的位置','找出通往下一行的格子','走十二步后行数的变化','形成一个完整回路的选法']
  ];
  function clockGrid(step,t){
    const chosen=[0,3,5,8,10],N=12,cell=13,left=54,top=59;
    const point=(i,j)=>[left+(i+.5)*cell,top+(N-j-.5)*cell];
    const grid=Array.from({length:N},(_,j)=>Array.from({length:N},(_,i)=>{
      const active=step>1&&chosen.includes((i+j)%N);
      return rect(left+i*cell,top+(N-j-1)*cell,cell,cell,{fill:active?C.light:C.paper,stroke:C.line,width:.6});
    }).join('')).join('');
    if(step===1)return grid+dot(...point(4,4),3)+pen(point(4,4),point(4,5),t)+pen(point(4,4),point(5,4),t,C.blue);
    return grid+chosen.map(i=>{
      const from=point(i,0),to=point(i,1);
      return pen(from,to,t)+dot(...from,2.8)+dot(...point((i+11)%N,1),2.4,{fill:C.blue});
    }).join('');
  }
  function clockCycle(step,t,locale){
    const title=label(250,31,clockLabels[locale][step-1]);
    if(step===1)return marker('clock-grid-state-moves',title+clockGrid(step,t)+
      formula(358,89,['(i,j) → (i+1,j)'],part(t,0,.50),21)+
      formula(358,147,['(i,j) → (i,j+1)'],part(t,.34,.79),21)+
      formula(357,222,['12 × 12 = 144'],part(t,.67,1),22));
    if(step===2)return marker('clock-row-exits-shift',title+clockGrid(step,t)+
      formula(349,89,['Sⱼ₋₁ = Sⱼ + 1'],part(t,0,.51),23)+
      formula(347,190,['i + j ∈ S₀'],part(t,.43,1),24));
    if(step===3)return marker('clock-twelve-step-row-jump',title+
      table([['j','0','5','10','3','8','1','6','11','4','9','2','7','0']],
        {left:21,w:32.5,top:68,h:46,active:(_,j)=>j===1||j===13})+
      formula(250,167,['j → j + c  (mod 12)'],part(t,0,.56),23)+
      formula(250,230,['gcd(c,12) = 1'],part(t,.46,1),26));
    return marker('clock-count-coprime-exit-sets',title+
      table([['c','1','5','7','11'],['N','12','792','792','12']],{left:45,w:82,active:i=>i===1})+
      formula(250,191,['Σ C(12,c) = 1608'],part(t,0,.54),23)+
      formula(250,236,['1608 ≡ 608  (mod 1000)'],part(t,.48,1),20));
  }

  const complexLabels=[
    ['정수 좌표와 소수 p','삼각형이 되는 조건','작은 범위의 정수 쌍만 남기기','조건을 만족하는 후보 확인','가장 큰 소수의 삼각형'],
    ['Integer coordinates and prime p','Triangle conditions','Limit the integer search','Test the remaining candidates','Triangle for the largest prime'],
    ['整数坐标与素数 p','能构成三角形的条件','缩小整数对的范围','核对剩下的候选值','最大素数对应的三角形']
  ];
  function complexPrime(step,t,locale){
    const title=label(250,31,complexLabels[locale][step-1]);
    if(step===1)return marker('prime-triangle-complex-norm',title+
      formula(250,78,['z = a + bi'],part(t,0,.39),26)+
      formula(250,142,['p = a² + b² < 1000'],part(t,.29,.74),24)+
      formula(250,218,['a ≤ 31,   b ≤ 21'],part(t,.61,1),25));
    if(step===2)return marker('prime-triangle-use-sum-and-difference',title+
      formula(250,72,['u + v = (a−b)(p+4ab)'],part(t,0,.40),23)+
      formula(250,135,['u − v = (a+b)(p−4ab)'],part(t,.31,.74),23)+
      formula(250,215,['(a+b)|p−4ab| < p'],part(t,.62,1),24));
    if(step===3)return marker('prime-triangle-finite-bound',title+
      formula(250,73,['f(a) = a² + b² − 4ab'],part(t,0,.42),23)+
      formula(250,136,['|f(a)| < √p < 32'],part(t,.31,.77),24)+
      formula(250,217,['1 ≤ b ≤ 8'],part(t,.63,1),25));
    if(step===4)return marker('prime-triangle-candidate-table',title+
      table([['b','1','2','3','4','5','6','7','8'],['a','4','7','12','15','18','23','26','29'],
        ['p','17','53','153','241','349','565','725','905']],{left:36,w:47.5,top:56,h:44,active:(i,j)=>i>0&&j===5})+
      formula(250,226,['17, 53, 241, 349'],t,23));
    const u=4482,v=4735,p=349,scale=.035;
    const x=(p*p+u*u-v*v)/(2*p),y=Math.sqrt(u*u-x*x);
    const A=[178,219],B=[178+scale*p,219],P=[178+scale*x,219-scale*y];
    return marker('prime-triangle-verify-attainment',title+
      segment(A,B,C.ink,2)+pen(A,P,t)+pen(B,P,t)+
      text(184,243,'349',{size:16})+text(94,178,'4482',{size:15,color:C.teal})+text(176,158,'4735',{size:15,color:C.teal})+
      formula(357,97,['z = 18 + 5i'],part(t,0,.58),23)+
      formula(356,193,['4735 − 4482 = 253 < 349'],part(t,.46,1),19));
  }

  const scenes={1:pairedSeats,2:logarithmBase,3:crossingLines,4:factorialSquare,5:inscribedSquare,
    6:cardExpectation,7:distinctRemainders,8:incircleRhombus,9:cubicRoots,10:floorSums,11:consecutiveSets,
    12:equalDirectionAngles,13:gramVolumes,14:clockCycle,15:complexPrime};
  for(const [n,count] of [[1,3],[2,3],[3,3],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],[13,4],[14,4],[15,5]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEI2023=Object.freeze(scenes);
})();
