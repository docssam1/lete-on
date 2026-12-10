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

  const digitSumLabels=[
    ['9가 이어진 수를 거듭제곱으로 쓰기','더한 수의 자릿값 확인','마지막 네 자리에서 빼기'],
    ['Write each run of nines as a power minus one','Read the occupied decimal places','Subtract from the last four places'],
    ['把一串 9 写成 10 的幂减 1','看清和的各个数位','从末四位进行减法']
  ];
  function addRunsOfDecimalNines(step,t,locale){
    const h=title(digitSumLabels[locale][step-1]);
    if(step===1)return marker('runs-of-nines-convert-the-summands',h+
      table([['9','99','999','⋯'],['10−1','10²−1','10³−1','⋯']],40,61,105,48,(i,j)=>i===1)+
      formula(250,220,['N=10+10²+⋯+10³²¹−321'],t,23));
    if(step===2)return marker('runs-of-nines-find-the-last-four-digits',h+
      table([['1','1','⋯','1','1','1','0']],41,76,59,68,(i,j)=>j>=3)+
      formula(250,216,['10³+10²+10=1110'],t,24));
    return marker('runs-of-nines-subtract-and-sum-digits',h+
      table([['1','⋯','1','1','1','0'],['','⋯','','3','2','1'],['1','⋯','0','7','8','9']],40,51,70,47,
        (i,j)=>i===2&&j>=2)+formula(250,229,['318+0+7+8+9=342'],t,25));
  }

  const probabilityGapLabels=[
    ['두 사람의 선택을 순서쌍으로 세기','J마다 가능한 B의 개수 구하기','해당하는 순서쌍의 비율'],
    ['Count the ordered pairs of choices','Count eligible B values for each J','Divide the favorable pairs by the total'],
    ['数出两人的有序选择','按 J 的值数出符合条件的 B','用符合条件的数对除以总数']
  ];
  function countOrderedChoicesWithGap(step,t,locale){
    const h=title(probabilityGapLabels[locale][step-1]);
    if(step===1)return marker('gap-choices-count-all-ordered-pairs',h+
      table([['J','B'],['20','19']],92,62,158,50,(i,j)=>i===1)+
      formula(250,222,['20·19=380'],t,28));
    if(step===2)return marker('gap-choices-count-each-j',h+
      table([['J','1','2','⋯','18','19','20'],['B ≥ J+2','18','17','⋯','1','0','0']],26,62,64,52,(i,j)=>i===1&&j>0&&j<5)+
      formula(250,221,['18+17+⋯+1=171'],t,26));
    return marker('gap-choices-reduce-the-probability',h+
      formula(250,105,[['171','380'],' = ',['9','20']],part(t,0,.58),31)+
      formula(250,203,['9+20=29'],part(t,.43,1),26));
  }

  const hexagonLabels=[
    ['직각삼각형 전체의 넓이','길이가 5인 변을 꼭짓점마다 표시','세 꼭짓점에서 덜어낼 넓이','육각형 넓이 구하기'],
    ['Find the area of the right triangle','Mark the sides of length five at each corner','Compute the three areas to remove','Find the area of the central hexagon'],
    ['求直角三角形的总面积','标出各顶点两条长为 5 的边','求要减去的三个角落面积','求中央六边形的面积']
  ];
  function subtractThreeTriangleCorners(step,t,locale){
    const h=title(hexagonLabels[locale][step-1]),at=([x,y])=>[49+10*x,228-11*y];
    const P=[0,15],Q=[20,0],R=[0,0],A=[4,12],B=[16,3],D=[5,0],E=[0,5],F=[0,10],C1=[15,0];
    const corners=[[P,A,F],[Q,B,C1],[R,D,E]];
    const shade=(points,fill)=>'<polygon points="'+points.map(p=>at(p).join(',')).join(' ')+'" fill="'+fill+'" opacity=".36"/>';
    const edge=(p,q,ink)=>segment(at(p),at(q),ink),label=(p,n,x=0,y=-8)=>node(...at(p),n,x,y);
    const outline=[[P,Q],[Q,R],[R,P]].map(([p,q])=>edge(p,q,C.muted)).join('');
    const fig=outline+label(P,'P')+label(Q,'Q',9,13)+label(R,'R',-8,14);
    if(step===1)return marker('hexagon-corners-total-right-triangle-area',h+shade([P,Q,R],C.teal)+fig+
      edge([0,1],[1,1],C.muted)+edge([1,1],[1,0],C.muted)+
      formula(373,83,['15²+20²=25²'],part(t,0,.52),20)+
      formula(373,183,[['15·20','2'],' = 150'],part(t,.41,1),22));
    const clipped=corners.map(points=>shade(points,C.gold)).join('')+fig+
      [[A,F],[B,C1],[D,E]].map(([p,q])=>pen(at(p),at(q),t)).join('')+
      [[A,'A',5,-7],[B,'B',10,-9],[C1,'C',7,13],[D,'D',0,14],[E,'E',-12,0],[F,'F',-12,-4]]
        .map(([p,n,x,y])=>label(p,n,x,y)).join('');
    if(step===2)return marker('hexagon-corners-use-included-angles',h+clipped+
      formula(373,80,['sin P=', ['20','25']],part(t,0,.46),21)+
      formula(373,153,['sin Q=', ['15','25']],part(t,.30,.73),21)+
      formula(373,230,['sin R=1'],part(t,.59,1),22));
    if(step===3)return marker('hexagon-corners-area-of-each-cut',h+clipped+
      formula(373,81,['P: 10'],part(t,0,.43),22)+
      formula(373,149,['Q: ', ['15','2']],part(t,.30,.74),21)+
      formula(373,223,['R: ', ['25','2']],part(t,.59,1),21));
    return marker('hexagon-corners-subtract-three-areas',h+
      shade([A,B,C1,D,E,F],C.teal)+fig+
      [[A,B],[B,C1],[C1,D],[D,E],[E,F],[F,A]].map(([p,q])=>edge(p,q,C.teal)).join('')+
      formula(373,89,['150−10−', ['15','2'],'−', ['25','2']],part(t,0,.61),20)+
      formula(373,186,['= 120'],part(t,.43,1),28));
  }

  const substitutionLabels=[
    ['경기에 있는 선수와 대기 선수 구분','교체마다 순서대로 선택','0회부터 3회까지 합산'],
    ['Track players on the field and the bench','Multiply choices in substitution order','Add the possibilities for zero to three moves'],
    ['区分场上队员和替补','按换人顺序依次相乘','把换零次到三次的情况相加']
  ];
  function countSoccerSubstitutions(step,t,locale){
    const h=title(substitutionLabels[locale][step-1]);
    const headings=[['교체','나감','들어옴'],['Move','Leaving','Entering'],['换人','离场','上场']][locale];
    if(step===1)return marker('soccer-substitutions-count-eligible-players',h+
      table([headings,['1','11','11'],['2','11','10'],['3','11','9']],55,48,130,44,(i,j)=>i>0&&j===2));
    if(step===2)return marker('soccer-substitutions-multiply-in-order',h+
      table([['1','11·11','121'],['2','121·110','13310'],['3','13310·99','1317690']],55,57,130,51,(i,j)=>j===2));
    return marker('soccer-substitutions-add-and-reduce',h+
      formula(250,89,['1+121+13310+1317690=1331122'],part(t,0,.62),23)+
      formula(250,182,['1331122 ≡ 122 (mod 1000)'],part(t,.43,1),24));
  }

  const pathsToOriginLabels=[
    ['좌표축을 만나기 전 지나는 점','대각선 이동 횟수로 분류','이동 횟수에 맞춰 확률 더하기','원점으로 가는 마지막 이동'],
    ['Find the point before the first axis hit','Group paths by the diagonal count','Weight each group by its path probability','Include the last step to the origin'],
    ['找出碰到坐标轴前的点','按斜走次数分类','按照路径步数计算概率','乘以到原点的最后一步概率']
  ];
  function firstAxisHitAtOrigin(step,t,locale){
    const h=title(pathsToOriginLabels[locale][step-1]),on=([x,y])=>[53+40*x,226-40*y];
    const grid=Array.from({length:5},(_,i)=>segment(on([0,i]),on([4,i]),C.line)+segment(on([i,0]),on([i,4]),C.line)).join('');
    const points=[[4,4],[3,3],[2,3],[1,2],[1,1]];
    const path=points.slice(1).map((p,i)=>pen(on(points[i]),on(p),part(t,i*.14,i*.14+.35))).join('');
    const fig=h+grid+path+node(...on([4,4]),'(4,4)',19,-9)+node(...on([1,1]),'(1,1)',18,16)+node(...on([0,0]),'O',-10,13);
    if(step===1)return marker('origin-path-first-hit-final-diagonal',fig+
      pen(on([1,1]),on([0,0]),part(t,.59,1),C.gold)+
      formula(368,134,['(1,1) → (0,0)'],t,21));
    if(step===2)return marker('origin-path-count-by-diagonal-steps',h+
      table([['d','0','1','2','3'],['←, ↓','3','2','1','0'],['#','20','30','12','1']],32,60,87,48,(i,j)=>i===2));
    if(step===3)return marker('origin-path-sum-weighted-lengths',h+
      formula(250,104,[['20','3⁶'],' + ',['30','3⁵'],' + ', ['12','3⁴'],' + ',['1','3³']],part(t,0,.63),27)+
      formula(250,200,['= ', ['245','3⁶']],part(t,.46,1),27));
    return marker('origin-path-include-final-one-third',fig+pen(on([1,1]),on([0,0]),t,C.gold)+
      formula(370,89,[['245','3⁶'],' · ', ['1','3'],' = ', ['245','3⁷']],part(t,0,.59),20)+
      formula(370,182,['245+7=252'],part(t,.42,1),22));
  }

  const twoRightTriangleLabels=[
    ['두 대각선과 수선의 발 표시','직각삼각형 KLN에서 높이 정리','공통 각 K를 써서 두 삼각형 비교','O에서 M까지 거리'],
    ['Mark the diagonals and perpendicular foot','Use the altitude in right triangle KLN','Compare the two triangles at angle K','Find the distance from O to M'],
    ['标出两条对角线与垂足','利用直角三角形 KLN 的斜边高','用 K 处的公共角比较两个三角形','求 O 到 M 的距离']
  ];
  function comparePerpendicularQuadrilateralTriangles(step,t,locale){
    const h=title(twoRightTriangleLabels[locale][step-1]),on=([x,y])=>[55+1.64*x,166-1.64*y];
    const K=[0,0],M=[98,0],N=[98,65],O=[8,0],len=Math.hypot(...N),e=N.map(x=>x/len);
    const F=e.map(x=>x*784/len),alt=Math.sqrt(784-(784/len)**2);
    const L=[F[0]+e[1]*alt,F[1]-e[0]*alt];
    const edge=(p,q,color)=>segment(on(p),on(q),color);
    const triangle=(p,q,r,color)=>edge(p,q,color)+edge(q,r,color)+edge(r,p,color);
    const label=(p,n,x=0,y=-8)=>node(...on(p),n,x,y);
    const outer=edge(K,L,C.muted)+edge(L,M,C.muted)+edge(M,N,C.muted)+edge(N,K,C.muted);
    const fig=h+outer+edge(K,M,C.line)+edge(L,N,C.line)+edge(L,F,C.line)+
      label(K,'K',-13,9)+label(L,'L',0,16)+label(M,'M',9,14)+label(N,'N',12,0)+label(O,'O',7,18)+label(F,'F',-9,-13);
    if(step===1)return marker('quadrilateral-altitude-locate-the-foot',fig+
      pen(on(L),on(F),t)+pen(on(K),on(N),t,C.gold)+
      formula(367,88,['LF ⟂ KN'],part(t,0,.59),24)+
      formula(367,183,['MN ⟂ KM'],part(t,.42,1),24));
    if(step===2)return marker('quadrilateral-altitude-right-triangle-product',fig+
      triangle(K,L,N,C.teal)+pen(on(L),on(F),t,C.gold)+
      formula(367,90,['KF·KN=KL²'],part(t,0,.60),22)+
      formula(367,184,['28²=784'],part(t,.43,1),24));
    if(step===3)return marker('quadrilateral-altitude-compare-other-triangles',fig+
      triangle(K,M,N,C.teal)+triangle(K,F,O,C.gold)+
      formula(363,86,[['KO','KN'],' = ', ['KF','KM']],part(t,0,.58),23)+
      formula(369,190,['KO·KM=784'],part(t,.43,1),23));
    return marker('quadrilateral-altitude-solve-the-remaining-distance',fig+
      pen(on(O),on(M),t)+formula(365,87,['KM=', ['784','8'],' = 98'],part(t,0,.60),22)+
      formula(365,188,['MO=98−8=90'],part(t,.41,1),22));
  }

  const gcdLogLabels=[
    ['로그 식에서 두 소인수 찾기','최대공약수와 최소공배수의 지수','지수 크기의 두 경우 비교','소인수의 개수를 중복해 세기'],
    ['Find the primes from the logarithm equations','Read the exponents of the gcd and lcm','Compare the two possible exponent orders','Count prime factors with multiplicity'],
    ['由对数方程确定质因数','读出最大公因数和最小公倍数的指数','比较指数大小的两种情况','把重复的质因数计入个数']
  ];
  function recoverPrimeExponentsFromLogs(step,t,locale){
    const h=title(gcdLogLabels[locale][step-1]);
    if(step===1)return marker('gcd-log-remove-logarithms',h+
      formula(250,80,['x·gcd(x,y)²=10⁶⁰'],part(t,0,.43),25)+
      formula(250,152,['y·lcm(x,y)²=10⁵⁷⁰'],part(t,.30,.73),25)+
      formula(250,230,['10=2·5'],part(t,.59,1),25));
    if(step===2)return marker('gcd-log-use-min-and-max-exponents',h+
      table([['x','y','gcd','lcm'],['a','b','min(a,b)','max(a,b)']],44,51,103,47,(i,j)=>i===1&&j>=2)+
      formula(250,179,['a+2min(a,b)=60'],part(t,0,.56),19)+
      formula(250,230,['b+2max(a,b)=570'],part(t,.40,1),19));
    if(step===3)return marker('gcd-log-eliminate-reversed-exponent-order',h+
      table([['a>b','a−b=510','a+b=210'],['a≤b','3a=60','3b=570']],48,57,134,49,(i,j)=>i===1)+
      formula(250,219,['a=20,  b=190'],t,26));
    return marker('gcd-log-count-both-primes',h+
      table([['','2','5',''],['x','20','20','40'],['y','190','190','380']],49,51,101,45,(i,j)=>j===3&&i>0)+
      formula(250,233,['3·40+2·380=880'],t,24));
  }

  const powerSumLabels=[
    ['사인과 코사인의 제곱을 변수로 정하기','거듭제곱 합의 점화식','가능한 p의 범위로 해 고르기','여섯제곱의 합 구하기'],
    ['Use the two squared trigonometric values','Build a recurrence for the power sums','Use the product bound to select p','Calculate the sixth-power sum'],
    ['把正弦与余弦的平方设为变量','建立幂和的递推式','用乘积的范围选择 p','求六次幂的和']
  ];
  function computeTrigonometricPowerSum(step,t,locale){
    const h=title(powerSumLabels[locale][step-1]);
    if(step===1)return marker('power-sum-two-squared-values',h+
      formula(250,83,['u=sin²x, v=cos²x'],part(t,0,.41),24)+
      formula(250,150,['u+v=1'],part(t,.27,.73),27)+
      formula(250,225,['0≤p=uv≤', ['1','4']],part(t,.59,1),23));
    if(step===2)return marker('power-sum-build-recurrence',h+
      formula(250,82,['Sₙ=Sₙ₋₁−pSₙ₋₂'],part(t,0,.60),26)+
      formula(250,184,['S₅=1−5p+5p²'],part(t,.43,1),26));
    if(step===3)return marker('power-sum-select-the-smaller-root',h+
      formula(250,81,['1−5p+5p²=', ['11','36']],part(t,0,.44),24)+
      formula(250,151,['p=', ['1','6'],', ',['5','6']],part(t,.30,.77),23)+
      formula(250,227,['p≤¼ ⇒ p=', ['1','6']],part(t,.61,1),23));
    return marker('power-sum-compute-sixth-value',h+
      formula(250,80,['S₆=1−6p+9p²−2p³'],part(t,0,.45),22)+
      formula(250,152,['S₆=', ['13','54']],part(t,.31,.72),24)+
      formula(250,230,['13+54=67'],part(t,.59,1),25));
  }

  const adjacentDivisorsLabels=[
    ['약수 개수의 합 7을 두 경우로 나누기','약수가 다섯 개인 수와 그 이웃','소수의 제곱 바로 앞 수','소수의 제곱 바로 뒤 수','가장 작은 여섯 수의 합'],
    ['Split the divisor-count sum of seven','Check neighbors of a fourth power','Check the integer before a prime square','Check the integer after a prime square','Add the six smallest solutions'],
    ['把因数个数和 7 分成两类','检查四次幂两侧的整数','检查质数平方前一个整数','检查质数平方后一个整数','把最小的六个解相加']
  ];
  function classifyAdjacentDivisorCounts(step,t,locale){
    const h=title(adjacentDivisorsLabels[locale][step-1]);
    if(step===1)return marker('adjacent-divisors-split-possible-counts',h+
      table([['τ(n)','2','3'],['τ(n+1)','5','4']],64,64,124,49,(i,j)=>j>0)+
      formula(250,220,['2+5=3+4=7'],t,25));
    if(step===2)return marker('adjacent-divisors-check-fourth-power-neighbors',h+
      table([['p⁴−1','p⁴','p⁴+1'],['15','16','17']],67,63,122,51,(i,j)=>i===1&&j>0)+
      formula(250,219,['n=16'],t,27));
    if(step===3)return marker('adjacent-divisors-check-square-minus-one',h+
      formula(250,80,['p²≡1 (mod 8)'],part(t,0,.45),24)+
      formula(250,149,['8 ∣ p²−1'],part(t,.30,.74),25)+
      formula(250,228,['p²−1=8 ⇒ n=8'],part(t,.60,1),25));
    if(step===4)return marker('adjacent-divisors-check-square-plus-one',h+
      table([['p','3','5','7','11','13','17','19'],['(p²+1)/2','5','13','25','61','85','145','181']],
        20,61,57,55,(i,j)=>i===1&&[1,2,4,7].includes(j))+
      formula(250,221,['n=9, 25, 121, 361'],t,24));
    return marker('adjacent-divisors-add-least-six',h+
      table([['8','9','16','25','121','361']],43,67,69,62,(i,j)=>true)+
      formula(250,217,['8+9+16+25+121+361=540'],t,24));
  }

  const repeatedRootLabels=[
    ['같은 근이 세 번씩 등장','같은 묶음과 다른 묶음에서 뽑기','계수로 근의 곱의 합 구하기','절댓값의 분자와 분모'],
    ['Each distinct root occurs three times','Choose within one group or across two','Use the coefficients to solve for the pair sum','Take the magnitude and add numerator and denominator'],
    ['每个不同的根都出现三次','从同组或两组中选根','用系数求两两乘积之和','取绝对值并加分子与分母']
  ];
  function compareCoefficientsWithTripleRoots(step,t,locale){
    const h=title(repeatedRootLabels[locale][step-1]);
    if(step===1)return marker('triple-roots-read-coefficient-first-sum',h+
      table([['z₁','z₁','z₁','⋯','zₖ','zₖ','zₖ']],33,58,62,56,(i,j)=>j!==3)+
      formula(250,178,['3Σzⱼ=−20'],part(t,0,.55),23)+
      formula(250,231,['Σzⱼ=−', ['20','3']],part(t,.42,1),22));
    if(step===2)return marker('triple-roots-count-two-types-of-pairs',h+
      table([['zⱼ·zⱼ','C(3,2)','3'],['zⱼ·zₖ','3·3','9']],55,66,130,54,(i,j)=>j===2)+
      formula(250,220,['19=3Σzⱼ²+9S'],t,25));
    if(step===3)return marker('triple-roots-rewrite-square-sum',h+
      formula(250,85,['Σzⱼ² = (−', ['20','3'],')²−2S'],part(t,0,.56),25)+
      formula(250,185,['19=', ['400','3'],' + 3S'],part(t,.42,1),25));
    return marker('triple-roots-pair-sum-magnitude',h+
      formula(250,90,['S=−', ['343','9'],', |S|=', ['343','9']],part(t,0,.59),25)+
      formula(250,187,['343+9=352'],part(t,.41,1),26));
  }

  const excircleLabels=[
    ['이등변삼각형의 반둘레와 내접원','내접하는 두 원의 반지름','두 중심 거리로 외접 조건 쓰기','밑변과 같은 두 변의 비','가장 작은 정수 변의 둘레'],
    ['Find the semiperimeter and inradius','Relate the internally tangent radii','Write the external tangency as a distance','Find the side-length ratio','Find the least integer perimeter'],
    ['求半周长与内切圆半径','联系内切的两个圆的半径','用圆心距写出外切条件','求两类边长的比','求最小的整数周长']
  ];
  function relateIsoscelesExcircleTangencies(step,t,locale){
    const hLabel=title(excircleLabels[locale][step-1]),u=1,b=9,h=Math.sqrt(b*b-u*u);
    const r=u*h/(b+u),ra=u*h/(b-u),R=r+2*ra;
    const A=[0,h],B=[-u,0],D=[u,0],I=[0,r],J=[0,-ra],T=[b,h];
    const on=([x,y])=>[72+10*x,228-10*y],edge=(p,q,color)=>segment(on(p),on(q),color);
    const circle=(p,n,col)=>'<circle cx="'+on(p)[0]+'" cy="'+on(p)[1]+'" r="'+10*n+'" fill="none" stroke="'+col+'"/>';
    const outline=edge(A,B,C.muted)+edge(B,D,C.muted)+edge(D,A,C.muted);
    const lab=(p,n,x=0,y=-9)=>node(...on(p),n,x,y);
    const fig=outline+lab(A,'A')+lab(B,'B',-13,14)+lab(D,'C',10,14);
    if(step===1)return marker('excircle-tangencies-inradius-and-height',hLabel+fig+
      circle(I,r,C.teal)+pen(on([0,0]),on(A),t,C.gold)+
      formula(360,86,['s=b+u'],part(t,0,.57),23)+
      formula(360,186,['r=', ['uh','b+u']],part(t,.42,1),25));
    if(step===2)return marker('excircle-tangencies-radius-at-internal-contact',hLabel+fig+
      circle(I,R,C.teal)+circle(J,ra,C.gold)+lab(I,'I',12,-9)+lab(J,'Iₐ',-14,5)+
      formula(360,86,['rₐ=', ['uh','b−u']],part(t,0,.57),23)+
      formula(360,187,['R=r+2rₐ'],part(t,.42,1),24));
    if(step===3)return marker('excircle-tangencies-external-center-distance',hLabel+fig+
      circle(I,R,C.teal)+circle(T,h,C.gold)+pen(on(I),on(T),t)+lab(I,'I',-12,-9)+lab(T,'Iᵦ',10,-6)+
      formula(373,88,['b²+(h−r)²=(R+h)²'],part(t,0,.56),18)+
      formula(373,185,['b²=4(r+rₐ)(h+rₐ)'],part(t,.42,1),18));
    if(step===4)return marker('excircle-tangencies-solve-side-ratio',hLabel+
      formula(250,78,['h²=b²−u²'],part(t,0,.43),26)+
      formula(250,153,['b²=', ['8ub²','b−u']],part(t,.30,.75),25)+
      formula(250,228,['b=9u'],part(t,.60,1),26));
    return marker('excircle-tangencies-minimum-integer-sides',hLabel+
      table([['BC','AB','AC'],['2u','9u','9u'],['2','9','9']],64,53,124,45,(i,j)=>i===2)+
      formula(250,226,['2+9+9=20'],t,28));
  }

  const complexAngleLabels=[
    ['f(z)에서 만나는 두 벡터','나눈 결과가 순허수가 되는 조건','실수부가 0인 x 구하기','조건에 맞는 근 고르기'],
    ['Mark the two vectors meeting at f(z)','Set the real part of their quotient to zero','Solve for the real coordinate x','Choose the root in the required form'],
    ['标出在 f(z) 处相交的向量','令向量之商的实部为零','求实部为零时的横坐标 x','选择符合要求的根']
  ];
  function perpendicularComplexIterations(step,t,locale){
    const h=title(complexAngleLabels[locale][step-1]);
    const A=[42,185],B=[174,185],D=[174,62];
    if(step===1)return marker('complex-iterations-identify-two-vectors',h+
      segment(A,D,C.line)+pen(A,B,t)+pen(B,D,t,C.gold)+
      segment([162,185],[162,173],C.muted)+segment([162,173],[174,173],C.muted)+
      node(...A,'z',0,19)+node(...B,'f(z)',0,19)+node(...D,'f(f(z))',0,-9)+
      formula(359,101,['f(z)−z'],part(t,0,.57),22)+
      formula(359,183,['= z(z−20)'],part(t,.42,1),22));
    if(step===2)return marker('complex-iterations-divide-perpendicular-vectors',h+
      formula(250,94,[['f(f(z))−f(z)','f(z)−z'],' = (z−19)(z+1)'],part(t,0,.59),24)+
      formula(250,195,['Re((z−19)(z+1))=0'],part(t,.42,1),25));
    if(step===3)return marker('complex-iterations-solve-the-real-part',h+
      formula(250,80,['z=x+11i'],part(t,0,.43),26)+
      formula(250,147,['x²−18x−140=0'],part(t,.30,.74),25)+
      formula(250,225,['x=9±√221'],part(t,.59,1),27));
    return marker('complex-iterations-select-positive-coordinate',h+
      formula(250,93,['z=9+√221+11i'],part(t,0,.60),27)+
      formula(250,185,['9+221=230'],part(t,.44,1),28));
  }

  const radicalAxisLabels=[
    ['공통현과 직선 AB의 교점','두 각을 연결해 DE 계산','삼각형 DFE에서 α의 삼각비','삼각형 ACG에서 AG 구하기','G에서 두 원의 거듭제곱 비교','B에서 E까지의 거리'],
    ['Locate where the common chord meets AB','Use the equal angles to find DE','Find the sine and cosine of α','Use triangle ACG to find AG','Compare the two circle powers at G','Find the distance from B to E'],
    ['找出公共弦与直线 AB 的交点','利用相等的角求 DE','从三角形 DFE 求 α 的正弦和余弦','用三角形 ACG 求 AG','比较 G 对两圆的点幂','求 B 到 E 的距离']
  ];
  function measureTwoIntersectingCircles(step,t,locale){
    const h=title(radicalAxisLabels[locale][step-1]),root2=Math.sqrt(2),C1=[27/8,15*Math.sqrt(7)/8];
    const G=[21/4,0],D=[G[0]+5*root2/4,0],E=[D[0]+4*root2,0],A=[0,0],B=[4,0];
    const offset=13/(8*root2),F=[D[0]-offset,-Math.sqrt(4-offset**2)];
    const on=([x,y])=>[55+14.2*x,183-14.2*y];
    const edge=(p,q,ink)=>segment(on(p),on(q),ink);
    const label=(p,n,x=0,y=-8)=>node(...on(p),n,x,y);
    const circle=(a,b,ink)=>{
      const o=[(a[0]+b[0])/2,(36-(a[0]+b[0])*C1[0]+a[0]*b[0])/(2*C1[1])];
      return '<circle cx="'+on(o)[0]+'" cy="'+on(o)[1]+'" r="'+14.2*Math.hypot(o[0]-a[0],o[1])+'" fill="none" stroke="'+ink+'"/>';
    };
    const base=h+circle(A,D,C.line)+circle(B,E,C.line)+edge(A,E,C.muted)+
      [[A,'A',-8,13],[B,'B',-3,14],[C1,'C',-9,-9],[D,'D',8,14],[E,'E',8,14],[F,'F',2,14],[G,'G',1,-7]]
        .map(([p,n,x,y])=>label(p,n,x,y)).join('');
    if(step===1)return marker('circle-powers-locate-the-radical-axis',base+pen(on(C1),on(F),t)+
      formula(372,91,['G=AB∩CF'],part(t,0,.60),22)+formula(372,184,['B–G–D'],part(t,.42,1),24));
    if(step===2)return marker('circle-powers-use-the-common-angle',base+
      edge(A,C1,C.gold)+edge(B,C1,C.gold)+pen(on(F),on(D),t)+pen(on(F),on(E),t)+
      formula(371,74,['∠DFE=∠ACB'],part(t,0,.46),20)+
      formula(371,148,['DE²=4+49−21=32'],part(t,.32,.75),18)+
      formula(371,225,['DE=4√2'],part(t,.62,1),24));
    if(step===3)return marker('circle-powers-find-the-angle-ratios',base+
      edge(A,C1,C.gold)+edge(C1,F,C.gold)+edge(F,E,C.teal)+edge(F,D,C.teal)+
      formula(372,82,['cos α=', ['13√2','32']],part(t,0,.55),20)+
      formula(372,182,['sin α=', ['7√14','32']],part(t,.40,1),20));
    if(step===4)return marker('circle-powers-sine-rule-find-ag',base+
      edge(A,C1,C.teal)+edge(A,G,C.teal)+pen(on(C1),on(G),t)+
      formula(372,79,['sin(A+α)=', ['√14','4']],part(t,0,.57),19)+
      formula(372,180,['AG=', ['21','4']],part(t,.42,1),23));
    if(step===5)return marker('circle-powers-equal-products',base+
      pen(on(G),on(A),t)+pen(on(G),on(D),t)+
      formula(368,88,['AG·GD=BG·GE'],part(t,0,.59),20)+
      formula(369,188,['GD=', ['5√2','4']],part(t,.43,1),22));
    return marker('circle-powers-add-three-segments',h+
      formula(250,92,['BE=BG+GD+DE=', ['5+21√2','4']],part(t,0,.65),24)+
      formula(250,185,['5+21+2+4=32'],part(t,.45,1),26));
  }

  const oddPrimeLabels=[
    ['나머지 −1에서 위수 결정','가능한 홀수 소수로 범위 좁히기','17로 나눈 나머지 확인','97로 나눠 제곱을 반복'],
    ['Use the remainder −1 to find the order','Narrow the possible odd primes','Check the remainder modulo 17','Square repeatedly modulo 97'],
    ['用余数 −1 确定乘法阶','缩小奇质数的候选范围','检查模 17 的余数','模 97 连续平方']
  ];
  function leastOddFactorByModularOrder(step,t,locale){
    const h=title(oddPrimeLabels[locale][step-1]);
    if(step===1)return marker('odd-factor-find-exact-order',h+
      table([['m','8','16'],['2019ᵐ mod p','−1','1']],52,64,132,50,(i,j)=>i===1&&j>0)+
      formula(250,222,['ordₚ(2019)=16'],t,26));
    if(step===2)return marker('odd-factor-enumerate-prime-candidates',h+
      table([['p','17','33','49','65','81','97'],['','✓','3·11','7·7','5·13','9·9','✓']],25,63,64,58,(i,j)=>j===1||j===6)+
      formula(250,218,['16 ∣ p−1'],t,25));
    if(step===3)return marker('odd-factor-exclude-seventeen',h+
      formula(250,86,['2019 ≡ 13 (mod 17)'],part(t,0,.59),24)+
      formula(250,190,['13² ≡ −1 ⇒ 2019⁸ ≡ 1'],part(t,.43,1),24));
    return marker('odd-factor-verify-ninety-seven',h+
      table([['m','1','2','4','8'],['2019ᵐ mod 97','−18','33','22','−1']],26,64,89,49,(i,j)=>j===4)+
      formula(250,219,['97 ∣ 2019⁸+1'],t,27));
  }

  const tangentChordLabels=[
    ['두 작은 원의 접점 확인','두 접선의 교점과 공통현','두 거리 제곱의 차','Q가 현의 중점임을 보이기','중점으로부터 PQ 구하기'],
    ['Find where the inner circles touch','Locate the tangent intersection on the chord line','Find the difference of the squared distances','Show that Q is the midpoint of XY','Use the midpoint to calculate PQ'],
    ['确定两个内圆各自的切点','找出两条切线的交点与公共弦','计算两个距离平方之差','证明 Q 是弦 XY 的中点','用弦的中点求 PQ']
  ];
  function midpointOfCommonCircleChord(step,t,locale){
    const h=title(tangentChordLabels[locale][step-1]),len=Math.sqrt(61)/2,p=15/len,z=-Math.sqrt(p*p-1),c=-16/z;
    const A=[-4,0],B=[4,0],M=[0,0],P=[1,0],Z=[0,z],O=[0,c],direction=[1/p,-z/p];
    const Q=P.map((x,i)=>x+len*direction[i]),X=Q.map((x,i)=>x-5.5*direction[i]),Y=Q.map((x,i)=>x+5.5*direction[i]);
    const U=[-1.5,5*c/8],V=[2.5,3*c/8],on=([x,y])=>[135+14*x,183-14*y];
    const edge=(a,b,ink)=>segment(on(a),on(b),ink);
    const lab=(pt,n,x=0,y=-9)=>node(...on(pt),n,x,y);
    const circle=(o,a,ink)=>'<circle cx="'+on(o)[0]+'" cy="'+on(o)[1]+'" r="'+14*Math.hypot(o[0]-a[0],o[1]-a[1])+'" fill="none" stroke="'+ink+'"/>';
    const base=h+circle(O,A,C.line)+circle(U,A,C.teal)+circle(V,B,C.gold)+edge(A,B,C.muted)+
      lab(A,'A',-10,13)+lab(B,'B',10,13)+lab(P,'P',12,13)+lab(Q,'Q',12,-1);
    if(step===1)return marker('inner-circle-chord-mark-tangencies',base+
      pen(on(A),on(O),t)+pen(on(B),on(O),t,C.gold)+
      formula(366,91,['AP=5, PB=3'],part(t,0,.60),21)+
      formula(366,189,['XY=11'],part(t,.42,1),26));
    if(step===2)return marker('inner-circle-chord-find-equal-powers',base+
      pen(on(Z),on(A),t)+pen(on(Z),on(B),t,C.gold)+edge(Z,Q,C.muted)+lab(Z,'Z',-9,15)+
      formula(368,89,['ZA=ZB'],part(t,0,.55),25)+
      formula(368,184,['ZA²=ZP·ZQ'],part(t,.40,1),23));
    const withAxis=base+edge(Z,Y,C.muted)+lab(Z,'Z',-9,15)+lab(X,'X',-9,-3)+lab(Y,'Y',4,-8);
    if(step===3)return marker('inner-circle-chord-difference-of-squares',withAxis+
      pen(on(Z),on(M),t,C.gold)+lab(M,'M',-10,-8)+
      formula(369,85,['ZA²−ZP²=15'],part(t,0,.56),21)+
      formula(369,182,['pq=xy=p²+15'],part(t,.43,1),20));
    if(step===4)return marker('inner-circle-chord-prove-midpoint',withAxis+
      pen(on(X),on(Q),t)+pen(on(Q),on(Y),t,C.gold)+
      formula(370,76,['(p−x)(p−y)=−15'],part(t,0,.43),20)+
      formula(370,151,['p(x+y)=2pq'],part(t,.32,.74),21)+
      formula(370,225,['q=', ['x+y','2']],part(t,.61,1),22));
    return marker('inner-circle-chord-compute-squared-length',withAxis+
      pen(on(P),on(Q),t)+
      formula(371,87,['PQ² = (', ['11','2'],')²−15'],part(t,0,.47),20)+
      formula(371,152,['PQ²=', ['61','4']],part(t,.31,.73),21)+
      formula(371,224,['61+4=65'],part(t,.60,1),24));
  }

  const scenes={1:addRunsOfDecimalNines,2:countOrderedChoicesWithGap,3:subtractThreeTriangleCorners,4:countSoccerSubstitutions,
    5:firstAxisHitAtOrigin,6:comparePerpendicularQuadrilateralTriangles,7:recoverPrimeExponentsFromLogs,8:computeTrigonometricPowerSum,
    9:classifyAdjacentDivisorCounts,10:compareCoefficientsWithTripleRoots,11:relateIsoscelesExcircleTangencies,
    12:perpendicularComplexIterations,13:measureTwoIntersectingCircles,14:leastOddFactorByModularOrder,15:midpointOfCommonCircleChord};
  for(const [n,count] of [[1,3],[2,3],[3,4],[4,3],[5,4],[6,4],[7,4],[8,4],[9,5],[10,4],[11,5],[12,4],[13,6],[14,4],[15,5]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEI2019=Object.freeze(scenes);
})();
