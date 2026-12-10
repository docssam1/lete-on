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

  const isoscelesLabels=[
    ['이등변삼각형의 밑각과 외각','점 D에서 이웃한 각','밑각 세 개를 같은 각으로 표시','삼각형의 내각의 합 이용'],
    ['Trace the base and exterior angles','Use the straight angle at D','Follow the three equal base angles','Use the triangle angle sum'],
    ['找出底角与外角','利用 D 点的平角','标出三个相等的底角','利用三角形内角和']
  ];
  function traceIsoscelesAngles(step,t,locale){
    const h=title(isoscelesLabels[locale][step-1]),rise=.5*Math.tan(3*Math.PI/7),leg=Math.hypot(.5,rise);
    const A=[125,42],B=[82,42+86*rise],D=[168-43/leg**2,42+86*rise*(1-1/leg**2)],E=[125-43/leg,42+86*rise/leg],F=[168,B[1]];
    const edges=[[A,B],[A,F],[B,F],[E,D],[B,D]];
    const equal=[[A,E],[E,D],[D,B],[B,F]];
    const active=[
      [[A,E],[E,D]], [[E,D],[D,B]], [[D,B],[B,F],[A,B],[A,F]], [[A,B],[B,F],[F,A]]
    ][step-1];
    const tick=(a,b)=>{
      const center=a.map((v,i)=>(v+b[i])/2);
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const delta=[6*(b[1]-a[1])/length,6*(a[0]-b[0])/length];
      return segment(center.map((v,i)=>v-delta[i]),center.map((v,i)=>v+delta[i]),C.gold);
    };
    const fig=h+edges.map(([a,b])=>segment(a,b,C.muted)).join('')+
      active.map(([a,b])=>pen(a,b,t)).join('')+equal.map(([a,b])=>tick(a,b)).join('')+
      [[A,'A',0,-8],[B,'B',-10,17],[F,'C',11,17],[D,'D',13,0],[E,'E',-13,0]].map(([p,n,x,y])=>node(...p,n,x,y)).join('');
    const pair=(top,bottom)=>fig+formula(340,91,[top],part(t,0,.60),22)+formula(340,184,[bottom],part(t,.44,1),22);
    if(step===1)return marker('angle-chain-first-isosceles',pair('∠ADE=α','∠DEB=2α'));
    if(step===2)return marker('angle-chain-angles-at-d',pair('∠EDB=180°−4α','∠BDC=3α'));
    if(step===3)return marker('angle-chain-equal-final-base-angles',pair('∠BCD=∠BDC=3α','∠ABC=∠BCD=3α'));
    return marker('angle-chain-triangle-sum',fig+
      formula(340,89,['α+3α+3α=180°'],part(t,0,.45),21)+
      formula(341,157,['∠ABC=', ['540°','7']],part(t,.32,.74),22)+
      formula(340,223,['540+7=547'],part(t,.60,1),22));
  }

  const geometricLogLabels=[
    ['로그의 밑을 2로 통일','등비수열의 가운데 항','공비가 양수가 되는 해','공비 확인과 분수 계산'],
    ['Express all logs in base two','Use the middle term of the progression','Keep the positive-ratio solution','Check the ratio and evaluate x'],
    ['把对数统一为以 2 为底','利用等比数列的中间项','保留公比为正的解','检验公比并求 x']
  ];
  function logarithmicProgression(step,t,locale){
    const h=title(geometricLogLabels[locale][step-1]);
    if(step===1)return marker('log-progression-change-bases',h+
      formula(250,91,['t=log₂ x'],part(t,0,.51),25)+
      formula(250,192,[['1+t','3'],', ',['t','2'],', t'],part(t,.40,1),29));
    if(step===2)return marker('log-progression-middle-term-squared',h+
      formula(250,131,['(',['t','2'],')² = ', ['t(1+t)','3']],t,30));
    if(step===3)return marker('log-progression-discard-zero',h+
      formula(250,79,['t=0 ⇒ r=0'],part(t,0,.37),26)+
      formula(250,146,['t≠0 ⇒ 3t=4+4t'],part(t,.25,.73),23)+
      formula(250,222,['t=−4'],part(t,.61,1),29));
    return marker('log-progression-check-ratio',h+
      formula(250,76,['−1 → −2 → −4,  r=2'],part(t,0,.42),23)+
      formula(250,155,['x=2⁻⁴=', ['1','16']],part(t,.27,.79),27)+
      formula(250,231,['1+16=17'],part(t,.63,1),26));
  }

  const baseComparisonLabels=[
    ['두 진법의 각 자릿값 비교','맨 앞자리의 최솟값','a=5일 때 나머지 두 자리','십진법으로 확인'],
    ['Compare place values in both bases','Find the minimum leading digit','Find the other digits when a=5','Verify the decimal value'],
    ['比较两种进制的位值','确定首位数字的最小值','当 a=5 时确定其余两位','核对十进制值']
  ];
  function compareTwoBases(step,t,locale){
    const h=title(baseComparisonLabels[locale][step-1]);
    if(step===1)return marker('two-bases-align-place-values',h+
      table([['11','—','a·121','b·11','c'],['8','512','b·64','c·8','a']],42,57,83,48,(i,j)=>j===0)+
      formula(250,207,['120a=512+53b+7c'],t,25));
    if(step===2)return marker('two-bases-leading-digit-minimum',h+
      formula(250,92,['120a ≥ 512'],part(t,0,.59),27)+formula(250,189,['a ≥ 5'],part(t,.45,1),29));
    if(step===3)return marker('two-bases-test-second-digit',h+
      formula(250,77,['53b+7c=88'],part(t,0,.50),25)+
      table([['b','0','1','≥2'],['53b+7c','≤49','88','≥106']],39,106,105,48,(i,j)=>j===2)+
      formula(250,239,['b=1, c=5'],part(t,.48,1),22));
    return marker('two-bases-decimal-verification',h+
      formula(250,87,['(515)₁₁=121·5+11+5=621'],part(t,0,.63),25)+
      formula(250,187,['(1155)₈=512+64+40+5=621'],part(t,.43,1),23));
  }

  const suffixDivisorLabels=[
    ['끝 네 자리와 앞부분 분리','2020의 약수와 각 자리 수의 합','모든 수의 자릿수 합'],
    ['Separate the four-digit suffix','List the divisors and their digit sums','Add the digit sums of all numbers'],
    ['分开末四位与前面的数字','列出 2020 的因数及各数位和','求所有数的数位和']
  ];
  function sumSuffixDivisorDigits(step,t,locale){
    const h=title(suffixDivisorLabels[locale][step-1]);
    if(step===1)return marker('suffix-divisors-factor-out-prefix',h+
      formula(250,88,['N=10000k+2020'],part(t,0,.60),28)+
      formula(250,188,['k ∣ N  ⇔  k ∣ 2020'],part(t,.44,1),27));
    if(step===2)return marker('suffix-divisors-list-digit-sums',h+
      formula(250,62,['2020=2²·5·101'],part(t,0,.38),23)+
      table([['1','2','4','5','10','20'],['1','2','4','5','1','2']],48,87,67,33,(i,j)=>i===1)+
      table([['101','202','404','505','1010','2020'],['2','4','8','10','2','4']],48,163,67,33,(i,j)=>i===1)+
      formula(250,252,['15+30=45'],part(t,.43,1),23));
    return marker('suffix-divisors-add-twelve-suffixes',h+
      formula(250,92,['2+0+2+0=4'],part(t,0,.57),27)+
      formula(250,195,['45+12·4=93'],part(t,.40,1),28));
  }

  const cardArrangementLabels=[
    ['카드 하나를 골라 돌아갈 자리 정하기','한 번의 교환에 두 가지 삭제가 가능','두 번 센 배치 정리','증가와 감소의 경우 합치기'],
    ['Choose a card and an insertion point','Two deletions can fix one swap','Subtract the duplicate counts','Combine increasing and decreasing rows'],
    ['选择一张牌和一个插入位置','交换一对相邻牌时有两种删法','减去重复计数','合并递增与递减的排列']
  ];
  function arrangeCardsWithOneDeletion(step,t,locale){
    const h=title(cardArrangementLabels[locale][step-1]);
    if(step===1)return marker('card-rows-insert-chosen-card',h+
      table([['1','2','3','5','6']],91,108,64,60)+
      [0,1,2,3,4,5].map(i=>dot(93+63*i,187,4,{color:C.teal})).join('')+
      rect(216,42,67,50,{fill:C.light,stroke:C.teal})+formula(250,75,['4'],t,24)+
      formula(250,234,['6·6=36'],part(t,.42,1),26));
    if(step===2)return marker('card-rows-two-deletions-one-inversion',h+
      table([['1','2','4','3','5','6']],60,51,64,50,(i,j)=>j===2||j===3)+
      table([['1','2','3','5','6'],['1','2','4','5','6']],91,132,64,49,(i,j)=>j===2));
    if(step===3)return marker('card-rows-remove-duplicate-constructions',h+
      table([['1 2 3 4 5 6','6 → 1'],['2 1 3 4 5 6, …','5·(2 → 1)']],61,64,189,52,(i,j)=>j===1)+
      formula(250,220,['36−5−5=26'],t,28));
    return marker('card-rows-double-by-reversal',h+
      table([['1','2','3','4','5','6'],['6','5','4','3','2','1']],60,65,64,51,(i,j)=>j>0&&j<5)+
      formula(250,221,['26+26=52'],t,28));
  }

  const spheresLabels=[
    ['단면에서 구멍의 반지름 표시','두 구의 중심 거리','높이 차를 제곱해 식 정리','구의 반지름 제곱'],
    ['Show the hole radii in cross-section','Connect the centers of the spheres','Expand the squared height difference','Find the squared sphere radius'],
    ['在截面中标出圆孔半径','连接两个球心','展开高度差的平方','求球的半径平方']
  ];
  function spheresOnHoledBoard(step,t,locale){
    const h=title(spheresLabels[locale][step-1]),scale=21,r=Math.sqrt(160/13),base=202;
    const O=[92,base-scale*Math.sqrt(r*r-1)],P=[239,base-scale*Math.sqrt(r*r-4)];
    const foot=[O[0],base],edge=[O[0]+scale,base],reach=[P[0],O[1]];
    const circle=([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r*scale+'" fill="none" stroke="'+C.line+'" stroke-width="2"/>';
    const holes=segment([15,base],[foot[0]-scale,base],C.muted)+segment(edge,[P[0]-2*scale,base],C.muted)+segment([P[0]+2*scale,base],[329,base],C.muted);
    const fig=h+circle(O)+circle(P)+holes+node(...O,'O',-12,-7)+node(...P,'P',9,-8);
    if(step===1)return marker('sphere-hole-section-height',fig+
      pen(O,foot,t)+pen(foot,edge,t,C.gold)+pen(O,edge,t)+
      formula(101,225,['a'],t,19)+
      formula(403,100,['h²+a²=r²'],part(t,0,.60),21)+
      formula(403,187,['h=√(r²−a²)'],part(t,.41,1),19));
    if(step===2)return marker('sphere-centers-pythagorean-distance',fig+
      pen(O,P,t)+segment(O,reach,C.gold)+segment(reach,P,C.gold)+
      formula(162,112,['7'],t,19)+
      formula(405,100,['OP=2r'],part(t,0,.59),22)+
      formula(405,187,['49+Δh²=4r²'],part(t,.41,1),18));
    if(step===3)return marker('sphere-eliminate-radical',h+
      formula(250,90,['√((r²−1)(r²−4))=22−r²'],part(t,0,.60),25)+
      formula(250,189,['39r²=480'],part(t,.44,1),28));
    return marker('sphere-verify-positive-root',h+
      formula(250,91,['22−r²>0'],part(t,0,.45),24)+
      formula(250,158,['r²=', ['160','13']],part(t,.31,.73),28)+
      formula(250,233,['160+13=173'],part(t,.61,1),24));
  }

  const committeeLabels=[
    ['위원회에서 두 인원수 맞추기','빠진 여성과 선택한 남성을 함께 세기','전체 경우의 수를 소인수분해'],
    ['Pair the two member counts','Count selected men and unselected women','Factor the total into primes'],
    ['确定两组入选人数','合计入选男性与未入选女性','分解总数的质因数']
  ];
  function countCommitteeByComplement(step,t,locale){
    const h=title(committeeLabels[locale][step-1]);
    const headings=[['남성','여성','합계'],['Men','Women','Total'],['男性','女性','合计']][locale];
    if(step===1)return marker('committee-fix-two-group-sizes',h+
      table([headings.slice(0,2),['k','k+1'],['C(11,k)','C(12,k+1)']],68,52,182,47,(i,j)=>i===1)+
      formula(250,233,['∑ C(11,k)·C(12,k+1)'],t,24));
    if(step===2)return marker('committee-choose-unselected-complement',h+
      table([headings,['k','11−k','11'],['11','12','23']],52,57,132,46,(i,j)=>j===2)+
      formula(250,235,['C(23,11)'],t,29));
    return marker('committee-factor-binomial',h+
      formula(250,92,['C(23,11)=2·7·13·17·19·23'],part(t,0,.62),24)+
      formula(250,185,['2+7+13+17+19+23=81'],part(t,.41,1),25));
  }

  const bugWalkLabels=[
    ['한 걸음마다 반시계 방향으로 60°','이동 벡터의 합과 극한점','출발점에서 극한점까지의 거리'],
    ['Rotate each step 60° counterclockwise','Add displacements to reach the limit','Find the distance to the limit'],
    ['每一步逆时针旋转 60°','把位移相加得到极限点','求到极限点的距离']
  ];
  function sumBugDisplacements(step,t,locale){
    const h=title(bugWalkLabels[locale][step-1]),origin=[32,188],limit=[32+5*27,188-5/Math.sqrt(3)*27];
    const positions=Array.from({length:8}).reduce((points,_,i)=>{
      const prev=points.at(-1),angle=i*Math.PI/3,length=135/2**i;
      return [...points,[prev[0]+length*Math.cos(angle),prev[1]-length*Math.sin(angle)]];
    },[origin]);
    const walk=positions.slice(1).map((p,i)=>pen(positions[i],p,part(t,i*.10,.27+i*.10),i%2===0?C.teal:C.gold)).join('');
    const fig=h+segment([32,205],[241,205],C.line)+node(...origin,'O',0,16);
    if(step===1)return marker('bug-turn-and-halve',fig+walk+
      formula(105,159,['5'],t,20)+formula(224,169,['60°'],part(t,.28,.83),21)+
      formula(360,137,['z=', ['1+i√3','4']],part(t,.43,1),25));
    if(step===2)return marker('bug-geometric-displacements',fig+walk+node(...limit,'P',-8,-12)+
      formula(365,78,['P=5+5z+5z²+⋯'],part(t,0,.54),21)+
      formula(365,185,['P=', ['5','1−z']],part(t,.39,1),25));
    return marker('bug-modulus-squared',fig+walk+pen(origin,limit,t)+node(...limit,'P',-8,-12)+
      formula(360,70,['|1−z|²=', ['3','4']],part(t,0,.43),22)+
      formula(360,143,['OP²=', ['100','3']],part(t,.28,.74),23)+
      formula(360,222,['100+3=103'],part(t,.59,1),24));
  }

  const divisorChainLabels=[
    ['약수를 두 소인수의 지수로 표현','각각 감소하지 않는 지수 삼중쌍 세기','독립인 두 확률 곱하기'],
    ['Represent each divisor by two exponents','Count the nondecreasing exponent triples','Multiply the independent probabilities'],
    ['用两个质因数的指数表示因数','数出不下降的指数三元组','把两个独立的概率相乘']
  ];
  function countDivisibilityChains(step,t,locale){
    const h=title(divisorChainLabels[locale][step-1]);
    if(step===1)return marker('divisor-chain-factor-sample-space',h+
      formula(250,77,['20⁹=2¹⁸·5⁹'],part(t,0,.51),25)+
      table([['2','0…18','19'],['5','0…9','10']],70,126,120,46,(i,j)=>j===2));
    if(step===2)return marker('divisor-chain-monotone-exponents',h+
      table([['2','a₁','≤ a₂','≤ a₃'],['5','b₁','≤ b₂','≤ b₃']],62,61,94,51,(i,j)=>j===3)+
      formula(250,220,['C(21,3) · C(12,3)'],t,27));
    return marker('divisor-chain-combine-independent-probabilities',h+
      formula(250,119,[['C(21,3)','19³'],' · ',['C(12,3)','10³'],' = ',['77','1805']],part(t,0,.70),24)+
      formula(250,217,['m=77'],part(t,.57,1),26));
  }

  const powersDivisibilityLabels=[
    ['두 수를 나누는 소인수의 범위','소인수의 지수 비교','합이 407 이하일 때 n 결정','가능한 m을 작은 것부터 확인'],
    ['Bound every common prime factor','Compare the prime exponents','Determine n under the bound 407','Test candidate values of m in order'],
    ['限制两数共有的质因数','比较同一质因数的指数','在和不超过 407 时确定 n','从小到大检验 m']
  ];
  function comparePowersDivisibility(step,t,locale){
    const h=title(powersDivisibilityLabels[locale][step-1]);
    if(step===1)return marker('power-divisibility-prime-at-least-eleven',h+
      formula(250,78,['p ∣ n ⇒ p ∣ m ⇒ p ∣ m+n'],part(t,0,.53),23)+
      formula(250,151,['210=2·3·5·7'],part(t,.31,.73),23)+
      formula(250,227,['p ≥ 11'],part(t,.60,1),27));
    if(step===2)return marker('power-divisibility-compare-valuation-products',h+
      table([['','n','m'],['p','a','b'],['νₚ','an','bm']],54,52,130,46,(i,j)=>i===2&&j>0)+
      formula(250,225,['bm≥an,  a>b≥1'],t,23));
    if(step===3)return marker('power-divisibility-bound-n',h+
      formula(250,78,['p³>407 ⇒ (a,b)=(2,1)'],part(t,0,.43),22)+
      formula(250,148,['407≥m+n≥3n≥3p²'],part(t,.30,.73),23)+
      formula(250,224,['p=11, n=121'],part(t,.60,1),25));
    return marker('power-divisibility-test-candidates',h+
      table([['m','242','253','264','275','286'],['m+121','363','374','385','396','407'],['gcd','3','2','35','6','1']],35,58,72,43,(i,j)=>j===5)+
      formula(250,236,['286+121=407'],t,26));
  }

  const compositionLabels=[
    ['두 함수값이 같은 조건','한 근만 지정하는 경우','서로 다른 두 근을 갖는 경우','조건에 맞는 정수 순서쌍 합계'],
    ['Find when the inner values agree','Count the case with one fixed root','Use the sum of two distinct roots','Add the counts of integer pairs'],
    ['找出两个内层函数值相同的条件','数只有一个指定根的情况','使用两个不同根的和','合计符合条件的整数对']
  ];
  function classifyComposedPolynomialRoots(step,t,locale){
    const h=title(compositionLabels[locale][step-1]);
    if(step===1)return marker('composition-write-inner-values',h+
      formula(250,79,['u=4+2a+b'],part(t,0,.42),24)+
      formula(250,145,['v=16+4a+b'],part(t,.30,.74),24)+
      formula(250,223,['u=v ⇔ a=−6'],part(t,.61,1),26));
    if(step===2)return marker('composition-count-one-root',h+
      table([['b','−10…10','21'],['c','−10…10','21']],55,63,130,49,(i,j)=>j===2)+
      formula(250,218,['21²=441'],t,28));
    if(step===3)return marker('composition-use-two-roots',h+
      formula(250,82,['c=−(u+v)=−(20+6a+2b)'],part(t,0,.58),25)+
      formula(250,184,['−15≤3a+b≤−5'],part(t,.40,1),27));
    return marker('composition-add-two-cases',h+
      table([['a','−8','−7','−5','−4','−3','−2','−1','0','1'],['# b','2','5','11','11','11','11','9','6','3']],35,69,43,54,(i,j)=>i===1&&j>0)+
      formula(250,225,['441+69=510'],t,27));
  }

  const valuationLabels=[
    ['3과 7의 거듭제곱 지수','5로 나눈 나머지의 주기','5의 거듭제곱 지수','최소 n의 약수 개수'],
    ['Find the exponents at 3 and 7','Find the remainder cycle modulo 5','Find the exponent at 5','Count divisors of the minimum n'],
    ['求 3 和 7 的指数','找出模 5 的余数周期','求 5 的指数','数最小 n 的因数']
  ];
  function liftPrimeValuations(step,t,locale){
    const h=title(valuationLabels[locale][step-1]);
    if(step===1)return marker('valuation-difference-factor-147',h+
      formula(250,80,['149−2=3·7²'],part(t,0,.46),24)+
      table([['3','1+ν₃(n)'],['7','2+ν₇(n)']],88,124,162,50,(i,j)=>j===1));
    if(step===2)return marker('valuation-order-four-mod-five',h+
      table([['n','1','2','3','4'],['2ⁿ mod 5','2','4','3','1'],['149ⁿ mod 5','4','1','4','1']],37,55,85,43,(i,j)=>j===4)+
      formula(250,224,['4 ∣ n'],t,27));
    if(step===3)return marker('valuation-lift-after-fourth-power',h+
      formula(250,78,['149⁴−2⁴ ≡ −15 (mod 25)'],part(t,0,.43),22)+
      formula(250,146,['ν₅(149⁴ᵏ−2⁴ᵏ)=1+ν₅(k)'],part(t,.26,.74),24)+
      formula(250,222,['5⁴ ∣ k'],part(t,.60,1),25));
    return marker('valuation-count-divisors',h+
      formula(250,89,['n=2²·3²·5⁴·7⁵'],part(t,0,.59),27)+
      formula(250,185,['3·3·5·6=270'],part(t,.42,1),27));
  }

  const bisectorsLabels=[
    ['각의 이등분선으로 BC 나누기','호의 중점 E와 수직이등분선','F까지 표시하고 EF의 길이 구하기','반각의 탄젠트 구하기','삼각형 AEF의 넓이'],
    ['Split BC by the angle bisector','Find the arc midpoint E','Add F and express the length EF','Calculate the two half-angle tangents','Find the area of triangle AEF'],
    ['用角平分线分出 BC 两段','找出弧的中点 E','标出 F 并表示 EF 的长度','求两个半角的正切','求三角形 AEF 的面积']
  ];
  function intersectTriangleBisectors(step,t,locale){
    const h=title(bisectorsLabels[locale][step-1]),A=[.5,Math.sqrt(63)/2],B=[0,0],D=[2,0],F1=[5,0],M=[1.25,A[1]/2];
    const perpendicular=[-A[1]/Math.sqrt(18),-1.5/Math.sqrt(18)],halfAD=Math.sqrt(18)/2;
    const E=M.map((v,i)=>v-perpendicular[i]*halfAD*Math.sqrt(7)/3);
    const F=M.map((v,i)=>v+perpendicular[i]*halfAD/Math.sqrt(7));
    const at=([x,y])=>[32+44*x,227-44*y];
    const edge=(p,q,ink)=>segment(at(p),at(q),ink),trace=(p,q,color=C.teal)=>pen(at(p),at(q),t,color);
    const label=(p,n,dx=0,dy=-9)=>node(...at(p),n,dx,dy);
    const fig=h+edge(A,B,C.muted)+edge(B,F1,C.muted)+edge(A,F1,C.muted)+edge(A,D,C.line)+
      label(A,'A')+label(B,'B',-5,16)+label(D,'D',0,16)+label(F1,'C',6,16);
    if(step===1)return marker('angle-bisectors-split-opposite-side',fig+trace(A,D)+
      formula(370,90,['BD=2, DC=3'],part(t,0,.58),22)+
      formula(370,184,['AD²=24−6=18'],part(t,.41,1),21));
    // Each arc passes through the point where the angle bisector meets the circle.
    const midpointArc=(P,r,sweep,color)=>{
      const command='A'+r+','+r+' 0 0 '+sweep+' ';
      return '<path d="M'+at(A).join(',')+command+at(P).join(',')+command+at(D).join(',')+
        '" fill="none" stroke="'+color+'" stroke-dasharray="4 4"/>';
    };
    const eLine=midpointArc(E,44*4*Math.sqrt(18)/(2*A[1]),1,C.gold)+
      trace(B,E)+edge(E,M,C.gold)+label(M,'M',-10,15)+label(E,'E',11,-5);
    if(step===2)return marker('angle-bisectors-construct-e',fig+eLine+
      formula(370,90,['EA=ED'],part(t,0,.55),24)+formula(370,184,['EM ⟂ AD'],part(t,.43,1),24));
    if(step===3)return marker('angle-bisectors-add-f',fig+eLine+midpointArc(F,44*6*Math.sqrt(18)/(2*A[1]),0,C.gold)+trace(F1,F)+edge(F,M,C.gold)+label(F,'F',-12,-7)+
      formula(373,91,['∠EAD=', ['B','2']],part(t,0,.55),20)+
      formula(373,184,['∠FAD=', ['C','2']],part(t,.41,1),20));
    if(step===4)return marker('angle-bisectors-use-half-angle-tangents',h+
      formula(250,81,['cos B=', ['1','8'],', cos C=', ['3','4']],part(t,0,.59),25)+
      formula(250,184,['tan ',['B','2'],' + tan ',['C','2'],' = ', ['10√7','21']],part(t,.40,1),25));
    return marker('angle-bisectors-compute-area',h+
      formula(250,87,['[AEF]=', ['AM·EF','2'],' = ',['15√7','14']],part(t,0,.65),27)+
      formula(250,190,['15+7+14=36'],part(t,.46,1),26));
  }

  const rootPairLabels=[
    ['합이 같은 두 근의 쌍','3과 4가 같은 쌍에 있는 경우','3과 4가 다른 쌍에 있는 경우','다른 쌍의 두 근으로 조건 확인','두 제곱의 합'],
    ['Group the four roots into pairs','Put 3 and 4 in the same pair','Put 3 and 4 in different pairs','Check the roots for different pairs','Add the two squares'],
    ['把四个根分成两对','3 与 4 在同一对','3 与 4 在不同对','检验不同对时的四个根','把两个平方值相加']
  ];
  function pairComposedQuadraticRoots(step,t,locale){
    const h=title(rootPairLabels[locale][step-1]);
    if(step===1)return marker('quadratic-pairs-fixed-root-sum',h+
      formula(250,88,['P(x)=x²−sx+q'],part(t,0,.48),25)+
      table([['P(x)=r₁','x₁+x₂=s'],['P(x)=r₂','x₃+x₄=s']],66,133,184,50,(i,j)=>j===1));
    if(step===2)return marker('quadratic-pairs-three-four-together',h+
      table([['3','4','3+4=7'],['a','b','a+b=7']],69,46,121,46,(i,j)=>j===2)+
      formula(250,178,['q²−30q+228=0'],part(t,0,.57),23)+
      formula(250,234,['q=15+i√3'],part(t,.41,1),22));
    if(step===3)return marker('quadratic-pairs-three-four-separate',h+
      table([['3','s−3','s'],['4','s−4','s']],69,46,121,46,(i,j)=>j===1)+
      formula(250,174,['P(3)+P(4)=s'],part(t,0,.57),23)+
      formula(250,231,['q=4s−', ['25','2']],part(t,.41,1),22));
    if(step===4)return marker('quadratic-pairs-use-root-product',h+
      formula(250,79,['(s−', ['7','2'],')·', ['7','2'],' = 4s−', ['25','2']],part(t,0,.46),23)+
      formula(250,148,['s=', ['1','2']],part(t,.28,.73),22)+
      formula(250,222,['3 ↔ −', ['5','2'],',  4 ↔ −', ['7','2']],part(t,.61,1),21));
    return marker('quadratic-pairs-add-possible-squares',h+
      formula(250,91,['a+b ∈ {7, −6}'],part(t,0,.55),25)+
      formula(250,189,['7²+(−6)²=85'],part(t,.41,1),27));
  }

  const orthocenterLabels=[
    ['접선은 반지름에 수직','현 위에서 H의 위치','외접원의 반지름과 BC의 중점','밑변 BC와 높이','삼각형 ABC의 넓이'],
    ['Find the tangent direction','Locate H along the chord','Find the radius and the midpoint of BC','Find base BC and the height','Find the area of triangle ABC'],
    ['确定切线的方向','找出 H 在弦上的位置','求半径与 BC 的中点','求底 BC 与对应的高','求三角形 ABC 的面积']
  ];
  function orthocenterTangentChord(step,t,locale){
    const titleLine=title(orthocenterLabels[locale][step-1]),R=21/(2*Math.sqrt(5)),height=R-Math.sqrt(5);
    const O=[0,0],A=[0,R],H=[-2,height],X=[-4,height],Y=[4,height],M=[-1,-Math.sqrt(5)/2];
    const U=[-Math.sqrt(5)/3,2/3],halfSide=Math.sqrt(99/5);
    const B=M.map((v,i)=>v+halfSide*U[i]),D=M.map((v,i)=>v-halfSide*U[i]),J=M.map((v,i)=>v+(A[1]*U[1])*U[i]);
    const at=([x,y])=>[131+20*x,151-20*y],edge=(p,q,ink)=>segment(at(p),at(q),ink);
    const trace=(p,q,color=C.teal)=>pen(at(p),at(q),t,color),label=(p,n,dx=0,dy=-8)=>node(...at(p),n,dx,dy);
    const fig=titleLine+'<circle cx="131" cy="151" r="'+20*R+'" fill="none" stroke="'+C.line+'" stroke-width="2"/>'+
      edge(A,B,C.muted)+edge(B,D,C.muted)+edge(D,A,C.muted)+
      label(A,'A')+label(B,'B',-13,0)+label(D,'C',10,12)+label(O,'O',8,13)+label(H,'H',0,-9);
    if(step===1)return marker('orthocenter-chord-direction',fig+
      trace(O,A,C.gold)+trace(X,Y)+formula(369,89,['H=A+B+C'],part(t,0,.55),22)+
      formula(369,181,['XY ⟂ OA'],part(t,.41,1),24));
    const chord=edge(X,Y,C.teal)+label(X,'X',-8,-6)+label(Y,'Y',8,-6);
    if(step===2)return marker('orthocenter-chord-midpoint',fig+chord+trace(H,A)+
      formula(367,89,['XY=2+6=8'],part(t,0,.57),23)+
      formula(367,182,['R−h=√(9−4)=√5'],part(t,.42,1),19));
    if(step===3)return marker('orthocenter-circumradius-from-chord',fig+chord+trace(O,M,C.gold)+label(M,'M',-4,14)+
      formula(367,80,['R²−h²=16'],part(t,0,.43),22)+
      formula(367,148,['R=', ['21','2√5']],part(t,.30,.76),22)+
      formula(367,226,['OM=', ['3','2']],part(t,.62,1),22));
    if(step===4)return marker('orthocenter-base-and-altitude',fig+trace(B,D)+trace(A,J,C.gold)+edge(O,M,C.line)+label(M,'M',9,12)+label(J,'J',-10,5)+
      formula(367,88,['BC=2√(', ['99','5'],')'],part(t,0,.56),21)+
      formula(367,184,['AJ=5'],part(t,.41,1),26));
    return marker('orthocenter-finish-area',titleLine+
      formula(250,91,['[ABC]=', ['1','2'],'·BC·5=3√55'],part(t,0,.64),26)+
      formula(250,189,['3+55=58'],part(t,.44,1),27));
  }

  const scenes={1:traceIsoscelesAngles,2:logarithmicProgression,3:compareTwoBases,4:sumSuffixDivisorDigits,
    5:arrangeCardsWithOneDeletion,6:spheresOnHoledBoard,7:countCommitteeByComplement,8:sumBugDisplacements,
    9:countDivisibilityChains,10:comparePowersDivisibility,11:classifyComposedPolynomialRoots,
    12:liftPrimeValuations,13:intersectTriangleBisectors,14:pairComposedQuadraticRoots,15:orthocenterTangentChord};
  for(const [n,count] of [[1,4],[2,4],[3,4],[4,3],[5,4],[6,4],[7,3],[8,3],[9,3],[10,4],[11,4],[12,4],[13,5],[14,5],[15,5]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEI2020=Object.freeze(scenes);
})();
