(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const title=(s)=>text(250,29,s,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=23)=>write(x,y,parts,t,{size,color:C.teal});
  const marker=(name,body)=>group(body,'data-mark="'+name+'"');
  const segment=(a,b,color=C.line,width=2)=>line(...a,...b,{color,width});
  const pen=(a,b,t,color=C.teal)=>segment(a,a.map((v,i)=>mix(v,b[i],t)),color,3);
  const node=(x,y,s,dx=0,dy=-10)=>dot(x,y,3)+text(x+dx,y+dy,s,{size:15});
  const table=(rows,x,y,w,h,highlight=()=>false)=>rows.map((row,i)=>row.map((v,j)=>
    rect(x+j*w,y+i*h,w,h,{fill:highlight(i,j)?C.light:C.paper,stroke:C.line})+
    text(x+(j+.5)*w,y+(i+.5)*h+5,v,{size:16})
  ).join('')).join('');

  const palindromeLabels=[
    ['첫 자리와 마지막 자리가 같아요','두 자리의 평균을 따로 구하기','자릿값을 곱해 평균 구하기'],
    ['Match the first and last digits','Average the two digits separately','Combine the place values'],
    ['首位与末位相同','分别求两个数位的平均值','按位值求平均数']
  ];
  function palindromeMean(step,t,locale){
    const h=title(palindromeLabels[locale][step-1]);
    if(step===1)return marker('palindrome-match-outside-digits',h+
      table([['a','b','a'],['100a','10b','a']],64,56,124,47,(r,c)=>c!==1)+
      formula(250,216,['101a + 10b'],t,28));
    if(step===2)return marker('palindrome-average-each-digit',h+
      formula(250,93,['a: 1…9  ⇒  ',['1+9','2'],'=5'],part(t,0,.63),24)+
      formula(250,188,['b: 0…9  ⇒  ',['0+9','2'],'=4.5'],part(t,.46,1),24));
    return marker('palindrome-add-place-value-means',h+
      formula(250,129,['101·5 + 10·4.5 = 550'],t,28));
  }

  const equilateralLabels=[
    ['평행선으로 놓인 두 정삼각형','직각삼각형 BED의 넓이','이등변삼각형 AFG의 넓이','넓이의 비로 변 길이 구하기'],
    ['Two equilateral triangles on parallels','Area of right triangle BED','Area of isosceles triangle AFG','Use the area ratio to find the side'],
    ['平行线上的两个等边三角形','直角三角形 BED 的面积','等腰三角形 AFG 的面积','由面积比求边长']
  ];
  function equilateralAreas(step,t,locale){
    const h=title(equilateralLabels[locale][step-1]);
    const pos=([x,y])=>[35+.23*x,229-.23*y];
    const s=336,alt=420*Math.sqrt(3),y=alt-s*Math.sqrt(3)/2;
    const [A,B,D,E,F,G,J]=[[420,alt],[0,0],[0,y],[252,y],[588,y],[924,y],[840,0]].map(pos);
    const figure=h+segment(A,B,C.ink)+segment(B,J,C.ink)+segment(J,A,C.ink)+segment(B,D,C.muted)+
      segment(D,G,C.muted)+segment(A,G,C.line)+
      [[A,'A',0,-10],[B,'B',-5,16],[J,'C',0,16],[D,'D',-10,-8],[E,'E',-2,14],[F,'F',0,15],[G,'G',8,12]]
        .map(([p,n,x,y])=>node(...p,n,x,y)).join('');
    if(step===1)return marker('equilateral-parallel-upper-triangle',figure+pen(E,F,t)+
      formula(377,89,['AE = EF = FA = s'],part(t,0,.63),19)+
      formula(377,184,['h = ',['√3(840−s)','2']],part(t,.48,1),21));
    if(step===2)return marker('equilateral-shade-bed',figure+pen(B,D,t)+pen(D,E,t,C.gold)+
      formula(375,89,['ED = ',['h','√3']],part(t,0,.57),24)+
      formula(375,179,['[BED] = ',['h²','2√3']],part(t,.43,1),23));
    if(step===3)return marker('equilateral-shade-afg',figure+pen(A,F,t)+pen(F,G,t,C.gold)+
      formula(375,93,['AF = FG = s'],part(t,0,.57),22)+
      formula(375,183,['[AFG] = ',['√3s²','4']],part(t,.39,1),23));
    return marker('equilateral-use-area-ratio',figure+pen(E,F,t)+
      formula(375,75,[['3','2'],'(',['s','h'],')² = ',['8','9']],part(t,0,.38),19)+
      formula(375,143,['s = ',['2','3'],'(840−s)'],part(t,.25,.73),20)+
      formula(375,218,['s = 336'],part(t,.57,1),23));
  }

  const fiveLabels=[
    ['3이 포함된 곱을 지우기','남은 두 곱에서 공통인수 찾기','끝자리와 가운데 자리 선택'],
    ['Remove products containing 3','Factor the two surviving products','Choose the end and middle numbers'],
    ['去掉含 3 的乘积','分解剩下的两项','选择两端和中间的数字']
  ];
  function cycleTripleProducts(step,t,locale){
    const h=title(fiveLabels[locale][step-1]);
    const points=Array.from({length:5},(_,i)=>[100+65*Math.sin(i*2*Math.PI/5),135-65*Math.cos(i*2*Math.PI/5)]);
    const frame=points.map((p,i)=>segment(p,points[(i+1)%5],i===0||i===4?C.muted:C.teal)).join('')+
      points.map(([x,y],i)=>dot(x,y,13,{fill:i===0?C.light:C.paper,stroke:C.line})+
        text(x,y+5,['3','a','b','c','d'][i],{size:16})).join('');
    if(step===1)return marker('cyclic-triples-discard-multiple-of-three',h+frame+
      formula(363,96,['3ab, cd3, d3a'],part(t,0,.47),23)+
      formula(363,190,['≡ 0 (mod 3)'],part(t,.37,1),23));
    if(step===2)return marker('cyclic-triples-factor-two-products',h+frame+
      formula(356,95,['abc + bcd'],part(t,0,.43),25)+
      formula(356,185,['= bc(a+d)'],part(t,.32,1),24));
    return marker('cyclic-triples-count-ordered-residue-choices',h+
      table([['a,d','1,4','2,5'],['mod 3','1','2']],65,60,123,46,(i)=>i===1)+
      formula(250,215,['5·2·2·2·2 = 80'],t,26));
  }

  const cubicLabels=[
    ['실수 계수와 켤레근','첫 식에서는 근의 합','둘째 식에서는 두 근의 곱의 합'],
    ['Real coefficients and conjugate roots','Use the first cubic’s root sum','Use the second cubic’s pairwise products'],
    ['实系数与共轭复根','用第一个三次式的根之和','用第二个三次式的两两乘积之和']
  ];
  function sharedCubicRoots(step,t,locale){
    const h=title(cubicLabels[locale][step-1]);
    if(step===1)return marker('cubics-share-both-conjugates',h+segment([61,133],[250,133],C.muted)+
      segment([107,56],[107,224],C.muted)+node(187,86,'m+i√n',0,-13)+node(187,181,'m−i√n',0,19)+
      formula(365,103,['x³ + ax + b'],part(t,0,.59),24)+
      formula(365,192,['x³ + cx² + d'],part(t,.44,1),23));
    if(step===2)return marker('cubics-first-root-sum-zero',h+
      formula(250,90,['m+i√n + m−i√n − 20 = 0'],part(t,0,.58),22)+
      formula(250,196,['2m = 20  ⇒  m = 10'],part(t,.42,1),24));
    return marker('cubics-second-pairwise-products-zero',h+
      formula(250,80,['m²+n−42m = 0'],part(t,0,.41),24)+
      formula(250,148,['n = 420−100 = 320'],part(t,.31,.74),22)+
      formula(250,223,['m + n = 330'],part(t,.61,1),25));
  }

  const obtuseLabels=[
    ['같은 넓이를 만드는 두 각','둔각이 될 수 있는 위치','두 번째 둔각삼각형의 조건','구간의 양 끝 확인'],
    ['Two included angles for one area','Find where the obtuse angle can be','Test the second obtuse triangle','Check both interval endpoints'],
    ['相同面积对应两个夹角','判断钝角可能在何处','检验第二个钝角三角形','检查区间的两个端点']
  ];
  function obtuseArea(step,t,locale){
    const h=title(obtuseLabels[locale][step-1]);
    const shapes=[[106,163,33],[338,163,147]].map(([x,y,deg],i)=>{
      const a=[x,y],b=[x+101,y],g=[x+55*Math.cos(deg*Math.PI/180),y-55*Math.sin(deg*Math.PI/180)];
      return pen(a,b,t,i?C.gold:C.teal)+segment(b,g,C.line)+pen(a,g,t,i?C.gold:C.teal)+
        text(x+49,y+19,'10',{size:17})+text(g[0],g[1]-10,'4',{size:16})+
        text(x+(i?-14:23),y-8,i?'180°−θ':'θ',{size:15});
    }).join('');
    if(step===1)return marker('obtuse-area-supplementary-angles',h+shapes+
      formula(250,230,['s = 20 sin θ'],t,25));
    if(step===2)return marker('obtuse-area-test-opposite-longer-given-side',h+shapes+
      formula(250,226,['10² > 4² + c²'],t,25));
    if(step===3)return marker('obtuse-area-cosine-rule-threshold',h+
      formula(250,79,['c² = 116−80cos θ'],part(t,0,.37),23)+
      formula(250,146,['cos θ > ',['2','5']],part(t,.27,.74),25)+
      formula(250,221,['s < 4√21'],part(t,.62,1),26));
    return marker('obtuse-area-keep-only-one-triangle',h+
      segment([57,130],[444,130],C.muted)+pen([378,130],[407,130],t)+
      node(378,130,'4√21',0,23)+dot(407,130,5,{fill:C.paper,stroke:C.teal})+
      text(407,153,'20',{size:15})+text(57,153,'0',{size:15})+
      formula(250,216,['336 + 400 = 736'],t,25));
  }

  const subsetLabels=[
    ['세 영역의 원소 개수','공통항을 지워 포함 관계 확인','포함 관계와 중복 세기','포함 관계의 수를 합하기'],
    ['Count the three regions','Cancel to find containment','Count containment and shared cases','Combine the two containment counts'],
    ['数三个区域的元素','约去相同的项，得包含关系','数包含情形和重复情形','合并两种包含关系的计数']
  ];
  function containedSets(step,t,locale){
    const h=title(subsetLabels[locale][step-1]);
    if(step===1)return marker('set-pairs-three-regions',h+
      dot(200,124,67,{fill:C.light,stroke:C.teal})+dot(300,124,67,{fill:'none',stroke:C.gold})+
      text(178,120,'x',{size:22})+text(250,120,'i',{size:22})+text(322,120,'y',{size:22})+
      text(167,191,'A',{size:16})+text(331,191,'B',{size:16})+
      formula(250,233,['|A|=x+i,  |B|=i+y'],t,21));
    if(step===2)return marker('set-pairs-product-forces-containment',h+
      formula(250,83,['(x+i)(i+y) = i(x+i+y)'],part(t,0,.48),23)+
      formula(250,185,['xy = 0'],part(t,.43,1),29));
    if(step===3)return marker('set-pairs-element-memberships',h+
      table([['A','0','0','1'],['B','0','1','1']],70,63,90,48,(i,j)=>j===2)+
      formula(250,211,['A ⊆ B  ⇒  3⁵'],t,25));
    return marker('set-pairs-subtract-equal-pairs',h+
      formula(250,128,['3⁵ + 3⁵ − 2⁵ = 454'],t,28));
  }

  const symmetricLabels=[
    ['두 수의 합을 식에 넣기','d를 없애 두 후보 구하기','실수 조건으로 후보 줄이기','네 제곱의 합 구하기'],
    ['Substitute the sum of the first two numbers','Eliminate d to get two candidates','Filter by the real-root conditions','Find the sum of four squares'],
    ['代入前两个数的和','消去 d，找出两个候选值','用实根条件筛选','求四个平方的和']
  ];
  function realSymmetricSums(step,t,locale){
    const h=title(symmetricLabels[locale][step-1]);
    if(step===1)return marker('symmetric-sums-substitute-for-ab',h+
      formula(250,90,['ab − 3c = −4'],part(t,0,.55),27)+
      formula(250,188,['t = abc = c(3c−4)'],part(t,.42,1),24));
    if(step===2)return marker('symmetric-sums-eliminate-d',h+
      formula(250,89,['t−4d=14, td=30'],part(t,0,.53),23)+
      formula(250,189,['(t−20)(t+6)=0'],part(t,.43,1),24));
    if(step===3)return marker('symmetric-sums-check-discriminants',h+
      formula(250,79,['t=−6:  16−72 < 0'],part(t,0,.39),23)+
      formula(250,149,['c=', ['10','3'],':  9−24 < 0'],part(t,.29,.75),23)+
      formula(250,225,['c = −2'],part(t,.62,1),25));
    return marker('symmetric-sums-add-squared-values',h+
      formula(250,82,['a²+b² = 9+20 = 29'],part(t,0,.41),23)+
      formula(250,149,['29+4+', ['9','4'],' = ',['141','4']],part(t,.29,.74),24)+
      formula(250,227,['141+4=145'],part(t,.60,1),24));
  }

  const cubeLabels=[
    ['처음 한 번과 나머지 일곱 번','직전 모서리의 방향으로 분류','여덟 번째 상태까지 계산','윗면에 도착한 비율'],
    ['One first move and seven later moves','Track the direction of the last edge','Find the counts after eight moves','Find the fraction ending on top'],
    ['第一步与后面七步','按上一条棱的方向分类','算出第八步后的计数','求到达上底面的比例']
  ];
  function cubeWalk(step,t,locale){
    const h=title(cubeLabels[locale][step-1]);
    const top=[[82,83],[176,83],[208,62],[113,62]],bottom=top.map(([x,y])=>[x,y+87]);
    const cycle=p=>p.map((v,i)=>segment(v,p[(i+1)%4],C.ink)).join('');
    const art=cycle(top)+cycle(bottom)+top.map((p,i)=>segment(p,bottom[i],C.muted)).join('');
    if(step===1)return marker('cube-walk-first-and-later-moves',h+art+
      pen(bottom[0],top[0],t,C.gold)+pen(bottom[0],bottom[1],t)+pen(bottom[0],bottom[3],t)+
      node(...bottom[0],'S',-12,17)+formula(361,114,['3 × 2⁷'],part(t,0,.55),27)+
      formula(361,197,['= 384'],part(t,.47,1),27));
    if(step===2)return marker('cube-walk-four-edge-states',h+art+pen(top[0],top[1],t)+
      pen(bottom[0],top[0],t,C.gold)+
      formula(362,93,['Bₕ → Bₕ, Tᵥ'],part(t,0,.40),20)+
      formula(362,146,['Tₕ → Tₕ, Bᵥ'],part(t,.29,.73),20)+
      formula(362,216,['Bᵥ → 2Bₕ, Tᵥ → 2Tₕ'],part(t,.59,1),17));
    if(step===3)return marker('cube-walk-eighth-move-table',h+
      table([['n','Bₕ','Bᵥ','Tₕ','Tᵥ'],['1','2','0','0','1'],['7','66','26','62','38'],['8','118','62','138','66']],
        47,51,81,33,(i,j)=>i===3&&j>=3)+
      formula(250,224,['Tₕ + Tᵥ = 204'],t,23));
    return marker('cube-walk-top-probability',h+
      formula(250,91,[['204','384'],' = ',['17','32']],part(t,0,.58),28)+
      formula(250,203,['17+32=49'],part(t,.43,1),27));
  }

  const orderLabels=[
    ['공약수에서 2의 거듭제곱 보기','나누어떨어지는 지수 비교','반대로 공약수 만들기','2의 지수별로 순서쌍 세기'],
    ['Use the order of 2 at a common prime','Compare the powers of 2','Construct a common divisor','Count pairs by their powers of 2'],
    ['用 2 在公因数下的阶','比较因数 2 的个数','反过来构造公因数','按因数 2 的个数计数']
  ];
  function modularOrderPairs(step,t,locale){
    const h=title(orderLabels[locale][step-1]);
    if(step===1)return marker('orders-given-common-prime',h+
      formula(250,87,['2ᵐ ≡ −1, 2ⁿ ≡ 1 (mod p)'],part(t,0,.55),23)+
      formula(250,193,['t | 2m,  t ∤ m,  t | n'],part(t,.41,1),25));
    if(step===2)return marker('orders-compare-two-adic-powers',h+
      formula(250,82,['v₂(t) = v₂(m)+1'],part(t,0,.54),25)+
      formula(250,187,['v₂(n) ≥ v₂(t) > v₂(m)'],part(t,.42,1),25));
    if(step===3)return marker('orders-construct-common-divisor',h+
      formula(250,76,['g = gcd(m,n)'],part(t,0,.37),25)+
      formula(250,145,['2ᵍ ≡ −1 (mod 2ᵍ+1)'],part(t,.29,.74),22)+
      formula(250,218,['2ᵐ ≡ −1, 2ⁿ ≡ 1'],part(t,.6,1),24));
    return marker('orders-count-higher-level-pairs',h+
      table([['v₂','0','1','2','3','4'],['N','15','8','4','2','1'],['>','15','7','3','1','0']],
        48,60,67,42,(i,j)=>i===2&&j>0)+
      formula(250,228,['15·15+8·7+4·3+2·1=295'],t,23));
  }

  const planesLabels=[
    ['세 구가 같은 쪽에 있는 이유','모서리에 수직인 단면','중심을 모서리 방향으로 투영','작은 구의 접점까지 거리'],
    ['Place all spheres in the same wedge','Take a cross-section across the edge','Project the centers along the edge','Find the small sphere’s contact distance'],
    ['说明三个球位于同一侧','作垂直于棱的截面','把球心沿棱方向投影','求小球切点到棱的距离']
  ];
  function tangentPlanes(step,t,locale){
    const h=title(planesLabels[locale][step-1]);
    if(step===1){
      const cross=segment([64,139],[255,139],C.muted);
      return marker('wedge-spheres-cannot-straddle-plane',h+cross+
        dot(142,101,38,{fill:'none',stroke:C.teal})+dot(142,177,38,{fill:'none',stroke:C.gold})+
        dot(142,198,59,{fill:'none',stroke:C.muted})+
        node(142,139,'P',-13,-6)+formula(373,142,['d = |R−r|'],t,23));
    }
    const slope=23/24, L=[43,139],upper=[157,29.75],lower=[158,249.21],
      at=(x)=>[43+x,139],big=at(107),smallX=107*13/36,small=at(smallX);
    const theta=Math.atan(slope),foot=(x)=>[43+x*Math.cos(theta)**2,139-x*Math.sin(theta)*Math.cos(theta)];
    const wedge=segment(L,upper,C.muted)+segment(L,lower,C.muted)+segment(L,at(205),C.line)+
      dot(...big,107*Math.sin(theta),{fill:'none',stroke:C.gold})+
      dot(...small,smallX*Math.sin(theta),{fill:'none',stroke:C.teal})+
      node(...big,'O₃₆',21,13)+node(...small,'O₁₃',-9,17);
    if(step===2)return marker('wedge-center-and-contact-projections',h+wedge+
      pen(small,foot(smallX),t)+pen(L,foot(smallX),t,C.gold)+
      formula(372,92,[['r','sin θ']],part(t,0,.54),26)+
      formula(372,192,['r cot θ'],part(t,.42,1),24));
    if(step===3)return marker('wedge-centers-form-right-triangle',h+
      segment([58,188],[260,188],C.muted)+
      node(73,188,'36',0,18)+node(245,188,'36',0,18)+node(159,86,'13',0,-11)+
      segment([159,86],[159,188],C.gold)+pen([73,188],[159,86],t)+
      formula(369,91,['√(49²−36²)'],part(t,0,.55),22)+
      formula(369,183,['= ',['23','sin θ']],part(t,.44,1),25));
    return marker('wedge-small-contact-distance',h+wedge+pen(L,foot(smallX),t)+
      formula(371,81,['cot θ = ',['24','23']],part(t,0,.40),22)+
      formula(371,150,['13 cot θ = ',['312','23']],part(t,.28,.76),20)+
      formula(371,220,['312+23=335'],part(t,.59,1),21));
  }

  const studentLabels=[
    ['서로 다른 두 배수가 든 구간','각 수가 여러 구간에 있는지 확인','가운데 구간을 남기기','네 구간의 가장 큰 수 더하기'],
    ['List runs with two different multiples','Check how many runs contain each number','Keep the middle runs','Add the greatest numbers'],
    ['列出有两个不同倍数的区间','检查各数字出现在几个区间','保留中间区间','把各区间的最大数相加']
  ];
  function numberedRuns(step,t,locale){
    const h=title(studentLabels[locale][step-1]);
    if(step===1)return marker('student-runs-group-allowed-starts',h+
      table([['11,12','18,21','27,28','33–35'],['46–48','53,54','60,63','69,70'],['75–77','88–90','95,96','']],45,54,103,42)+
      formula(250,224,['6 | a, 7 | b, 1 ≤ |a−b| ≤ 3'],t,21));
    const runs=[['33','34','35','36','',''],['','34','35','36','37',''],['','','35','36','37','38']];
    if(step===2)return marker('student-runs-check-exclusive-ends',h+
      table(runs,54,61,65,45,(i,j)=>i===0&&j===0||i===2&&j===5)+
      formula(250,224,['33 → 1,   38 → 1'],t,23));
    if(step===3)return marker('student-runs-keep-overlapping-middle',h+
      table(runs,54,61,65,45,(i,j)=>i===1&&j>=1&&j<=4)+
      formula(250,224,['34, 47, 76, 89'],t,25));
    return marker('student-runs-sum-four-largest-values',h+
      formula(250,129,['37 + 50 + 79 + 92 = 258'],t,27));
  }

  const diagonalLabels=[
    ['변 길이의 제곱에서 내적 찾기','작은 각을 위해 절댓값 사용','넓이에서 사인 값을 얻기'],
    ['Relate side squares to the dot product','Take the absolute value for the acute angle','Use the area for the sine term'],
    ['由边长平方找到点积','对锐角取绝对值','由面积得到正弦项']
  ];
  function crossingDiagonals(step,t,locale){
    const h=title(diagonalLabels[locale][step-1]);
    // These coordinates preserve the given side lengths and area before rotating the figure.
    const angle=Math.PI/3, u=Math.cos(angle), v=Math.sin(angle);
    const at=([x,y])=>[121+16*(u*x-v*y),148-16*(v*x+u*y)];
    const [A,B,D,E]=[[0,0],[1.47510705,4.77745321],[5.10497493,0],[-.58171010,-6.97578765]].map(at);
    const outline=h+segment(A,B,C.ink)+segment(B,D,C.ink)+segment(D,E,C.ink)+
      segment(E,A,C.ink)+pen(A,D,t)+pen(B,E,t,C.gold)+
      [[A,'A',-8,15],[B,'B',0,-10],[D,'C',10,-8],[E,'D',10,15]]
        .map(([p,n,x,y])=>node(...p,n,x,y)).join('');
    if(step===1)return marker('diagonal-dot-product-from-side-squares',outline+
      formula(370,91,['BC²+DA²−AB²−CD²'],part(t,0,.59),18)+
      formula(370,189,['= 2 AC⃗ · BD⃗'],part(t,.45,1),21));
    if(step===2)return marker('diagonal-absolute-dot-product',outline+
      formula(370,93,['36+49−25−81=−21'],part(t,0,.55),18)+
      formula(370,192,['pq cos θ = ',['21','2']],part(t,.46,1),22));
    return marker('diagonal-sine-and-tangent',outline+
      formula(369,76,['pq sin θ = 60'],part(t,0,.37),21)+
      formula(369,144,['tan θ = ',['60','21/2'],' = ',['40','7']],part(t,.28,.74),17)+
      formula(369,220,['40+7=47'],part(t,.64,1),25));
  }

  const congruenceLabels=[
    ['8과 125로 나눠 보기','4와 5에 대한 나머지 합치기','25까지 조건 높이기','125와 8의 나머지 합치기'],
    ['Work modulo 8 and 125','Combine the residues modulo 4 and 5','Lift the condition to modulus 25','Combine the final two congruences'],
    ['分别取模 8 和模 125','合并模 4 与模 5 的余数','提高到模 25 的条件','合并最后两个同余式']
  ];
  function layeredCongruences(step,t,locale){
    const h=title(congruenceLabels[locale][step-1]);
    if(step===1)return marker('crt-start-mod-eight-and-125',h+
      formula(250,91,['n ≡ 5 (mod 8)'],part(t,0,.56),25)+
      formula(250,190,['n ≡ 2ⁿ (mod 125)'],part(t,.43,1),24));
    if(step===2)return marker('crt-combine-four-and-five',h+
      formula(250,87,['n ≡ 1 (mod 4), n ≡ 2 (mod 5)'],part(t,0,.59),21)+
      formula(250,185,['n ≡ 17 (mod 20)'],part(t,.42,1),25));
    if(step===3)return marker('crt-lift-to-25-and-100',h+
      formula(250,89,['2ⁿ ≡ 2¹⁷ ≡ 22 (mod 25)'],part(t,0,.58),23)+
      formula(250,190,['n ≡ 97 (mod 100)'],part(t,.42,1),26));
    return marker('crt-combine-to-1000',h+
      formula(250,74,['2ⁿ ≡ 2⁹⁷ ≡ 47 (mod 125)'],part(t,0,.40),23)+
      formula(250,148,['n ≡ 47 (mod 125), n ≡ 5 (mod 8)'],part(t,.29,.73),21)+
      formula(250,226,['n ≡ 797 (mod 1000)'],part(t,.61,1),24));
  }

  const centerLabels=[
    ['무게중심을 좌표의 원점으로','두 직각에서 같은 식 구하기','두 벡터를 같은 비율로 회전·확대','중심각과 원주각 연결','각의 비에서 미지수 구하기'],
    ['Use the centroid as the origin','Get one equation from both right angles','Rotate and scale both vectors together','Relate central and inscribed angles','Use the angle ratios to find A'],
    ['以重心为坐标原点','从两个直角得到同一个式子','以相同比例旋转和缩放向量','联系圆心角与圆周角','由角度比求 A']
  ];
  function tangentCentroid(step,t,locale){
    const h=title(centerLabels[locale][step-1]);
    const ang=Math.PI/180;
    const V=x=>[Math.cos(x*ang),Math.sin(x*ang)];
    const U=V(0),W=V(180/7),Z=V(1350/7);
    const cg=U.map((v,i)=>(v+W[i]+Z[i])/3),d=[-cg[0],-cg[1]],len2=d[0]**2+d[1]**2;
    const normalize=p=>[(d[1]*(p[0]-cg[0])-d[0]*(p[1]-cg[1]))/len2,
                         (d[0]*(p[0]-cg[0])+d[1]*(p[1]-cg[1]))/len2];
    const A=normalize(U),B=normalize(W),D=normalize(Z),M=A.map(x=>-x/2);
    const q=p=>(p[0]**2+p[1]**2-p[1])/p[0];
    const O=[0,1],G=[0,0],X=[q(A),0],Y=[q(M),0];
    const showIntercepts=step===2||step===3;
    const points=showIntercepts?[O,G,A,B,D,M,X,Y]:[O,G,A,B,D,M];
    const ranges=[0,1].map(axis=>points.map(p=>p[axis]));
    const [left,bottom]=ranges.map(a=>Math.min(...a));
    const [width,height]=ranges.map((a,axis)=>Math.max(...a)-[left,bottom][axis]);
    const scale=Math.min((showIntercepts?215:193)/width,162/height);
    const at=([x,y])=>[145+scale*(x-left-width/2),218-scale*(y-bottom)];
    const edge=(a,b,color)=>segment(at(a),at(b),color);
    const geometry=h+edge(A,B,C.line)+edge(B,D,C.ink)+edge(D,A,C.line)+edge(A,M,C.muted)+edge(G,O,C.muted);
    const labels=showIntercepts?
      [[A,'A',-4,-8],[M,'M',13,-11],[O,'O',-12,-9],[G,'G',-20,14],[X,'X',3,15],[Y,'Y',9,15]]:
      [[A,'A',-7,15],[B,'B',9,15],[D,'C',0,-12],[M,'M',14,-3],[O,'O',-13,-9],[G,'G',-12,13]];
    const intercepts=showIntercepts?edge(X,Y,C.muted)+edge(A,X,C.ink):'';
    const picture=geometry+intercepts+labels.map(([p,n,x,y])=>node(...at(p),n,x,y)).join('');
    if(step===1)return marker('centroid-coordinate-setup',picture+pen(at(A),at(M),t)+
      formula(366,87,['G=(0,0), O=(0,1)'],part(t,0,.56),20)+
      formula(366,176,['M = −', ['1','2'],' A'],part(t,.44,1),24));
    if(step===2)return marker('centroid-perpendicular-line-equation',picture+pen(at(O),at(A),t)+
      pen(at(O),at(M),t,C.gold)+
      formula(368,82,['V=(ta,tb), Q=(q,0)'],part(t,0,.48),19)+
      formula(368,183,['aq=t(a²+b²)−b'],part(t,.34,1),19));
    if(step===3)return marker('centroid-same-rotation-and-scale',picture+
      pen(at(O),at(X),t)+pen(at(O),at(Y),t,C.gold)+
      formula(370,80,['1 − ',['b','a'],'i'],part(t,0,.41),22)+
      formula(370,150,['(ta,tb−1) → (q,−1)'],part(t,.3,.72),19)+
      formula(370,221,['∠XOY=∠AOM'],part(t,.61,1),20));
    if(step===4)return marker('centroid-central-angles-along-arc',picture+
      pen(at(O),at(A),t)+pen(at(O),at(B),t,C.gold)+pen(at(O),at(M),t)+
      formula(370,85,['∠AOB = 4k'],part(t,0,.40),20)+
      formula(370,149,['∠BOM = 180°−15k'],part(t,.28,.73),17)+
      formula(370,222,['∠AOM = 180°−11k'],part(t,.59,1),17));
    return marker('centroid-solve-angle-ratio',h+
      formula(250,76,['180−11k=17k'],part(t,0,.39),24)+
      formula(250,149,['k=', ['45','7'],', ∠A=', ['585°','7']],part(t,.29,.76),24)+
      formula(250,224,['585 + 7 = 592'],part(t,.59,1),24));
  }

  const recursionLabels=[
    ['어느 제곱수에서 멈추는지 확인','한 칸 다음 제곱수를 쓸 때','작은 후보부터 범위와 홀짝 확인','나머지 조건까지 마지막 대입'],
    ['Find where each recursion stops','Move to the next square if needed','Check range and parity in order','Substitute the first valid value'],
    ['找出两个递推的停止点','需要时用下一个平方数','按顺序核对范围和奇偶性','代入第一个可行值']
  ];
  function squareRecursions(step,t,locale){
    const h=title(recursionLabels[locale][step-1]);
    if(step===1)return marker('square-recursion-find-stopping-squares',h+
      segment([49,112],[450,112],C.muted)+pen([116,112],[241,112],t)+
      pen([116,139],[384,139],t,C.gold)+node(116,112,'n',0,-13)+
      node(241,112,'k²',0,-13)+node(384,139,'j²',0,19)+
      formula(250,225,['f(n)=k+k²−n'],t,26));
    if(step===2)return marker('square-recursion-difference-for-next-square',h+
      formula(250,80,['g−f=2k+2'],part(t,0,.39),25)+
      formula(250,150,['7f=4g'],part(t,.27,.71),25)+
      formula(250,225,['f = ',['8(k+1)','3']],part(t,.59,1),25));
    if(step===3)return marker('square-recursion-eliminate-smaller-k',h+
      table([['k','2','5','8','11','14','17'],['n','−2','14','48','100','170','258']],
        40,57,60,43,(i,j)=>j===6)+
      formula(250,187,['(k−1)² < n ≤ k²'],part(t,0,.55),23)+
      formula(250,232,['n ≢ k (mod 2)'],part(t,.40,1),22));
    return marker('square-recursion-confirm-258',h+
      formula(250,84,['256 < 258 ≤ 289'],part(t,0,.36),24)+
      formula(250,148,['f(258)=48, g(258)=84'],part(t,.27,.72),24)+
      formula(250,225,[['48','84'],' = ',['4','7']],part(t,.54,1),26));
  }

  const scenes={1:palindromeMean,2:equilateralAreas,3:cycleTripleProducts,4:sharedCubicRoots,
    5:obtuseArea,6:containedSets,7:realSymmetricSums,8:cubeWalk,9:modularOrderPairs,10:tangentPlanes,
    11:numberedRuns,12:crossingDiagonals,13:layeredCongruences,14:tangentCentroid,15:squareRecursions};
  for(const [n,count] of [[1,3],[2,4],[3,3],[4,3],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4],[12,3],[13,4],[14,5],[15,4]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEII2021=Object.freeze(scenes);
})();
