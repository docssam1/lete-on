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

  const factorLabels=[
    ['소인수의 거듭제곱으로 쓰기','두 지수의 범위 구하기','두 선택의 수를 곱하기'],
    ['Write the prime factorization','Bound the two exponents','Multiply the two numbers of choices'],
    ['写成质因数的幂','确定两个指数的范围','把两种选择数相乘']
  ];
  function exponentPairs(step,t,locale){
    const h=title(factorLabels[locale][step-1]);
    if(step===1)return marker('factor-pairs-factor-the-power',h+
      formula(250,89,['20²⁰=2⁴⁰·5²⁰'],part(t,0,.56),26)+
      formula(250,189,['m=2ᵃ·5ᵇ'],part(t,.44,1),27));
    if(step===2)return marker('factor-pairs-nonnegative-exponents',h+
      formula(250,85,['n=2⁴⁰⁻²ᵃ·5²⁰⁻²ᵇ'],part(t,0,.52),25)+
      table([['a','0…20'],['b','0…10']],110,132,140,45,(i,j)=>j===1));
    return marker('factor-pairs-multiply-choice-counts',h+
      formula(250,133,['21·11=231'],t,30));
  }

  const slopeLabels=[
    ['기울기 1/2인 경계선','오른쪽에서 직선 위의 넓이','왼쪽 아래 넓이와 합치기'],
    ['Draw the line of slope one-half','Find the area above it on the right','Add the area below it on the left'],
    ['画出斜率为二分之一的界线','求右侧直线上方的面积','加上左侧直线下方的面积']
  ];
  function squareSlopeProbability(step,t,locale){
    const h=title(slopeLabels[locale][step-1]),at=([x,y])=>[48+174*x,228-174*y];
    const shape=p=>'<polygon points="'+p.map(v=>at(v).join(',')).join(' ')+'" fill="'+C.light+'"/>';
    const O=[0,0],Q=[5/8,3/8],B=[1,0],D=[1,1],E=[0,1];
    const right=shape([Q,[1,9/16],D,[5/8,1]]),left=shape([O,[5/8,0],Q,[0,1/16]]);
    const shapeBox=[O,B,D,E].map((p,i)=>segment(at(p),at([O,B,D,E][(i+1)%4]),C.muted)).join('');
    const fig=h+(step>1?right:'')+(step===3?left:'')+shapeBox+
      segment(at([5/8,0]),at([5/8,1]),C.line)+
      pen(at([0,1/16]),at([1,9/16]),t)+node(...at(Q),'Q',-12,-10);
    if(step===1)return marker('slope-area-boundary-through-fixed-point',fig+
      formula(365,90,['Q=(',['5','8'],', ',['3','8'],')'],part(t,0,.54),21)+
      formula(365,190,['y=', ['x','2'],'+', ['1','16']],part(t,.42,1),23));
    if(step===2)return marker('slope-area-right-hand-trapezoid',fig+
      formula(366,91,[['3','8'],'(',['5','8'],'+', ['7','16'],') ÷ 2'],part(t,0,.60),20)+
      formula(366,191,['= ',['51','256']],part(t,.45,1),24));
    return marker('slope-area-add-two-trapezoids',fig+
      formula(365,76,[['5','8'],'(',['1','16'],'+', ['3','8'],') ÷ 2'],part(t,0,.39),19)+
      formula(365,149,[['51','256'],'+', ['35','256'],' = ',['43','128']],part(t,.27,.72),19)+
      formula(365,222,['43+128=171'],part(t,.57,1),22));
  }

  const logLabels=[
    ['밑 변환 공식 적용','같은 로그 인수 약분','정의역에서 해 확인'],
    ['Apply change of base','Cancel the common logarithmic factor','Check the solution in the domain'],
    ['使用换底公式','约去相同的对数因数','检查解的取值范围']
  ];
  function logEquation(step,t,locale){
    const h=title(logLabels[locale][step-1]);
    if(step===1)return marker('two-logs-change-base',h+
      formula(250,126,[['20 log 3','x log 2'],' = ',['2020 log 3','(x+3)log 2']],t,26));
    if(step===2)return marker('two-logs-clear-denominators',h+
      formula(250,85,[['20','x'],' = ',['2020','x+3']],part(t,0,.59),27)+
      formula(250,200,['2000x=60'],part(t,.43,1),26));
    return marker('two-logs-valid-solution',h+
      formula(250,90,['x=', ['3','100'],', x≠0,−3'],part(t,0,.57),25)+
      formula(250,197,['3+100=103'],part(t,.45,1),27));
  }

  const rotationLabels=[
    ['대응하는 변의 방향 비교','중심을 기준으로 벡터 회전','중심의 좌표와 합 구하기'],
    ['Compare the two side directions','Rotate the vector from the center','Find the center and the sum'],
    ['比较对应边的方向','旋转从中心出发的向量','求旋转中心与数值之和']
  ];
  function findRotationCenter(step,t,locale){
    const h=title(rotationLabels[locale][step-1]);
    const A=[0,0],B=[0,12],D=[16,0],P=[24,18],Q=[36,18],R=[24,2],O=[21,-3];
    const at=([x,y])=>[47+5.9*x,213-5.9*y];
    const triangle=(a,b,c,ink)=>segment(at(a),at(b),ink)+segment(at(b),at(c),ink)+segment(at(c),at(a),ink);
    const fig=h+triangle(A,B,D,C.teal)+triangle(P,Q,R,C.gold)+
      [[A,'A',-9,15],[B,'B',-9,-8],[P,'A′',-7,-11],[Q,'B′',9,-7],[O,'O',0,16]]
        .map(([p,n,x,y])=>node(...at(p),n,x,y)).join('');
    if(step===1)return marker('rotation-compare-directed-sides',fig+pen(at(A),at(B),t)+pen(at(P),at(Q),t,C.gold)+
      formula(369,92,['(0,12) → (12,0)'],part(t,0,.58),20)+formula(370,187,['90°'],part(t,.46,1),28));
    if(step===2)return marker('rotation-transform-center-relative-vector',fig+pen(at(O),at(A),t)+pen(at(O),at(P),t,C.gold)+
      formula(369,88,['(−x,−y)'],part(t,0,.50),23)+formula(370,182,['→ (−y,x)'],part(t,.39,1),23));
    return marker('rotation-solve-for-center-coordinates',fig+
      formula(372,79,['x−y=24, x+y=18'],part(t,0,.41),18)+formula(372,148,['(x,y)=(21,−3)'],part(t,.29,.72),20)+
      formula(372,221,['90+21−3=108'],part(t,.59,1),20));
  }

  const digitLabels=[
    ['16진법에서 처음 나오는 문자','8진법의 자릿수 합을 10으로','4진법에서 가장 작은 수 만들기','1000으로 나눈 나머지']
    ,['Find the first hexadecimal letter','Reach an octal digit sum of 10','Build the smallest base-four number','Find the remainder modulo 1000']
    ,['找第一个十六进制字母','使八进制数字和达到 10','构造最小的四进制数','求除以 1000 的余数']
  ];
  function smallestDigitSums(step,t,locale){
    const h=title(digitLabels[locale][step-1]);
    if(step===1)return marker('digit-sums-hexadecimal-first-letter',h+
      table([['g(n)','8','9','10'],['16','8','9','A']],55,60,97,49,(i,j)=>j===3)+
      formula(250,221,['g(n) ≥ 10'],t,26));
    if(step===2)return marker('digit-sums-octal-minimum-for-ten',h+
      table([['17₈','27₈','37₈'],['8','9','10']],64,59,124,47,(i,j)=>j===2)+
      formula(250,221,['37₈ = 31'],t,26));
    if(step===3)return marker('digit-sums-minimal-base-four-digits',h+
      table([['1','3','3','3','3','3','3','3','3','3','3']],35,73,39,43,(i,j)=>j===0)+
      formula(250,164,['1 + 10·3 = 31'],part(t,0,.60),22)+
      formula(250,228,['N = 2·4¹⁰−1'],part(t,.46,1),24));
    return marker('digit-sums-reduce-modulo-1000',h+
      formula(250,88,['4⁵ ≡ 24 (mod 1000)'],part(t,0,.57),25)+
      formula(250,184,['2·24²−1 ≡ 151 (mod 1000)'],part(t,.41,1),24));
  }

  const lynessLabels=[
    ['5를 곱해 점화식 정리','세 항을 순서대로 계산','처음 두 항으로 돌아오는지 확인','2020번째 항과 분수']
    ,['Multiply by 5 to simplify the recurrence','Calculate the next three terms','Check when the first two terms return','Find the term at position 2020']
    ,['乘以 5 化简递推式','依次计算后面三项','检查首两项何时重现','求第 2020 项']
  ];
  function periodFive(step,t,locale){
    const h=title(lynessLabels[locale][step-1]);
    if(step===1)return marker('period-five-normalize-the-recurrence',h+
      formula(250,83,['uₙ=5tₙ'],part(t,0,.4),28)+
      formula(250,149,['uₙ = ',['uₙ₋₁+1','uₙ₋₂']],part(t,.25,.74),25)+
      formula(250,226,['a=100, b=105'],part(t,.57,1),24));
    if(step===2)return marker('period-five-next-three-terms',h+
      formula(250,74,['u₃ = ',['b+1','a']],part(t,0,.37),23)+
      formula(250,144,['u₄ = ',['a+b+1','ab']],part(t,.28,.73),25)+
      formula(250,218,['u₅ = ',['a+1','b']],part(t,.59,1),25));
    if(step===3)return marker('period-five-original-pair-reappears',h+
      table([['1','2','3','4','5','6','7'],['a','b','u₃','u₄','u₅','a','b']],39,66,60,46,(i,j)=>j<2||j>4)+
      formula(250,218,['(u₆,u₇)=(u₁,u₂)'],t,25));
    return marker('period-five-evaluate-target-position',h+
      formula(250,74,['2020 ≡ 0 (mod 5)'],part(t,0,.40),24)+
      formula(250,146,['t₂₀₂₀ = ',['101','525']],part(t,.28,.73),25)+
      formula(250,226,['101+525=626'],part(t,.61,1),24));
  }

  const coneLabels=[
    ['두 원뿔의 축이 만나는 단면','중심이 옆면에서 떨어질 거리','원점에서 최댓값에 닿는지 확인','반지름의 제곱 구하기']
    ,['Draw the cross-section through both axes','Bound the center-to-side distances','Check that the origin attains the bound','Square the largest radius']
    ,['画出经过两条轴的截面','限制球心到侧面的距离','检查原点能否取到上界','求最大半径的平方']
  ];
  function intersectingCones(step,t,locale){
    const h=title(coneLabels[locale][step-1]);
    const p=([x,y])=>[126+19*x,158-19*y],O=[0,0];
    const xCone=[[5,0],[-3,3],[-3,-3]],yCone=[[0,5],[-3,-3],[3,-3]];
    const outline=(vertices,color)=>vertices.map((v,i)=>segment(p(v),p(vertices[(i+1)%3]),color)).join('');
    const fig=h+outline(xCone,C.teal)+outline(yCone,C.gold)+
      segment(p([-3.5,0]),p([5.5,0]),C.line)+segment(p([0,-3.5]),p([0,5.6]),C.line)+node(...p(O),'O',10,15);
    if(step===1)return marker('cone-cross-section-perpendicular-axes',fig+pen(p([5,0]),p([-3,3]),t)+
      node(...p([5,0]),'(5,0)',15,15)+node(...p([-3,3]),'(−3,3)',1,-10)+
      formula(371,136,['3x+8y=15'],t,23));
    if(step===2)return marker('cone-distance-from-supporting-planes',fig+pen(p([5,0]),p([-3,3]),t)+pen(p([0,5]),p([3,-3]),t,C.gold)+
      formula(364,94,['3u+8|v|≤15−√73r'],part(t,0,.60),18)+
      formula(364,185,['3v+8|u|≤15−√73r'],part(t,.45,1),18));
    if(step===3){
      const r=15/Math.sqrt(73),foot=[45/73,120/73];
      return marker('cone-center-origin-attains-bound',fig+dot(...p(O),19*r,{fill:'none',stroke:C.ink})+
        pen(p(O),p(foot),t)+formula(370,89,['r ≤ ',['15','√73']],part(t,0,.6),24)+
        formula(370,188,['r < 3'],part(t,.44,1),25));
    }
    return marker('cone-square-maximum-radius',h+
      formula(250,88,['r² = ',['225','73']],part(t,0,.51),27)+
      formula(250,190,['225+73=298'],part(t,.4,1),26));
  }

  const zeroLabels=[
    ['절댓값에서 양쪽 영점 찾기','간격이 2인 수직선','영점의 개수와 평균','500000을 처음 넘는 항']
    ,['Reflect each nonnegative zero','See the spacing on a number line','Use the count and mean of the zeros','Find the first sum above 500000']
    ,['把非负零点在两侧对称放置','观察零点之间的间隔','用零点个数与平均值求和','找第一次超过 500000 的项']
  ];
  function absoluteRecursionZeros(step,t,locale){
    const h=title(zeroLabels[locale][step-1]);
    if(step===1)return marker('zeros-absolute-reflection-pairs',h+
      segment([48,112],[455,112],C.muted)+pen([250,112],[117,112],t)+pen([250,112],[383,112],t,C.gold)+
      node(117,112,'n−z',0,25)+node(250,112,'n',0,25)+node(383,112,'n+z',0,25)+
      formula(250,220,['|x−n| = z'],t,27));
    if(step===2){
      const dots=Array.from({length:7},(_,i)=>node(58+i*64,110,String(-2+2*i),0,24)).join('');
      return marker('zeros-progression-of-step-two',h+
        segment([43,110],[459,110],C.muted)+dots+
        formula(250,220,['n=4: −2,0,2,4,6,8,10'],t,22));
    }
    if(step===3)return marker('zeros-count-times-mean',h+
      formula(250,91,['Tₙ₋₁+1'],part(t,0,.53),27)+
      formula(250,187,['Sₙ = n(Tₙ₋₁+1)'],part(t,.42,1),27));
    return marker('zeros-first-sum-over-threshold',h+
      formula(250,81,['S₁₀₀=495100 ≤ 500000'],part(t,0,.43),24)+
      formula(250,151,['S₁₀₁=510151 > 500000'],part(t,.29,.75),24)+
      formula(250,228,['n=101'],part(t,.6,1),27));
  }

  const seatsLabels=[
    ['처음에 이웃했던 다섯 짝','이어진 사람들을 한 덩어리로','포함배제에 넣을 수를 세기','다섯 금지 조건을 모두 피하는 배치']
    ,['Mark the five original adjacent pairs','Treat linked people as one block','Count intersections for inclusion–exclusion','Avoid all five original adjacencies']
    ,['标出原来相邻的五对','将相连的人视为一个整体','数容斥原理中各项','避开原来的五种相邻']
  ];
  function avoidSeatAdjacency(step,t,locale){
    const h=title(seatsLabels[locale][step-1]);
    const seats=Array.from({length:6},(_,i)=>[55+i*78,122]);
    const lineOfSeats=seats.map((p,i)=>node(...p,String(i+1),0,27)).join('');
    if(step===1)return marker('seats-original-adjacent-pairs',h+lineOfSeats+
      seats.slice(0,-1).map((p,i)=>pen(p,seats[i+1],t,i%2?C.gold:C.teal)).join('')+
      formula(250,215,['(1,2),(2,3),…,(5,6)'],t,24));
    if(step===2)return marker('seats-connected-blocks-and-orders',h+
      rect(39,93,188,83,{fill:C.light,stroke:C.line})+lineOfSeats+
      pen(seats[0],seats[1],t)+pen(seats[1],seats[2],t)+
      formula(250,224,['2ʳ(6−k)!'],t,25));
    if(step===3)return marker('seats-count-required-adjacencies',h+
      table([['k','0','1','2','3','4','5'],['#','720','1200','768','228','32','2']],
        40,68,60,49,(i,j)=>i===1&&j%2===0)+
      formula(250,217,['+, −, +, −, +, −'],t,24));
    return marker('seats-inclusion-exclusion-total',h+
      formula(250,97,['720−1200+768−228+32−2'],part(t,0,.6),24)+
      formula(250,193,['= 90'],part(t,.46,1),30));
  }

  const cubesLabels=[
    ['세제곱의 합과 나머지','n+5의 약수 조건','원래 식에서 나머지 검산','되는 두 값을 더하기']
    ,['Use the square of the triangular number','Restrict the divisors of 332','Check the original remainders','Add the two valid values']
    ,['用三角数的平方表示立方和','确定 332 的候选因数','核对原式的余数','把两个可行值相加']
  ];
  function cubesRemainder(step,t,locale){
    const h=title(cubesLabels[locale][step-1]);
    if(step===1)return marker('cube-sum-triangular-square',h+
      formula(250,82,['1³+⋯+n³=K²'],part(t,0,.42),25)+
      formula(250,150,['2K=n(n+1)'],part(t,.30,.73),25)+
      formula(250,224,['2K≡20 (mod n+5)'],part(t,.60,1),24));
    if(step===2)return marker('cube-sum-divisor-of-332',h+
      formula(250,87,['4K²≡400'],part(t,0,.50),26)+
      formula(250,183,['n+5 | 400−68=332'],part(t,.39,1),24));
    if(step===3)return marker('cube-sum-check-unscaled-remainders',h+
      table([['n+5','83','166','332'],['n','78','161','327'],['K² mod (n+5)','17','17','100']],
        38,58,108,48,(i,j)=>i===2&&(j===1||j===2))+
      formula(250,231,['K² ≡ 17 (mod n+5)'],t,22));
    return marker('cube-sum-two-valid-n-values',h+
      formula(250,138,['78+161=239'],t,30));
  }

  const pairRootLabels=[
    ['두 합씩 공유하는 세 근','x의 계수와 상수항 비교','남은 근을 얻도록 두 식 빼기','R(0)을 계산하고 분자·분모 더하기']
    ,['Label the three shared roots','Compare the linear and constant terms','Subtract to find the remaining root','Evaluate R(0) and add its parts']
    ,['标记三个公共根','比较一次项和常数项','两式相减求剩下的根','求 R(0) 再把分子与分母相加']
  ];
  function threeSharedRoots(step,t,locale){
    const h=title(pairRootLabels[locale][step-1]);
    if(step===1)return marker('shared-roots-map-each-polynomial-sum',h+
      table([['P+Q','a','b'],['P+R','a','c'],['Q+R','b','c']],61,53,126,44,(i,j)=>j>0)+
      formula(250,225,['2(x−a)(x−b)'],t,25));
    if(step===2)return marker('shared-roots-compare-sum-and-product',h+
      formula(250,79,['(P+Q)+(P+R)−(Q+R)=2P'],part(t,0,.42),20)+
      formula(250,150,['−4a=−6  ⇒  a=', ['3','2']],part(t,.29,.72),23)+
      formula(250,223,['2ab=−5  ⇒  b=−', ['5','3']],part(t,.62,1),23));
    if(step===3)return marker('shared-roots-eliminate-the-unknown-constant',h+
      formula(250,84,['2ac=s−7, 2bc=s+2'],part(t,0,.58),24)+
      formula(250,186,['c=−', ['27','19']],part(t,.40,1),26));
    return marker('shared-roots-compute-r-zero',h+
      formula(250,90,['R(0)=', ['52','19']],part(t,0,.57),27)+
      formula(250,199,['52+19=71'],part(t,.45,1),26));
  }

  const gridLabels=[
    ['세 칸의 위치를 잡기','몫과 나머지로 행·열 찾기','1099번 칸에 직선이 지나는지 확인','행 개수에 따라 가능한 열 개수 세기']
    ,['Locate the three squares','Find rows and columns by division','Check if the line enters square 1099','Count the possible columns for each row count']
    ,['定位三个方格','由商与余数确定行列','检查直线是否穿过第 1099 格','按行数统计可行列数']
  ];
  function lineCrossesSquare(step,t,locale){
    const h=title(gridLabels[locale][step-1]);
    const at=([x,y])=>[40+226*x/667,68+43*y];
    const A=at([199.5,.5]),B=at([665.5,2.5]);
    const box=rect(40,68,226,129,{fill:'none',stroke:C.line})+
      segment(at([0,1]),at([667,1]),C.muted)+segment(at([0,2]),at([667,2]),C.muted);
    const example=h+box+pen(A,B,t)+node(...A,'200',0,-10)+node(...B,'2000',12,-10);
    if(step===1)return marker('numbered-grid-centers-in-top-and-bottom-rows',example+
      formula(373,84,['(199.5,0.5)'],part(t,0,.57),20)+
      formula(373,192,['((1999 mod n)+.5,m−.5)'],part(t,.43,1),14));
    if(step===2)return marker('numbered-grid-row-and-column-from-division',example+
      formula(374,85,['m=⌊1999/n⌋+1'],part(t,0,.55),19)+
      formula(374,193,['1098 = qn+r'],part(t,.41,1),21));
    if(step===3){
      const axis=segment([43,129],[461,129],C.muted);
      return marker('numbered-grid-overlap-the-open-column-interval',h+axis+
        pen([83,129],[418,129],t)+segment([231,129],[281,129],C.gold,5)+
        node(83,129,'316',0,24)+node(231,129,'431',0,-12)+node(281,129,'432',0,-12)+node(418,129,'549',0,24)+
        formula(250,220,['n=667, m=3'],t,23));
    }
    return marker('numbered-grid-valid-counts-by-rows',h+
      table([['m','n','×','#'],['3','667–999','899,901','165'],['5','401–499','449,451','48'],
             ['7','287–333','299,301','22'],['9','223–249','225','13']],46,43,102,32,(i,j)=>i>0&&j===3)+
      formula(250,230,['165+48+22+13=248'],t,22));
  }

  const pentagonLabels=[
    ['변 길이를 두 접선의 합으로','반지름과 외각 절반의 관계','반지름이 4인 경우 각도 확인','반둘레와 반지름으로 넓이 계산']
    ,['Split each side into tangent lengths','Relate the radius to half an exterior angle','Check the angle sum when the radius is 4','Multiply the radius by the semiperimeter']
    ,['把每条边分成两段切线','联系半径与半外角','检查半径为 4 时的角度和','半径乘以半周长']
  ];
  function tangentPentagon(step,t,locale){
    const h=title(pentagonLabels[locale][step-1]),lengths=[3,2,4,2,4],r=4;
    const at=([x,y])=>[149+14*x,143-14*y];
    const sinePoint=(length,angle)=>[length*Math.cos(angle),length*Math.sin(angle)];
    let normal=0;
    const contacts=[],vertices=[];
    for(const length of lengths){
      const half=Math.atan(length/r);
      contacts.push(sinePoint(r,normal));
      vertices.push(sinePoint(r/Math.cos(half),normal+half));
      normal+=2*half;
    }
    const sides=vertices.map((v,i)=>segment(at(v),at(vertices[(i+1)%5]),C.ink)).join('');
    const labels=vertices.map((v,i)=>node(...at(v),['A','B','C','D','E'][i],0,v[1]>=0?-9:15)).join('');
    const curve=dot(...at([0,0]),14*r,{fill:'none',stroke:C.line});
    const fig=h+curve+sides+labels;
    if(step===1)return marker('pentagon-tangent-lengths-by-side-sums',fig+
      contacts.map(p=>dot(...at(p),3,{fill:C.gold})).join('')+
      formula(375,83,['a+b=5, b+c=6'],part(t,0,.45),18)+
      formula(375,146,['c+d=6, d+e=6'],part(t,.28,.72),18)+
      formula(375,220,['(3,2,4,2,4)'],part(t,.6,1),23));
    if(step===2)return marker('pentagon-half-exterior-tangent-identity',fig+
      pen(at([0,0]),at(contacts[0]),t)+pen(at(contacts[0]),at(vertices[0]),t,C.gold)+
      pen(at(vertices[0]),at([0,0]),t)+
      formula(375,87,['tan φ = ',['a','r']],part(t,0,.61),23)+
      formula(375,186,['∑ φ = 180°'],part(t,.47,1),22));
    if(step===3)return marker('pentagon-two-pairs-of-complementary-angles',fig+
      formula(375,81,['45°+45°'],part(t,0,.37),24)+
      formula(375,150,['2 arctan(',['1','2'],') + arctan(',['3','4'],')'],part(t,.28,.73),15)+
      formula(375,223,['90°+90°=180°'],part(t,.61,1),21));
    return marker('pentagon-area-from-inradius',fig+
      formula(375,86,['s = 15, r = 4'],part(t,0,.57),22)+
      formula(375,191,['K = rs = 60'],part(t,.43,1),23));
  }

  const inverseLabels=[
    ['한 구간에서 함수가 그리는 부분','세 번 역으로 찾아가기','정수부분의 범위 확인','중복을 허용한 세 수 선택']
    ,['Read the function on a single interval','Trace the three inverse steps','Check the integer-part bounds','Choose three values with repetition']
    ,['观察函数在一个区间上的图像','连续逆推三次','核对整数部分的范围','允许重复地选三个数']
  ];
  function iteratedFractionalPart(step,t,locale){
    const h=title(inverseLabels[locale][step-1]);
    if(step===1){
      const p=([x,y])=>[61+x*62,211-y*43];
      const samples=Array.from({length:17},(_,i)=>p([i/16,(2+i/16)*i/16]));
      const fig=segment(p([0,0]),p([2.8,0]),C.muted)+segment(p([0,0]),p([0,3.5]),C.muted)+
        samples.slice(1).map((v,i)=>segment(samples[i],v,C.teal)).join('')+
        dot(...p([1,3]),4,{fill:C.paper,stroke:C.teal})+
        node(...p([0,0]),'k',0,18)+text(p([1,3])[0]+18,p([1,3])[1]-7,'k+1',{size:16});
      return marker('iterated-fractional-part-one-branch-range',h+fig+
        formula(368,92,['f(k+t)=(k+t)t'],part(t,0,.54),18)+
        formula(368,184,['[0,k+1)'],part(t,.43,1),22));
    }
    if(step===2)return marker('iterated-fractional-part-inverse-chain',h+
      formula(250,82,['17 → j → k → ℓ'],part(t,0,.55),26)+
      formula(250,187,['17 ≤ j ≤ k ≤ ℓ'],part(t,.43,1),26));
    if(step===3)return marker('iterated-fractional-part-endpoint-2020',h+
      formula(250,83,['f(2020)=0'],part(t,0,.52),26)+
      formula(250,191,['17≤j≤k≤ℓ≤2019'],part(t,.4,1),25));
    return marker('iterated-fractional-part-count-repeated-choices',h+
      formula(250,80,['C(2003+3−1,3)'],part(t,0,.45),24)+
      formula(250,148,['= C(2005,3)'],part(t,.3,.74),25)+
      formula(250,225,['≡ 10 (mod 1000)'],part(t,.60,1),24));
  }

  const projectionLabels=[
    ['BC의 중점을 잡고 TM² 구하기','같은 원 위의 점과 수선','평행사변형의 두 대각선','XY² 구하기'],
    ['Use the midpoint of BC to find TM²','Use a circle to prove the perpendiculars','The two diagonals of the parallelogram','Find XY²'],
    ['由 BC 的中点求 TM²','用共圆证明两组垂直关系','平行四边形的两条对角线','求 XY²']
  ];
  function tangentProjections(step,t,locale){
    const h=title(projectionLabels[locale][step-1]);
    const B=[-11,0],M=[0,0],D=[11,0],T=[0,-Math.sqrt(135)];
    const center=[0,121/Math.sqrt(135)],radius=Math.hypot(11,center[1]);
    // A is an illustrative point on the circumcircle. X and Y are exact feet in this drawing.
    const aX=-4, A=[aX,center[1]+Math.sqrt(radius**2-aX**2)];
    const foot=(from,p,q)=>{
      const v=q.map((z,i)=>z-p[i]),k=v.reduce((value,z,i)=>value+z*(from[i]-p[i]),0)/v.reduce((value,z)=>value+z*z,0);
      return p.map((z,i)=>z+k*v[i]);
    };
    const X=foot(T,A,B),Y=foot(T,A,D);
    const scale=4.25,at=([x,y])=>[121+scale*x,184-scale*y];
    const edge=(p,q,color=C.line,width=2)=>segment(at(p),at(q),color,width);
    const draw=(p,q,progress,color)=>pen(at(p),at(q),progress,color);
    const right=(v,a,b)=>{
      const vertex=at(v),along=q=>{
        const d=at(q).map((n,i)=>n-vertex[i]),len=Math.hypot(...d);
        return d.map(n=>n*6/len);
      };
      const u=along(a),w=along(b);
      const p=vertex.map((n,i)=>n+u[i]),q=p.map((n,i)=>n+w[i]),r=vertex.map((n,i)=>n+w[i]);
      return segment(p,q,C.blue,1.35)+segment(q,r,C.blue,1.35);
    };
    const label=([p,n,x,y])=>node(...at(p),n,x,y);
    const points=[[A,'A',0,-9],[B,'B',-12,2],[D,'C',12,2],[M,'M',0,-8],[T,'T',0,15]].map(label).join('');
    const base=dot(...at(center),scale*radius,{fill:'none',stroke:C.line})+
      edge(A,B,C.ink)+edge(B,D,C.ink)+edge(D,A,C.ink)+edge(T,B,C.gold,1.6)+edge(T,D,C.gold,1.6);
    const midpoint=draw(M,T,step===1?part(t,0,.53):1,C.blue);
    if(step===1)return marker('tangent-projection-midpoint',h+base+midpoint+right(M,B,T)+points+
      formula(359,83,['BT=CT=16'],part(t,.2,.5),23)+
      formula(359,145,['BM=MC=11'],part(t,.4,.72),23)+
      formula(359,212,['TM²=16²−11²=135'],part(t,.6,1),21));

    const feet=edge(B,X,C.ink)+edge(D,Y,C.ink)+
      draw(T,X,step===2?part(t,0,.43):1,step===2?C.blue:C.teal)+
      draw(T,Y,step===2?part(t,0,.43):1,C.gold);
    const footLabels=[[X,'X',-10,13],[Y,'Y',12,14]].map(label).join('');
    if(step===2){
      const centerBT=B.map((n,i)=>(n+T[i])/2);
      const diameterCircle=dot(...at(centerBT),8*scale,{fill:'none',stroke:C.blue,width:1.4});
      return marker('tangent-projection-circle-and-perpendiculars',h+base+diameterCircle+midpoint+feet+
        draw(M,X,part(t,.33,.68),C.gold)+draw(M,Y,part(t,.52,.85),C.teal)+
        right(M,B,T)+right(X,B,T)+right(Y,D,T)+points+footLabels+
        formula(359,85,['∠BXT=∠BMT=90°'],part(t,.16,.55),20)+
        formula(359,145,['∠MXA=90°−∠BAC'],part(t,.42,.79),20)+
        formula(359,210,['MX ⟂ AC, MY ⟂ AB'],part(t,.63,1),19));
    }

    const shape=[M,X,T,Y].map(p=>at(p).join(',')).join(' ');
    const diagonal=step===3?part(t,.30,.65):1;
    const xyEnd=at(X).map((n,i)=>mix(n,at(Y)[i],diagonal));
    const markedXY=line(...at(X),...xyEnd,{color:C.blue,width:2.5,dash:'4 4'})+
      (step===4?draw(X,Y,part(t,0,.33),C.blue):'');
    const parallelogram=base+'<polygon points="'+shape+'" fill="'+C.light+'"/>'+
      feet+edge(M,X,C.gold,2.8)+edge(M,Y,C.teal,2.8)+
      draw(M,T,diagonal,C.blue)+group(markedXY,'data-diagonal="XY"')+points+footLabels;
    if(step===3)return marker('tangent-projection-parallelogram-diagonals',h+parallelogram+
      formula(361,91,['MX ∥ TY, MY ∥ TX'],part(t,0,.55),20)+
      formula(361,181,['TM²+XY²=2(TX²+TY²)'],part(t,.48,1),19));
    return marker('tangent-projection-compute-xy-square',h+parallelogram+
      formula(359,78,['D=XY²'],part(t,0,.32),21)+
      formula(359,141,['135+D=2(1143−D)'],part(t,.25,.63),20)+
      write(359,206,['D=717'],part(t,.60,.91),{size:28,color:C.teal})+
      window.GFIELDInk2023.ring(359,209,50,17,part(t,.87,1),C.gold));
  }

  const scenes={1:exponentPairs,2:squareSlopeProbability,3:logEquation,4:findRotationCenter,
    5:smallestDigitSums,6:periodFive,7:intersectingCones,8:absoluteRecursionZeros,9:avoidSeatAdjacency,
    10:cubesRemainder,11:threeSharedRoots,12:lineCrossesSquare,13:tangentPentagon,
    14:iteratedFractionalPart,15:tangentProjections};
  for(const [n,count] of [[1,3],[2,3],[3,3],[4,3],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],[13,4],[14,4],[15,4]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEII2020=Object.freeze(scenes);
})();
