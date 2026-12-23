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
      return rect(x,y,w,h,{fill:on?C.light:C.paper,stroke:C.line})+
        (Array.isArray(v)?formula(x+w/2,y+h/2,v,1,14):
          text(x+w/2,y+h/2+5,v,{size:16,color:on?C.teal:C.ink}));
    }).join('')).join('');

  const audienceLabels=[
    ['버스가 오기 전과 온 뒤','정수 조건으로 가장 작은 k 찾기','버스의 어른 수까지 확인'],
    ['Before and after the bus arrives','Find the least integer k','Check the adults on the bus'],
    ['巴士到来前与到来后','用整数条件找最小的 k','核对巴士上的成人数']
  ];
  function audienceCount(step,t,locale){
    const title=label(250,31,audienceLabels[locale][step-1]);
    if(step===1)return marker('crowd-original-and-new-totals',title+
      Array.from({length:12},(_,i)=>rect(42+26*i,67,26,37,{fill:i<5?C.light:C.paper,stroke:C.line})).join('')+
      rect(373,67,81,37,{fill:C.paper,stroke:C.gold,rx:4})+text(413,90,'+50',{size:17,color:C.gold})+
      formula(250,162,['12k → 12k + 50'],part(t,0,.54),24)+
      formula(250,225,[['11','25'],' (12k + 50)'],part(t,.47,1),24));
    if(step===2)return marker('crowd-use-integral-adult-count',title+
      formula(250,81,['25 | (12k+50)'],part(t,0,.44),25)+
      formula(250,142,['25 | k'],part(t,.32,.74),27)+
      formula(250,220,['k = 25  ⇒  12k + 50 = 350'],part(t,.63,1),22));
    return marker('crowd-minimum-attainable',title+
      table([['','300','50','350'],['A','125','29','154']],{left:53,w:98,active:(i,j)=>i===1&&j===3})+
      formula(250,218,[['11','25'],' × 350 = 154'],t,25));
  }

  const matchLabels=[
    ['준결승 대진을 두 경우로','준결승에서 Azar를 만나는 경우','준결승에서 다른 선수를 만나는 경우','두 경우를 합쳐 우승 확률 구하기'],
    ['Split the semifinal pairings','Carl plays Azar in the semifinal','Carl plays someone else first','Add the two title probabilities'],
    ['把半决赛配对分成两类','卡尔在半决赛遇到阿扎尔','卡尔先遇到另一名选手','把两类夺冠概率相加']
  ];
  function bracketProbability(step,t,locale){
    const title=label(250,31,matchLabels[locale][step-1]);
    if(step===1)return marker('match-three-equally-likely-pairings',title+
      table([['A','J','S'],[[['1','3']],[['1','3']],[['1','3']]]],{left:62,w:125,active:(i,j)=>i===0&&j===0})+
      formula(250,221,[['1','3'],' + ',['2','3'],' = 1'],t,25));
    if(step===2)return marker('match-azar-first-branch',title+
      formula(250,87,['Carl → Azar → Jon / Sergey'],part(t,0,.54),22)+
      formula(250,191,[['1','3'],' × ',['3','4'],' = ',['1','4']],part(t,.43,1),27));
    if(step===3)return marker('match-azar-may-be-in-final',title+
      formula(250,83,['Carl → Jon / Sergey'],part(t,0,.45),22)+
      formula(250,174,[['3','4'],'(', ['3','4'],'×',['1','3'],' + ',['1','4'],'×',['3','4'],') = ',['21','64']],part(t,.35,1),22));
    return marker('match-total-title-probability',title+
      formula(250,95,[['1','3'],'×',['1','4'],' + ',['2','3'],'×',['21','64'],' = ',['29','96']],part(t,0,.57),23)+
      formula(250,213,['29 + 96 = 125'],part(t,.47,1),26));
  }

  const pyramidLabels=[
    ['부피로 각뿔의 높이 구하기','중심에서 꼭짓점까지 같은 거리','구의 반지름'],
    ['Find the height from the volume','Equal distances to the vertices','Radius of the sphere'],
    ['用体积求棱锥的高','圆心到各顶点的距离相同','球的半径']
  ];
  function pyramidSection(t,drawRadii){
    const scale=18,y=145,x=132;
    const O=[x,y],P=[x,y-scale*4.25],B=[x-scale*3*Math.sqrt(2),y+scale*.25],D=[x+scale*3*Math.sqrt(2),y+scale*.25];
    return dot(...O,scale*4.25,{fill:'none',stroke:C.line})+
      segment(P,B,C.ink)+segment(B,D,C.ink)+segment(D,P,C.ink)+line(...P,x,B[1],{color:C.muted,dash:'4 3',width:1.5})+
      (drawRadii?pen(O,P,t)+pen(O,B,t,C.gold)+pen(O,D,t,C.gold):pen(P,[x,B[1]],t))+
      [[O,'O',8,16],[P,'P',0,-9],[B,'B',-9,14],[D,'D',9,14]].map(([p,n,dx,dy])=>
        dot(...p,3)+text(p[0]+dx,p[1]+dy,n,{size:15})).join('');
  }
  function pyramidSphere(step,t,locale){
    const title=label(250,31,pyramidLabels[locale][step-1]);
    if(step===1)return marker('pyramid-height-from-volume',title+pyramidSection(t,false)+
      formula(358,86,[['1','3'],' × 36h = 54'],part(t,0,.53),25)+
      formula(359,184,['h = ',['9','2']],part(t,.44,1),27));
    if(step===2)return marker('pyramid-sphere-centre-equidistant',title+pyramidSection(t,true)+
      formula(359,83,['z² + 18 = (', ['9','2'],'−z)²'],part(t,0,.56),22)+
      formula(359,187,['z = ',['1','4']],part(t,.46,1),27));
    return marker('pyramid-circumsphere-radius',title+pyramidSection(1,true)+
      formula(359,86,['R = ',['9','2'],' − ',['1','4'],' = ',['17','4']],part(t,0,.56),24)+
      formula(359,187,['17 + 4 = 21'],part(t,.45,1),26));
  }

  const ratioLabels=[
    ['같은 로그를 자연로그의 비로','두 분자와 두 분모 각각 빼기','10을 밑으로 나타내기'],
    ['Change both logarithms to one base','Subtract the numerators and denominators','Write the answer in base ten'],
    ['把两个对数换到同一个底','分子分别相减，分母分别相减','改写成以 10 为底的对数']
  ];
  function logDifference(step,t,locale){
    const title=label(250,31,ratioLabels[locale][step-1]);
    if(step===1)return marker('ratio-common-log-value',title+
      formula(250,115,['y = ',['ln(22x)','ln(20x)'],' = ',['ln(202x)','ln(2x)']],t,27));
    if(step===2)return marker('ratio-subtract-equal-ratios',title+
      formula(250,91,['y = ',['ln(202x) − ln(22x)','ln(2x) − ln(20x)']],part(t,0,.54),25)+
      formula(250,191,['= ',['ln(101÷11)','ln(1÷10)']],part(t,.44,1),25));
    return marker('ratio-invert-both-logarithms',title+
      formula(250,101,['y = log₁₀(',['11','101'],')'],part(t,0,.52),26)+
      formula(250,211,['11 + 101 = 112'],part(t,.45,1),26));
  }

  const gapLabels=[
    ['세 거리의 관계','가능한 소수 간격','시작점과 두 순서의 수'],
    ['Relate the three prime gaps','The possible prime gaps','Count starts and both orders'],
    ['三个质数间隔之间的关系','可能的质数间隔','数出起点及两种顺序']
  ];
  function primeGaps(step,t,locale){
    const title=label(250,31,gapLabels[locale][step-1]);
    if(step===1)return marker('gaps-sum-of-two-shorter-gaps',title+
      pen([82,137],[391,137],t)+dot(82,137,6)+dot(176,137,6)+dot(391,137,6)+
      text(82,163,'i',{size:16})+text(176,163,'j',{size:16})+text(391,163,'k',{size:16})+
      formula(250,216,['(j−i) + (k−j) = k−i'],t,24));
    if(step===2)return marker('gaps-prime-pairs-differ-by-two',title+
      table([['p','3','5','11','17'],['p+2','5','7','13','19']],{left:45,w:82,active:i=>i===1})+
      formula(250,220,['p + 2 ≤ 19'],t,25));
    return marker('gaps-count-two-orders',title+
      table([['p+2','5','7','13','19'],['20−(p+2)','15','13','7','1']],{left:35,w:86,active:i=>i===1})+
      formula(250,213,['2(15 + 13 + 7 + 1) = 72'],t,23));
  }

  const sortedLabels=[
    ['양수 부분과 음수 부분의 합','16번째와 76번째 값의 범위','한계값을 동시에 이루는 배열'],
    ['Totals of the positive and negative terms','Bound the 16th and 76th terms','A list that attains both bounds'],
    ['正数部分与负数部分的和','第 16 项和第 76 项的范围','同时取到两个界的数列']
  ];
  function sortedBounds(step,t,locale){
    const title=label(250,31,sortedLabels[locale][step-1]);
    if(step===1)return marker('sorted-balance-absolute-sums',title+
      formula(250,77,['P − N = 0'],part(t,0,.43),26)+formula(250,146,['P + N = 1'],part(t,.32,.74),26)+
      formula(250,220,['P = N = ',['1','2']],part(t,.63,1),27));
    if(step===2)return marker('sorted-bound-two-positions',title+
      formula(250,79,['16x₁₆ ≥ −', ['1','2'],'  ⇒  x₁₆ ≥ −', ['1','32']],part(t,0,.56),24)+
      formula(250,190,['25x₇₆ ≤ ', ['1','2'],'  ⇒  x₇₆ ≤ ', ['1','50']],part(t,.46,1),24));
    const bars=[[16,C.gold,'−1/32'],[59,C.line,'0'],[25,C.teal,'1/50']];
    let used=0;
    const bar=bars.map(([count,color,v])=>{
      const x=45+used*4.1,w=count*4.1;
      used+=count;
      const value=v==='0'?text(x+w/2,133,'0',{size:16}):formula(x+w/2,129,v[0]==='−'?['−',['1','32']]:[['1','50']],1,15);
      return rect(x,73,w,30,{fill:color,rx:3})+text(x+w/2,93,String(count),{size:16,color:color===C.line?C.ink:C.paper})+value;
    }).join('');
    return marker('sorted-attain-max-gap',title+bar+
      formula(250,183,[['1','50'],' + ',['1','32'],' = ',['41','800']],part(t,0,.58),25)+
      formula(250,231,['41 + 800 = 841'],part(t,.48,1),22));
  }

  const tangentLabels=[
    ['두 원의 공통 접선이 만나는 점','접선의 각과 삼각형의 높이','세 접선이 만드는 삼각형 넓이'],
    ['Where the common tangents meet','The tangent angle and altitude','Area of the triangle of tangents'],
    ['两条公切线的交点','切线角度与三角形的高','三条切线围成的三角形面积']
  ];
  function tangentPicture(step,t){
    const at=([x,y])=>[50+3.1*x,144-3.1*y],P=at([0,0]),small=at([10,0]),large=at([40,0]),T=at([16,0]),
      U=at([16,12]),V=at([16,-12]);
    const fill=step===3?'<polygon points="'+[P,U,V].map(p=>p.join(',')).join(' ')+'" fill="'+C.light+'"/>':'';
    return fill+dot(...small,18.6,{fill:'none',stroke:C.line})+dot(...large,74.4,{fill:'none',stroke:C.line})+
      pen(P,at([31,23.25]),t)+pen(P,at([31,-23.25]),t)+segment(U,V,C.gold,2)+
      segment(P,large,C.muted,1.5)+dot(...T,3,{fill:C.gold})+
      [[P,'P',-11,7],[small,'O₁',-2,19],[large,'O₂',4,19],[T,'T',4,-10]].map(([p,n,x,y])=>
        dot(...p,2.7)+text(p[0]+x,p[1]+y,n,{size:14})).join('');
  }
  function tangentTriangle(step,t,locale){
    const title=label(250,31,tangentLabels[locale][step-1]),art=tangentPicture(step,t);
    if(step===1)return marker('tangent-triangle-centre-distances',title+art+
      formula(369,78,['24 : 6 = 4 : 1'],part(t,0,.49),21)+
      formula(369,171,['PO₁ = 10,  PO₂ = 40'],part(t,.42,1),20));
    if(step===2)return marker('tangent-triangle-altitude',title+art+
      formula(373,81,['sin θ = ',['3','5'],'  ⇒  tan θ = ',['3','4']],part(t,0,.52),20)+
      formula(372,183,['PT = 40 − 24 = 16'],part(t,.43,1),21));
    return marker('tangent-triangle-area',title+art+
      formula(370,90,['16 × ',['3','4'],' = 12'],part(t,0,.54),22)+
      formula(370,190,[['1','2'],'×24×16 = 192'],part(t,.44,1),22));
  }

  const blocksLabels=[
    ['내림값이 바뀌는 경계','두 경계가 연달아 오는 경우','60마다 되풀이되는 여덟 나머지'],
    ['Find where a floor value changes','Find two consecutive boundaries','Eight residues in each block of 60'],
    ['找出向下取整值改变的边界','找出紧邻的两个边界','每 60 个数中的八种余数']
  ];
  function floorBlocks(step,t,locale){
    const title=label(250,31,blocksLabels[locale][step-1]);
    if(step===1)return marker('blocks-floor-change-boundaries',title+
      table([['n','18','19','20','21','22','23','24'],[['⌊',['n','4'],'⌋'],'4','4','5','5','5','5','6'],
        [['⌊',['n','5'],'⌋'],'3','3','4','4','4','4','4'],[['⌊',['n','6'],'⌋'],'3','3','3','3','3','3','4']],
        {left:34,top:54,w:54,h:39,active:(i,j)=>i>0&&(j===3||j===7)})+
      formula(250,237,['4 | n   or   5 | n   or   6 | n'],t,20));
    if(step===2)return marker('blocks-isolated-single-integer',title+
      table([['d(n)','4','5','5','6'],['d(n+1)','5','4','6','5']],{left:48,w:81,active:(i,j)=>i>0&&j>0})+
      formula(250,218,['lcm(4,5,6) = 60'],t,24));
    return marker('blocks-count-unique-values',title+
      table([['4','5','15','24','35','44','54','55']],{left:38,w:53,active:()=>true})+
      formula(250,213,['8 × 10 = 80'],t,29));
  }

  const regionsLabels=[
    ['끝점 순서와 선분의 교차','교점마다 선분이 둘 더 생겨요','오일러 공식으로 닫힌 영역 세기'],
    ['Endpoint order and crossing segments','Each crossing splits two segments','Use Euler’s formula for bounded faces'],
    ['端点顺序与线段相交','每个交点使边数增加二','用欧拉公式数有界区域']
  ];
  function regionsGraph(step,t){
    const A=[[62,74],[62,134],[62,194]],B=[[218,80],[218,188]];
    const x1=[62,58],x2=[62,213],y1=[218,58],y2=[218,213];
    const lines=step===1?pen(A[0],B[1],t)+pen(A[2],B[0],t,C.blue):
      A.map((a,i)=>B.map((b,j)=>pen(a,b,part(t,(i*2+j)/13,(i*2+j+3)/13),i%2?C.blue:C.teal)).join('')).join('');
    const list=[...A,...B].map(p=>dot(...p,4)).join('');
    return segment(x1,x2,C.ink)+segment(y1,y2,C.ink)+lines+list;
  }
  function boundedRegions(step,t,locale){
    const title=label(250,31,regionsLabels[locale][step-1]),art=regionsGraph(step,t);
    if(step===1)return marker('regions-count-pair-crossings',title+art+
      formula(358,97,['C(7,2) × C(5,2)'],part(t,0,.57),22)+formula(358,186,['X = 210'],part(t,.46,1),26));
    if(step===2)return marker('regions-count-vertices-and-edges',title+art+
      formula(359,72,['V = m + n + X'],part(t,0,.41),21)+formula(369,140,['E = mn + 2X + m+n−2'],part(t,.31,.76),19)+
      formula(360,224,['E−V+1 = mn+X−1'],part(t,.62,1),21));
    return marker('regions-euler-bounded-count',title+art+
      formula(356,93,['F = 7·5 + 210 − 1'],part(t,0,.55),21)+formula(355,187,['= 244'],part(t,.45,1),30));
  }

  const chooseLabels=[
    ['조합을 곱의 꼴로 정리','조합의 합을 하나로 묶기','1000으로 나눈 나머지'],
    ['Write one term as a product','Combine the binomial sum','Remainder modulo 1000'],
    ['把一项组合数写成乘积','把组合数之和合成一项','除以 1000 的余数']
  ];
  function choiceSum(step,t,locale){
    const title=label(250,31,chooseLabels[locale][step-1]);
    if(step===1)return marker('choices-nested-combination',title+
      formula(250,86,['C(C(n,2),2)'],part(t,0,.40),26)+
      formula(250,148,['= ',['(n+1)n(n−1)(n−2)','8']],part(t,.30,.76),25)+
      formula(250,224,['= 3C(n+1,4)'],part(t,.62,1),25));
    if(step===2)return marker('choices-hockey-stick',title+
      formula(250,81,['3Σ C(n+1,4) = 3C(42,5)'],part(t,0,.54),24)+
      formula(250,195,['= 42·41·39·38'],part(t,.44,1),25));
    return marker('choices-final-remainder',title+
      formula(250,78,['(40²−4)(40²−1)'],part(t,0,.41),25)+
      formula(250,144,['= 40⁴ − 5·40² + 4'],part(t,.30,.75),25)+
      formula(250,217,['≡ 4  (mod 1000)'],part(t,.62,1),26));
  }

  const reflectionLabels=[
    ['각의 이등분선에 대해 반사','중점 M은 두 점에서 등거리','반각에서 높이 계산','사각형 넓이의 제곱'],
    ['Reflect across the angle bisectors','The midpoint is equidistant','Find the height from the half-angles','Square the quadrilateral’s area'],
    ['关于角平分线作对称','中点到两个点的距离相同','用半角求高','四边形面积的平方']
  ];
  function reflectPicture(step,t){
    const h=Math.sqrt(5),at=([x,y])=>[45+29*x,179-29*y];
    const [A,B,C1,D,M,E,F]=[[0,0],[4/7,6*h/7],[38/7,8*h/7],[7,0],[3,h],[2,0],[4,0]].map(at);
    const pts=[A,B,C1,D],base=pts.map((p,i)=>segment(p,pts[(i+1)%4],C.ink)).join('');
    const mirrors=step===1?pen(A,M,t)+pen(D,M,t)+line(...B,...E,{color:C.gold,dash:'4 3'})+
      line(...C1,...F,{color:C.gold,dash:'4 3'}):step===2?pen(M,E,t)+pen(M,F,t,C.gold):
      step===3?pen(M,at([3,0]),t):pen(A,C1,t);
    return base+mirrors+[[A,'A',-7,15],[B,'B',-10,-9],[C1,'C',11,-9],[D,'D',8,15],[M,'M',0,-9],[E,'B′',0,15],[F,'C′',0,15]].map(([p,n,x,y])=>
      dot(...p,3)+text(p[0]+x,p[1]+y,n,{size:15})).join('');
  }
  function reflectedMidpoint(step,t,locale){
    const title=label(250,31,reflectionLabels[locale][step-1]),art=reflectPicture(step,t);
    if(step===1)return marker('reflection-across-bisectors',title+art+
      formula(357,83,['B′ = (2,0)'],part(t,0,.56),22)+formula(357,183,['C′ = (4,0)'],part(t,.45,1),22));
    if(step===2)return marker('reflection-midpoint-equidistant',title+art+
      formula(363,78,['MB′ = MC′'],part(t,0,.57),24)+formula(362,187,['M = (3,h)'],part(t,.45,1),24));
    if(step===3)return marker('reflection-half-angle-height',title+art+
      formula(362,73,['tan α = ',['h','3'],', tan δ = ',['h','4']],part(t,0,.42),20)+
      formula(361,145,['2 cos 2α − 3 cos 2δ = −1'],part(t,.31,.74),18)+
      formula(362,222,['h² = 5'],part(t,.62,1),25));
    return marker('reflection-area-squared',title+art+
      formula(363,84,['A = 6√5'],part(t,0,.54),24)+formula(363,189,['A² = 180'],part(t,.46,1),26));
  }

  const focusLabels=[
    ['두 타원의 초점과 거리의 합','초점 사이 선분으로 하한 구하기','두 선분이 만나는 점에서 등호'],
    ['The foci and the distance sums','Use focus segments for a lower bound','Equality at the crossing of segments'],
    ['两个椭圆的焦点与距离和','用焦点间的线段求下界','在两条线段的交点取到等号']
  ];
  function focusPicture(step,t){
    const at=([x,y])=>[127+5.3*x,165-5.3*y];
    const [F1,F2,G1,G2,P]=[[-4,0],[4,0],[20,10],[20,12],[14,7.5]].map(at);
    const ellipse=(p,rx,ry)=>'<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="'+C.line+'" stroke-width="1.6"/>';
    const shape=step===1?ellipse(at([0,0]),16*5.3,Math.sqrt(240)*5.3)+ellipse(at([20,11]),Math.sqrt(48)*5.3,7*5.3):'';
    const path=step===1?[F1,F2,G1,G2].map(p=>pen(p,P,t)).join(''):
      pen(F1,G1,t,C.teal)+pen(F2,G2,t,C.gold);
    return shape+path+[[F1,'F₁',-12,13],[F2,'F₂',8,14],[G1,'G₁',13,14],[G2,'G₂',13,-4],[P,'P',3,17]].map(([p,n,x,y])=>
      dot(...p,3)+text(p[0]+x,p[1]+y,n,{size:15})).join('');
  }
  function fociMinimum(step,t,locale){
    const title=label(250,31,focusLabels[locale][step-1]),art=focusPicture(step,t);
    if(step===1)return marker('ellipses-focus-distance-sums',title+art+
      formula(371,90,['PF₁ + PF₂ = 2a'],part(t,0,.55),22)+
      formula(371,186,['PG₁ + PG₂ = 2b'],part(t,.46,1),22));
    if(step===2)return marker('ellipses-triangle-inequality-sums',title+art+
      formula(369,77,['2(a+b) ≥ F₁G₁ + F₂G₂'],part(t,0,.42),18)+
      formula(372,147,['26 + 20 = 46'],part(t,.31,.75),22)+formula(369,219,['a + b ≥ 23'],part(t,.63,1),24));
    return marker('ellipses-crossing-attains-bound',title+art+
      formula(368,79,['P = (14, ',['15','2'],')'],part(t,0,.42),21)+
      formula(369,144,['a = 16, b = 7'],part(t,.31,.73),23)+formula(369,219,['a + b = 23'],part(t,.62,1),24));
  }

  const seriesLabels=[
    ['2022보다 큰 지수의 항 제외','각 변수의 나머지 정하기','합이 9인 네 수의 경우'],
    ['Ignore powers above 2022','Find each variable’s remainder','Count four entries summing to nine'],
    ['忽略高于 2022 次的项','确定每个变量的余数','数出和为 9 的四元组']
  ];
  function integerCoefficient(step,t,locale){
    const title=label(250,31,seriesLabels[locale][step-1]);
    if(step===1)return marker('series-drop-high-numerator-powers',title+
      formula(250,80,['2022 < 2310'],part(t,0,.41),25)+
      formula(250,148,['(1 − x²³¹⁰)⁶ → 1'],part(t,.30,.74),23)+
      formula(250,222,['105a+70b+42c+30d = 2022'],part(t,.61,1),23));
    if(step===2)return marker('series-reduce-four-residues',title+
      table([['mod','2','3','5','7'],['variable','a','b','c','d'],['value','2A','3B','5C+1','7D+3']],
        {left:43,w:83,top:57,h:45,active:i=>i===2})+
      formula(250,226,['210(A+B+C+D) + 132 = 2022'],t,21));
    const separators=[2,6,9];
    return marker('series-stars-and-bars-count',title+
      Array.from({length:12},(_,i)=>separators.includes(i)?segment([62+i*34,77],[62+i*34,131],C.gold,2):
        dot(62+i*34,104,6)).join('')+
      formula(250,181,['A+B+C+D = 9'],part(t,0,.54),23)+
      formula(250,225,['C(12,3) = 220'],part(t,.46,1),23));
  }

  const stampLabels=[
    ['빠지는 금액 없이 잇기','작은 우표부터 필요한 수 고르기','96장으로 가능한 범위 확인','97장이 필요한 세 경우'],
    ['Cover every amount without gaps','Choose counts for the smaller stamps','Find the range covered by 96 stamps','Three cases that require 97 stamps'],
    ['连续覆盖所有金额','从小面额开始选择张数','找出 96 张就够的范围','恰需 97 张的三种情形']
  ];
  function stampCoverage(step,t,locale){
    const title=label(250,31,stampLabels[locale][step-1]);
    if(step===1)return marker('stamps-extend-covered-interval',title+
      formula(250,79,['a = 1,   x ≥ b−1'],part(t,0,.40),24)+
      formula(250,142,['x + by ≥ c−1'],part(t,.30,.75),25)+
      formula(250,223,['x + by + cz ≥ 1000'],part(t,.62,1),24));
    if(step===2)return marker('stamps-count-upper-bound',title+
      formula(250,78,['x = b−1,   y = ⌊', ['c−1','b'], '⌋'],part(t,0,.40),23)+
      formula(250,144,['x + y ≤ c−2  (b ≤ c−2)'],part(t,.30,.75),22)+
      formula(250,220,['x+y+z ≤ c−3 + ⌈', ['1003','c'], '⌉'],part(t,.62,1),22));
    if(step===3)return marker('stamps-exclude-middle-denominations',title+
      formula(250,74,['c ≤ 10  ⇒  97c < 1000'],part(t,0,.42),23)+
      formula(250,142,['12 ≤ c ≤ 87'],part(t,.30,.75),25)+
      formula(250,218,['c(99−c) ≥ 1044 > 1003'],part(t,.62,1),23));
    return marker('stamps-three-least-denominations',title+
      table([['c','11','88','89'],['b','7','87','87'],['96','992','965','974'],['97','1003','1053','1063']],
        {left:50,w:100,h:37,top:53,active:i=>i===3})+
      formula(250,236,['11 + 88 + 89 = 188'],t,23));
  }

  const hexagonLabels=[
    ['위쪽 사각형을 대칭이동하기','등변사다리꼴에서 현의 길이 구하기','높이로 사다리꼴의 넓이 구하기','옆 삼각형 하나의 넓이','세 부분의 넓이 더하기'],
    ['Reflect the upper quadrilateral','Find a chord in the isosceles trapezoid','Use the height to find the trapezoid area','Find the area of a side triangle','Add the three areas'],
    ['对上方四边形作轴对称','求等腰梯形中的弦长','用高求梯形面积','求一个侧边三角形的面积','把三部分的面积相加']
  ];
  function cyclicHexagon(step,t,locale){
    const title=label(250,31,hexagonLabels[locale][step-1]);
    const radii=[(15+Math.sqrt(65))/2,(15-Math.sqrt(65))/2];
    const centre=[7.5,-35/8],radius=Math.hypot(...centre);
    const O1=[0,0],O2=[15,0];
    const pointsOnCircle=(x,r)=>{
      const ux=(centre[0]-x)/radius,uy=centre[1]/radius;
      const along=r*r/(2*radius),offset=Math.sqrt(r*r-along*along);
      return [-1,1].map(side=>[x+along*ux-side*offset*uy,along*uy+side*offset*ux])
        .sort((p,q)=>p[1]-q[1]);
    };
    const [P,B]=pointsOnCircle(0,radii[0]),[D,A]=pointsOnCircle(15,radii[1]);
    const flip=([x,y])=>[15-x,y],Ar=flip(A),Br=flip(B);
    const alongCD=D.map((n,i)=>(n-P[i])/16);
    const aligned=([x,y])=>{
      const dx=x-P[0],dy=y-P[1];
      return [dx*alongCD[0]+dy*alongCD[1],dy*alongCD[0]-dx*alongCD[1]];
    };
    const rotated=([x,y])=>[43+10.2*x,206-10.2*y];
    const at=step===1?([x,y])=>[78+5.9*x,132-5.9*y]:p=>rotated(aligned(p));
    const edge=(a,b,color=C.line,width=2)=>segment(at(a),at(b),color,width);
    const draw=(a,b,progress,color=C.teal)=>pen(at(a),at(b),progress,color);
    const dotted=(a,b,color=C.line)=>line(...at(a),...at(b),{color,width:1.6,dash:'4 4'});
    const polygon=(vertices,fill)=>'<polygon points="'+vertices.map(v=>at(v).join(',')).join(' ')+'" fill="'+fill+'"/>';
    const outline=(vertices,color)=>vertices.map((p,i)=>edge(p,vertices[(i+1)%vertices.length],color)).join('');
    const names=items=>items.map(([p,n,x,y])=> {
      const q=at(p);
      return dot(...q,2.6)+text(q[0]+x,q[1]+y,n,{size:14});
    }).join('');
    const chordCircle=dot(...at(centre),radius*(step===1?5.9:10.2),{fill:'none',stroke:C.line});
    const base=[P,D,O2,O1],oldTop=[O1,B,A,O2],newTop=[O1,Ar,Br,O2];
    if(step===1){
      const axis=dotted([7.5,-13],[7.5,11],C.blue);
      const copies=dotted(B,Br,C.teal)+dotted(A,Ar,C.gold)+
        draw(O1,Ar,part(t,.12,.56))+draw(Ar,Br,part(t,.35,.72))+draw(Br,O2,part(t,.50,.84));
      return marker('hexagon-reflect-across-bisector',title+chordCircle+
        dot(...at(O1),radii[0]*5.9,{fill:'none',stroke:C.line})+
        dot(...at(O2),radii[1]*5.9,{fill:'none',stroke:C.line})+
        polygon(oldTop,'#f4e6dc')+outline(oldTop,C.gold)+outline(base,C.ink)+axis+
        polygon(newTop,C.light)+copies+edge(O1,O2,C.ink)+
        names([[P,'C',-8,14],[D,'D',11,13],[A,'A',7,-8],[B,'B',-8,-11],[Ar,'A′',2,-12],[Br,'B′',13,-9],[O1,'O₁',-13,13],[O2,'O₂',16,-1]])+
        formula(357,103,['O₁ ↔ O₂'],part(t,0,.56),24)+
        formula(357,158,['A′B′ = AB = 2'],part(t,.30,.74),22)+
        formula(357,223,['A′O₁=DO₂, B′O₂=CO₁'],part(t,.59,1),19));
    }

    const trapezoid=[Ar,Br,D,P],leftSide=[P,Ar,O1],rightSide=[Br,D,O2];
    const newLabels=names([[P,'C',-8,13],[D,'D',7,15],[Ar,'A′',-6,-9],[Br,'B′',7,-9]]);
    const centres=names([[O1,'O₁',-10,-6],[O2,'O₂',16,1]]);
    const formed=chordCircle+polygon(trapezoid,C.light)+outline(trapezoid,C.teal);
    if(step===2){
      const congruent=draw(Ar,D,part(t,0,.56),C.blue)+draw(Br,P,part(t,.12,.68),C.blue);
      return marker('hexagon-ptolemy-in-trapezoid',title+formed+edge(O1,O2,C.line)+centres+congruent+newLabels+
        formula(357,78,['A′D=B′C=15'],part(t,.06,.43),22)+
        formula(357,143,['d²+2·16=15²'],part(t,.30,.73),23)+
        formula(357,215,['d²=193'],part(t,.59,1),24));
    }
    if(step===3){
      // The perpendicular foot R is at (16,12) in the rotated trapezoid coordinates.
      const p=rotated([16,12]),d=at(D),corner=at(Ar);
      const angle=Math.atan2(d[1]-corner[1],d[0]-corner[0]);
      const arcRadius=15;
      const arc='M'+(corner[0]+arcRadius)+' '+corner[1]+' A'+arcRadius+' '+arcRadius+' 0 0 1 '+
        (corner[0]+arcRadius*Math.cos(angle))+' '+(corner[1]+arcRadius*Math.sin(angle));
      const labelRadius=arcRadius+7;
      const angleMark=window.GFIELDInk2023.stroke(arc,part(t,.15,.56),C.gold,1.8)+
        text(corner[0]+labelRadius*Math.cos(angle/2),corner[1]+labelRadius*Math.sin(angle/2)+3,
          'α',{size:15,color:C.gold});
      const height=pen(p,d,part(t,.21,.81),C.blue);
      const right=segment([p[0]-7,p[1]],[p[0]-7,p[1]+7],C.blue,1.5)+
        segment([p[0]-7,p[1]+7],[p[0],p[1]+7],C.blue,1.5);
      return marker('hexagon-height-and-trapezoid-area',title+formed+draw(Ar,D,part(t,0,.39),C.gold)+angleMark+
        line(...at(Br),...p,{color:C.blue,width:1.6,dash:'4 4'})+height+right+
        dot(...p,2.6)+text(p[0]+8,p[1]-7,'R',{size:14})+
        text((p[0]+d[0])/2+12,(p[1]+d[1])/2+5,'12',{size:16,color:C.blue})+newLabels+
        formula(357,77,['cos α = ',['3','5'],', sin α = ',['4','5']],part(t,0,.47),21)+
        formula(357,143,['DR = 15·',['4','5'],' = 12'],part(t,.35,.77),22)+
        formula(357,214,[['1','2'],'(2+16)·12 = 108'],part(t,.64,1),20));
    }
    const sides=polygon(leftSide,'#f4e6dc')+polygon(rightSide,'#f4e6dc')+
      outline(leftSide,C.gold)+outline(rightSide,C.gold)+newLabels+centres;
    if(step===4)return marker('hexagon-side-triangle-area',title+formed+sides+
      draw(Br,O2,part(t,0,.31),C.gold)+draw(O2,D,part(t,.12,.44),C.gold)+
      formula(357,65,['∠B′O₂D=180°−α'],part(t,0,.37),20)+
      formula(357,117,['193=15²−',['4r₁r₂','5']],part(t,.24,.63),20)+
      formula(357,173,['r₁r₂=40'],part(t,.49,.83),22)+
      formula(357,225,[['1','2'],'·40·',['4','5'],' = 16'],part(t,.70,1),20));
    const answer=part(t,.53,.91);
    return marker('hexagon-add-three-areas',title+formed+sides+
      text(...rotated([3.35,7.38]),'16',{size:16,color:C.gold})+
      text(...rotated([8,5.0]),'108',{size:20,color:C.teal})+
      text(...rotated([14.25,4.9]),'16',{size:16,color:C.gold})+
      formula(357,105,['108+16+16'],part(t,0,.65),23)+
      formula(357,189,['140'],answer,31)+window.GFIELDInk2023.ring(357,194,34,18,part(t,.85,1),C.gold));
  }

  const scenes={1:audienceCount,2:bracketProbability,3:pyramidSphere,4:logDifference,5:primeGaps,
    6:sortedBounds,7:tangentTriangle,8:floorBlocks,9:boundedRegions,10:choiceSum,
    11:reflectedMidpoint,12:fociMinimum,13:integerCoefficient,14:stampCoverage,15:cyclicHexagon};
  for(const [n,count] of [[1,3],[2,4],[3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[9,3],[10,3],[11,4],[12,3],[13,3],[14,4],[15,5]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEII2022=Object.freeze(scenes);
})();
