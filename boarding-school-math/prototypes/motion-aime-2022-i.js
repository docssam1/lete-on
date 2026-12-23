(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const label=(x,y,s)=>text(x,y,s,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=23)=>write(x,y,parts,t,{size,color:C.teal});
  const marker=(name,body)=>group(body,'data-mark="'+name+'"');
  const segment=(a,b,color=C.line,width=2)=>line(...a,...b,{color,width});
  const pen=(a,b,t,color=C.teal)=>segment(a,a.map((v,i)=>mix(v,b[i],t)),color,3);
  const node=(x,y,s,dx=0,dy=-10)=>dot(x,y,3)+text(x+dx,y+dy,s,{size:15});

  const linearLabels=[
    ['이차항의 계수를 더하기','두 점에서 기울기 구하기','x=0까지 왼쪽으로 이동'],
    ['Add the quadratic coefficients','Find the slope from two points','Move left to x=0'],
    ['相加二次项系数','用两点求斜率','向左移到 x=0']
  ];
  function linearSum(step,t,locale){
    const title=label(250,30,linearLabels[locale][step-1]);
    if(step===1)return marker('linear-sum-quadratic-terms-cancel',title+
      formula(250,93,['R(x) = P(x) + Q(x)'],part(t,0,.56),27)+
      formula(250,171,['2x² − 2x² = 0'],part(t,.41,1),29));
    const pts=[[56,92],[201,156],[238,172]];
    const axis=segment([45,213],[260,213],C.muted)+segment([56,223],[56,64],C.muted);
    const ticks=pts.map(([x,y],i)=>segment([x,210],[x,216],C.muted)+
      text(x,235,['0','16','20'][i],{size:15})+
      (step===2&&i===0?'':node(x,y,['116','108','106'][i],0,-12))).join('');
    const run=step===2?pen(pts[1],[238,156],t,C.gold)+pen([238,156],pts[2],t,C.gold):
      pen(pts[1],pts[0],t);
    const leg=axis+ticks+run+segment(pts[1],pts[2],C.teal,2);
    if(step===2)return marker('linear-sum-measure-change',title+leg+
      formula(370,108,[['106−108','20−16'],' = −', ['1','2']],t,26));
    return marker('linear-sum-read-intercept',title+leg+
      formula(367,100,['108 + 8 = 116'],part(t,0,.47),23)+
      formula(367,186,['P(0)+Q(0) = 116'],part(t,.4,1),19));
  }

  const placeLabels=[
    ['자리마다 다른 자릿값','9로 나눈 나머지 비교','7로 나눈 나머지에서 숫자 찾기'],
    ['Expand both numbers by place value','Compare remainders modulo 9','Find each digit modulo 7'],
    ['按位值展开两个数','比较除以 9 的余数','用除以 7 的余数找数字']
  ];
  function baseDigits(step,t,locale){
    const title=label(250,30,placeLabels[locale][step-1]);
    const column=(x,top,parts)=>parts.map((n,i)=>text(x+65*i,top,n,{size:19,color:C.ink})).join('');
    if(step===1)return marker('base-digits-place-values',title+
      text(73,89,'10',{size:17,color:C.teal})+text(73,146,'9',{size:17,color:C.teal})+
      column(165,89,['100a','10b','c'])+column(165,146,['81b','9c','a'])+
      formula(250,218,['99a = 71b + 8c'],t,25));
    if(step===2)return marker('base-digits-modulo-nine',title+
      formula(250,93,['0 ≡ 8b + 8c (mod 9)'],part(t,0,.57),24)+
      formula(250,189,['1 ≤ b+c ≤ 16  ⇒  b+c=9'],part(t,.41,1),21));
    return marker('base-digits-recover-227',title+
      formula(250,83,['11a = 7b + 8'],part(t,0,.37),25)+
      formula(250,147,['a ≡ 2 (mod 7)'],part(t,.25,.67),23)+
      formula(250,219,['(a,b,c) = (2,2,7)'],part(t,.55,1),25));
  }

  const trapezoidLabels=[
    ['각의 크기가 같은 삼각형','이등분선과 중점','네 점의 가로 좌표','두 중점 사이 거리'],
    ['Find the two equal angles','Use bisectors to find the midpoints','Locate points on both bases','Measure the distance between midpoints'],
    ['找出两个相等的角','用角平分线找中点','找底边上各点的横坐标','求两中点的距离']
  ];
  function equalLegs(step,t,locale){
    const title=label(250,30,trapezoidLabels[locale][step-1]);
    const scale=.38, to=(x,y)=>[47+scale*x,217-scale*y], h=Math.sqrt(333**2-75**2);
    const [A,B,C1,D,E,F,P,Q]=[[75,h],[575,h],[650,0],[0,0],[333,0],[317,0],[204,h/2],[446,h/2]].map(p=>to(...p));
    const shape=[[A,B],[B,C1],[C1,D],[D,A]].map(([a,b])=>segment(a,b,C.ink)).join('');
    const corners=[[A,'A',-7,-9],[B,'B',7,-9],[C1,'C',8,15],[D,'D',-6,15]].map(([p,n,x,y])=>node(...p,n,x,y)).join('');
    const first=pen(A,E,t)+node(...E,'E',13,16);
    const rest=step>1?pen(D,P,t,C.gold)+pen(C1,Q,t,C.gold)+pen(B,F,t)+node(...F,'F',-13,16)+
      node(...P,'P',3,-9)+node(...Q,'Q',0,-9):'';
    const art=title+shape+corners+first+rest;
    if(step===1)return marker('trapezoid-isosceles-bisector',art+
      formula(388,107,['∠DAE=∠AED'],part(t,0,.65),20)+formula(388,178,['DE=DA=333'],part(t,.45,1),20));
    if(step===2)return marker('trapezoid-bisectors-are-medians',art+
      formula(388,107,['AP = PE'],part(t,0,.65),20)+formula(388,178,['BQ = QF'],part(t,.45,1),20));
    if(step===3)return marker('trapezoid-assign-horizontal-coordinates',art+
      formula(388,92,['xᴬ=75, xᴮ=575'],part(t,0,.48),17)+formula(388,181,['xᴱ=333, xᶠ=317'],part(t,.35,1),17));
    return marker('trapezoid-subtract-midpoint-coordinates',art+pen(P,Q,t,C.gold)+
      formula(388,98,['xᴾ=204, xᵠ=446'],part(t,0,.46),17)+formula(388,178,['PQ=446−204=242'],part(t,.36,1),18));
  }
  const complexLabels=[
    ['단위원에서 세 편각 찾기','한 바퀴를 기준으로 비교','나머지별로 경우의 수 세기'],
    ['Locate the three arguments','Compare angles modulo a full turn','Count pairs in each residue class'],
    ['在单位圆中标出辐角','按整周比较角度','按余数分类计数']
  ];
  function complexAngles(step,t,locale){
    const title=label(250,30,complexLabels[locale][step-1]);
    if(step===1){
      const O=[138,136],R=70;
      const point=a=>[O[0]+R*Math.cos(a*Math.PI/180),O[1]-R*Math.sin(a*Math.PI/180)];
      const axis=segment([48,136],[229,136],C.muted)+segment([138,222],[138,47],C.muted);
      const rays=[[30,'w',11,-6],[90,'i',13,-6],[120,'z',-11,-6]].map(([a,s,dx,dy],i)=>
        pen(O,point(a),part(t,.2*i,.45+.22*i),i===1?C.gold:C.teal)+node(...point(a),s,dx,dy)).join('');
      return marker('complex-unit-circle-arguments',title+axis+dot(...O,R,{fill:'none',stroke:C.line})+rays+
        formula(365,83,['arg w = 30°'],part(t,0,.4),23)+
        formula(365,144,['arg i = 90°'],part(t,.26,.72),23)+
        formula(365,205,['arg z = 120°'],part(t,.54,1),23));
    }
    if(step===2)return marker('complex-turn-congruence',title+
      formula(250,88,['90° + 30°r ≡ 120°s  (mod 360°)'],part(t,0,.55),21)+
      formula(250,178,['r + 3 ≡ 4s  (mod 12)'],part(t,.42,1),26));
    const rows=[['s mod 3','1','2','0'],['r mod 12','1','5','9'],['s','34','33','33'],['r','9','8','8']];
    const cells=rows.map((row,i)=>row.map((value,j)=>{
      const x=53+98*j,y=51+36*i;
      return rect(x,y,98,36,{fill:i===0?C.light:C.paper,stroke:C.line})+
        text(x+49,y+23,value,{size:16});
    }).join('')).join('');
    return marker('complex-residue-count-table',title+cells+formula(250,230,['34·9 + 33·8 + 33·8 = 834'],t,22));
  }

  const riverLabels=[
    ['두 출발점에서 같은 거리','물살을 빼서 물에 대한 속도로','세로 속도 성분이 같아요','시간을 구해 거리 계산'],
    ['Place the landing point midway','Subtract the current from each velocity','Cancel the equal vertical components','Use the time to find the distance'],
    ['到岸点在两起点的中间','减去水流速度','相消相同的竖直分量','求用时和距离']
  ];
  function crossCurrent(step,t,locale){
    const title=label(250,30,riverLabels[locale][step-1]);
    const A=[71,202],B=[218,202],P=[144.5,71];
    const art=rect(49,71,191,131,{fill:C.light,stroke:'none'})+
      segment([46,71],[243,71],C.ink)+segment([46,202],[243,202],C.ink)+
      pen(A,P,t)+pen(B,P,t,C.gold)+node(...A,'S',0,18)+node(...B,'M',0,18)+node(...P,'P',0,-8);
    if(step===1)return marker('river-midpoint-of-starts',title+art+
      formula(366,94,['u = ',['D','2t']],part(t,0,.62),25)+formula(366,182,[['264','t']],part(t,.51,1),26));
    if(step===2)return marker('river-bank-and-water-velocities',title+art+
      formula(365,82,['u → u−14'],part(t,0,.58),25)+formula(365,183,['−u → −u−14'],part(t,.43,1),24));
    if(step===3)return marker('river-subtract-squared-speeds',title+
      formula(250,89,['(u+14)²−(u−14)² = 80²−60²'],part(t,0,.54),21)+
      formula(250,177,['56u = 2800  ⇒  u = 50'],part(t,.43,1),26));
    return marker('river-land-distance',title+
      formula(250,80,['v = √(60²−36²) = 48'],part(t,0,.42),24)+
      formula(250,143,['t = ',['264','48'],' = ',['11','2']],part(t,.29,.74),25)+
      formula(250,219,['D = 2ut = 550'],part(t,.62,1),27));
  }

  const progressionLabels=[
    ['두 수의 범위에서 뽑기','고정된 수 세 개가 있는 경우','정해진 수 두 개와 a, b','겹치지 않게 빼기'],
    ['Choose two numbers in range','Use three fixed entries','Use two fixed entries with a and b','Subtract without double counting'],
    ['在范围内选两个数','包含三个已知数','含两个已知数及 a、b','避免重复后相减']
  ];
  function noProgression(step,t,locale){
    const title=label(250,30,progressionLabels[locale][step-1]);
    if(step===1)return marker('sequence-choose-interior-pair',title+
      ['3','4','5','a','b','30','40','50'].map((value,i)=>{
        const x=43+52*i;
        return rect(x,74,48,53,{fill:i===3||i===4?C.light:C.paper,stroke:C.line})+
          text(x+24,106,value,{size:20});
      }).join('')+formula(250,207,['C(24,2) = 276'],t,26));
    if(step===2)return marker('sequence-complete-fixed-triples',title+
      formula(250,74,['3, 4, 5, 6'],part(t,0,.34),24)+
      formula(250,134,['20, 30, 40, 50'],part(t,.23,.68),24)+
      formula(250,221,['23 + 23 − 1 = 45'],part(t,.56,1),25));
    if(step===3)return marker('sequence-new-four-term-progressions',title+
      [
        {digits:['3','5','7','9'],highlight:[2,3]},
        {digits:['3','12','21','30'],highlight:[1,2]},
        {digits:['4','16','28','40'],highlight:[1,2]}
      ].map(({digits,highlight},i)=>digits.map((digit,j)=>{
        const x=66+j*92,y=57+i*59;
        return rect(x,y,85,44,{fill:highlight.includes(j)?C.light:C.paper,stroke:C.line})+
          text(x+42,y+27,digit,{size:20});
      }).join('')).join(''));
    return marker('sequence-count-valid-pairs',title+formula(250,137,['276 − 45 − 3 = 228'],t,30));
  }


  const productLabels=[
    ['분자가 1인 예 만들기','더 작은 분수에 필요한 조건','가능한 분모 여섯 개 확인'],
    ['Build a fraction with numerator 1','What a smaller fraction would need','Check the six remaining denominators'],
    ['先构造分子为 1 的分数','更小的分数要满足什么条件','检查剩下六个分母']
  ];
  function productGap(step,t,locale){
    const title=label(250,30,productLabels[locale][step-1]);
    if(step===1)return marker('digit-products-gap-one',title+
      formula(250,93,['2·3·6 − 1·5·7 = 36−35 = 1'],part(t,0,.61),23)+
      formula(250,191,[['1','4·8·9'],' = ',['1','288']],part(t,.49,1),25));
    if(step===2)return marker('digit-products-bound-denominator',title+
      formula(250,89,['7·8·9 = 504'],part(t,0,.44),25)+
      formula(250,185,[['2','504'],' > ',['1','288']],part(t,.37,1),27));
    const rows=[['D','315','336','360','378','432','504'],['Δ','4','6','8','2','2','6']];
    const cells=rows.map((row,i)=>row.map((value,j)=>{
      const x=40+60*j,y=72+42*i;
      return rect(x,y,60,42,{fill:i===0?C.light:C.paper,stroke:C.line})+
        text(x+30,y+25,value,{size:16});
    }).join('')).join('');
    return marker('digit-products-check-six-cases',title+cells+formula(250,216,['1 + 288 = 289'],t,25));
  }

  const smallCircleLabels=[
    ['이등분선에서 반지름 찾기','세 작은 원의 중심','교점의 높이 계산','작은 정삼각형의 한 변'],
    ['Find the radius along the bisector','Locate the three small centers','Calculate the intersection heights','Find the smaller triangle’s side'],
    ['沿角平分线求半径','找出三个小圆的圆心','求两个交点的高度','求较小等边三角形的边长']
  ];
  function smallCirclePacking(step,t,locale){
    const title=label(250,30,smallCircleLabels[locale][step-1]);
    const root3=Math.sqrt(3),center=[0,0],A=[0,18],B=[-9*root3,-9],D=[9*root3,-9],
      X=[0,-6],Y=[3*root3,3],Z=[-3*root3,3];
    const at=([x,y])=>[131+4.65*x,142-4.65*y], edge=(a,b,ink=C.line)=>segment(at(a),at(b),ink,1.6);
    const circle=(p,r,color)=>dot(...at(p),4.65*r,{fill:'none',stroke:color});
    const symbol=(p,name,x=0,y=-8)=>node(...at(p),name,x,y);
    let art=title+circle(center,18,C.line)+edge(A,B)+edge(B,D)+edge(D,A)+
      circle(X,12,C.teal)+symbol(center,'O',9,14)+symbol(A,'A',0,-9);
    if(step===1)return marker('three-circles-tangent-radius',art+pen(at(A),at(X),t,C.gold)+symbol(X,'X',11,14)+
      formula(362,85,['r = ',['d','2']],part(t,0,.43),24)+
      formula(362,145,['|d−18| = 18 − ',['d','2']],part(t,.28,.74),18)+
      formula(362,219,['d = 24, r = 12'],part(t,.57,1),21));
    art+=circle(Y,12,C.gold)+circle(Z,12,C.gold)+symbol(Y,'Y',11,-8)+symbol(Z,'Z',-11,-8);
    if(step===2)return marker('three-circles-center-coordinates',art+
      formula(362,83,['X = (0, −6)'],part(t,0,.40),22)+
      formula(362,145,['Y = (3√3, 3)'],part(t,.29,.73),22)+
      formula(362,219,['Z = (−3√3, 3)'],part(t,.61,1),22));
    const low=[0,3-Math.sqrt(117)],high=[0,3+Math.sqrt(117)];
    art+=edge(Y,Z)+edge(Y,low,C.gold)+edge(Y,high,C.gold)+symbol(low,'P',-12,5)+symbol(high,'Q',-13,4);
    if(step===3)return marker('three-circles-y-axis-intersections',art+
      formula(365,97,['27 + (y−3)² = 144'],part(t,0,.61),20)+
      formula(365,187,['y = 3 ± √117'],part(t,.45,1),23));
    const rotated=a=>[low[0]*Math.cos(a)-low[1]*Math.sin(a),low[0]*Math.sin(a)+low[1]*Math.cos(a)];
    const other1=rotated(2*Math.PI/3),other2=rotated(4*Math.PI/3);
    return marker('three-circles-inscribed-triangle-side',art+edge(low,other1,C.teal)+edge(other1,other2,C.teal)+
      pen(at(other2),at(low),t)+
      formula(366,87,['√3(√117−3)'],part(t,0,.38),23)+
      formula(366,153,['= √351−√27'],part(t,.27,.73),23)+
      formula(366,221,['351 + 27 = 378'],part(t,.61,1),21));
  }

  const rowLabels=[
    ['같은 색의 두 자리 사이','홀수 자리와 짝수 자리에 놓기','전체 배열과 비교'],
    ['Count positions between a matching pair','Fill odd and even positions independently','Compare with all color arrangements'],
    ['数出同色积木之间的格子','分别排列奇数格和偶数格','与全部颜色排列相比']
  ];
  function evenArrangement(step,t,locale){
    const title=label(250,30,rowLabels[locale][step-1]);
    const row=(letters,top)=>letters.map((s,i)=>{
      const x=45+i*34;
      return rect(x,top,32,38,{fill:i%2?C.paper:C.light,stroke:C.line})+
        text(x+16,top+24,s,{size:16,color:i%2?C.muted:C.ink});
    }).join('');
    if(step===1)return marker('matching-blocks-opposite-parity',title+
      row(['R','','','','','','','R','','','',''],74)+pen([61,119],[299,119],t,C.gold)+
      formula(250,193,['8 − 1 − 1 = 6'],t,27));
    if(step===2)return marker('matching-blocks-two-six-permutations',title+
      row(['R','B','B','Y','G','G','Y','R','O','P','P','O'],74)+
      formula(250,192,['6! × 6!'],t,29));
    return marker('matching-blocks-probability',title+
      formula(250,106,[['(6!)² · 2⁶','12!'],' = ',['16','231']],part(t,0,.66),26)+
      formula(250,215,['16 + 231 = 247'],part(t,.54,1),26));
  }


  const sphereLabels=[
    ['단면 반지름과 구 중심의 높이','첫 두 중심의 높이 차','높이의 합으로 두 높이 구하기','마지막 중심과 수평 거리'],
    ['Relate the cross-section to the center','Find the difference of the first two heights','Use their sum to find both heights','Find the last height and horizontal distance'],
    ['联系截面半径与球心高度','求前两个球心的高度差','由高度和求两个高度','求最后一个高度与水平距离']
  ];
  function levelCuts(step,t,locale){
    const title=label(250,30,sphereLabels[locale][step-1]);
    const radius=step===4?19:13, height=step===4?16:8, dx=step===4?Math.sqrt(756):Math.sqrt(560);
    const at=([x,y])=>[77+4.25*x,193-4.25*y];
    const O=at([0,4]),P=at([dx,height]),A=at([0,0]),B=at([dx,0]),foot=at([dx,4]);
    const art=title+segment([23,193],[269,193],C.muted)+
      dot(...O,46.75,{fill:'none',stroke:C.line})+dot(...P,4.25*radius,{fill:'none',stroke:C.line})+
      segment(A,O,C.gold)+segment(B,P,C.gold)+pen(O,P,t)+segment(O,foot,C.muted)+
      node(...O,'11',-11,-5)+node(...P,String(radius),11,-6)+node(...A,'A',0,17)+
      node(...B,step===4?'C':'B',0,17);
    if(step===1)return marker('spheres-common-cross-section',art+
      formula(372,92,['hᵣ²+ρ² = r²'],part(t,0,.56),23)+
      formula(372,184,['hᵣ² = r²−ρ²'],part(t,.42,1),23));
    if(step===2)return marker('spheres-first-vertical-difference',art+
      formula(374,87,['11 + 13 = 24'],part(t,0,.41),21)+
      formula(374,149,['24²−560 = 16'],part(t,.28,.70),21)+
      formula(374,220,['h₁₃−h₁₁ = 4'],part(t,.59,1),22));
    if(step===3)return marker('spheres-find-the-first-two-heights',art+
      formula(373,82,['13²−11² = 48'],part(t,0,.38),20)+
      formula(373,148,['h₁₃+h₁₁ = 12'],part(t,.26,.73),20)+
      formula(373,213,['h₁₃=8, h₁₁=4'],part(t,.55,1),20));
    return marker('spheres-last-horizontal-distance',art+
      formula(374,79,['ρ² = 121−16 = 105'],part(t,0,.35),18)+
      formula(374,148,['h₁₉ = 16'],part(t,.28,.71),22)+
      formula(374,217,['AC² = 30²−12² = 756'],part(t,.56,1),18));
  }

  const contactLabels=[
    ['접선과 할선의 길이 관계','같은 점에서 그은 두 접선','평행선 사이 거리와 지름','코사인 법칙으로 변 길이 찾기','밑변과 높이로 넓이 계산'],
    ['Use the tangent–secant relation','Compare tangents from the same point','Compare the diameter and parallel lines','Use the cosine rule to find the sides','Find the parallelogram’s area'],
    ['利用切线与割线的关系','比较从同一点引出的切线','比较直径与平行线间的距离','用余弦定理求边长','求平行四边形的面积']
  ];
  function contactParallelogram(step,t,locale){
    const title=label(250,30,contactLabels[locale][step-1]);
    const height=6*Math.sqrt(3),at=([x,y])=>[40+8*x,202-8*y];
    const rawA=[0,0],rawC=[26,height], A=at(rawA),B=at([1.5,height]),D=at([24.5,0]),E=at(rawC),
      center=at([6,height/2]),bot=at([6,0]),top=at([6,height]);
    const interp=k=>at(rawC.map(v=>v*k/28));
    const P=interp(3),Q=interp(12);
    const figure=title+segment(A,B,C.ink)+segment(B,E,C.ink)+segment(E,D,C.ink)+segment(D,A,C.ink)+
      dot(...center,4*height,{fill:'none',stroke:C.line})+
      [[A,'A',-6,16],[B,'B',-5,-8],[E,'C',10,-8],[D,'D',7,16]]
       .map(([p,s,x,y])=>node(...p,s,x,y)).join('');
    if(step===1)return marker('parallelogram-tangent-secant-lengths',figure+pen(A,E,t)+
      node(...P,'P',-6,-9)+node(...Q,'Q',7,-8)+pen(A,bot,t,C.gold)+pen(E,top,t,C.gold)+
      formula(371,99,['√(3·12) = 6'],part(t,0,.57),23)+
      formula(371,190,['√(16·25) = 20'],part(t,.43,1),22));
    if(step===2){
      const side=at([1.5*6/10.5,height*6/10.5]);
      return marker('parallelogram-equal-b-tangents',figure+pen(B,side,t,C.gold)+pen(B,top,t,C.gold)+
        formula(375,89,['AB = x'],part(t,0,.49),24)+
        formula(375,178,['BC = (x−6)+20'],part(t,.42,1),22));
    }
    if(step===3)return marker('parallelogram-height-equals-diameter',figure+pen(bot,top,t)+
      formula(371,84,['r = 6 tan θ'],part(t,0,.39),22)+
      formula(371,146,['x sin 2θ = 2r'],part(t,.29,.71),21)+
      formula(371,218,['x cos² θ = 6'],part(t,.60,1),22));
    if(step===4)return marker('parallelogram-cosine-rule-sides',figure+pen(A,E,t)+
      formula(371,83,['28² = 14² + 24(x+14)'],part(t,0,.54),17)+
      formula(371,171,['x = ',['21','2'],', BC = ',['49','2']],part(t,.46,1),24));
    const shade='<polygon points="'+[A,B,E,D].map(p=>p.join(',')).join(' ')+'" fill="'+C.light+'"/>';
    return marker('parallelogram-compute-area',shade+figure+pen(bot,top,t,C.gold)+
      formula(371,79,['sin 2θ = ',['4√3','7']],part(t,0,.39),22)+
      formula(371,157,[['21','2'],'·',['49','2'],'·',['4√3','7'],' = 147√3'],part(t,.29,.73),18)+
      formula(371,227,['147 + 3 = 150'],part(t,.6,1),20));
  }

  const setsLabels=[
    ['교집합의 원소를 먼저 고르기','두 조합 수의 합','연속한 두 값의 비','끝 세 자리 계산'],
    ['Choose the common element first','Add the products of binomial coefficients','Simplify the ratio of consecutive values','Keep the final three digits'],
    ['先选择公共元素','把组合数的积求和','化简相邻两项的比','计算末三位']
  ];
  function commonSets(step,t,locale){
    const title=label(250,30,setsLabels[locale][step-1]);
    if(step===1){
      const art=dot(213,113,64,{fill:C.light,stroke:C.teal})+
        dot(287,113,64,{fill:'none',stroke:C.gold})+
        text(188,112,'A',{size:23})+text(311,112,'B',{size:23})+node(250,111,'x',0,-11);
      return marker('sets-mark-the-common-element',title+art+
        formula(250,223,['C(n−1,k−1)²'],t,27));
    }
    if(step===2)return marker('sets-vandermonde-count',title+
      formula(250,86,['∑ C(n−1,k−1) C(n−1,n−k)'],part(t,0,.56),22)+
      formula(250,183,['Sₙ = n·C(2n−2,n−1)'],part(t,.44,1),25));
    if(step===3)return marker('sets-ratio-cancel-factorials',title+
      formula(250,93,[['S₂₀₂₂','S₂₀₂₁'],' = ',['2·2022·4041','2021²']],part(t,0,.75),28)+
      formula(250,213,['4041 = 2·2021−1'],part(t,.59,1),22));
    return marker('sets-add-last-three-digits',title+
      formula(250,85,['p ≡ 804,   q ≡ 441'],part(t,0,.49),25)+
      formula(250,177,['1245 ≡ 245 (mod 1000)'],part(t,.41,1),24));
  }


  const recurringLabels=[
    ['순환소수를 분수로 쓰기','서로소인 가장 큰 분모','세 소인수로 경우 나누기','남은 경우와 나머지'],
    ['Write the decimal as a fraction','Choose the largest coprime denominator','Group by the three prime factors','Add the last cases and take the remainder'],
    ['把循环小数写成分数','选择最大的互质分母','按三个质因数分类','合计剩下的情况并求余数']
  ];
  function repeatingNumerators(step,t,locale){
    const title=label(250,30,recurringLabels[locale][step-1]);
    if(step===1)return marker('repeating-decimal-divisor-of-9999',title+
      formula(250,93,[['k','9999'],' = ',['m','D']],part(t,0,.54),27)+
      formula(250,198,['9999 = 3²·11·101'],part(t,.42,1),25));
    if(step===2)return marker('repeating-decimal-largest-coprime-divisor',title+
      formula(250,86,['D | 9999,   m ≤ D'],part(t,0,.54),25)+
      formula(250,181,['gcd(m,D) = 1'],part(t,.41,1),27));
    if(step===3){
      const rows=[['—','3','11'],['9999','1111','909'],['6000','334','55']];
      const cells=rows.map((row,i)=>row.map((n,j)=>{
        const x=62+126*j,y=59+i*46;
        return rect(x,y,126,46,{fill:i===0?C.light:C.paper,stroke:C.line})+
          text(x+63,y+28,n,{size:19});
      }).join('')).join('');
      return marker('repeating-decimal-prime-factor-cases',title+cells+
        formula(250,229,['6000 + 334 + 55'],t,23));
    }
    return marker('repeating-decimal-final-three-numerators',title+
      formula(250,79,['D = 101  ⇒  33, 66, 99'],part(t,0,.45),23)+
      formula(250,153,['101 | m  ⇒  D ≤ 99'],part(t,.31,.74),22)+
      formula(250,228,['6392 ≡ 392 (mod 1000)'],part(t,.60,1),23));
  }

  const cleaverLabels=[
    ['둘레의 절반만큼 이동','이등분선과 평행한 이유','꼭짓각과 두 변의 곱','두 변의 합과 차','제곱 나머지로 후보 확인'],
    ['Walk half the perimeter','Explain the parallel directions','Find the vertex angle and side product','Use the sum and difference of sides','Check the square residues'],
    ['沿边走半个周长','说明两条线为什么平行','求顶角和两边之积','用两边的和与差','用平方余数筛选']
  ];
  function halfPerimeter(step,t,locale){
    const title=label(250,30,cleaverLabels[locale][step-1]);
    const ax=(219**2+51**2-189**2)/(2*219),ay=Math.sqrt(51**2-ax**2);
    const pos=([x,y])=>[46+1.10*x,178-1.10*y];
    const A=pos([ax,ay]),B=pos([219,0]),D=pos([0,0]),M=pos([(ax+219)/2,ay/2]),
      N=pos([ax/2,ay/2]),E=pos([84,0]),F=pos([204,0]);
    const triangle=title+segment(D,A,C.ink)+segment(A,B,C.ink)+segment(D,B,C.ink)+
      [[D,'C',-4,16],[A,'A',-4,-12],[B,'B',8,15],[M,'M',5,-12],[N,'N',-11,-7]]
        .map(([p,n,x,y])=>node(...p,n,x,y)).join('');
    if(step===1)return marker('cleaver-half-distance-along-perimeter',triangle+
      pen(M,A,part(t,0,.38),C.gold)+pen(A,D,part(t,.30,.69),C.gold)+pen(D,E,part(t,.55,1),C.gold)+
      segment(M,E,C.teal)+node(...E,'E',0,17)+
      formula(377,100,['ME'],part(t,0,.52),26)+formula(377,195,[['AB+BC+CA','2']],part(t,.40,1),22));
    if(step===2){
      const toV=[A[0],A[1]];
      const toU=[D[0]+51*1.10,D[1]],toward=[toU[0]+(toV[0]-D[0]),toV[1]];
      return marker('cleaver-parallel-to-angle-bisectors',triangle+
        pen(D,toU,t,C.gold)+pen(D,toV,t,C.gold)+segment(toV,toward,C.line)+segment(toU,toward,C.line)+
        pen(D,toward,t)+pen(M,E,t)+pen(N,F,t,C.gold)+node(...E,'E',0,17)+node(...F,'F',0,17)+
        formula(377,97,['ME ∥ ℓ(C)'],part(t,0,.57),23)+formula(377,185,['NF ∥ ℓ(B)'],part(t,.43,1),23));
    }
    if(step===3)return marker('cleaver-angle-and-side-product',triangle+pen(M,E,t)+pen(N,F,t,C.gold)+
      formula(377,86,['90°−', ['A','2'],'=30°'],part(t,0,.44),20)+
      formula(377,148,['A=120°'],part(t,.32,.72),22)+
      formula(377,218,['AB·CA=p²−219²'],part(t,.6,1),19));
    if(step===4)return marker('cleaver-square-of-side-difference',title+
      formula(250,80,['k² = 4·219²−3p²'],part(t,0,.39),25)+
      formula(250,144,['p = 3r,  k = 3m'],part(t,.28,.73),24)+
      formula(250,221,['m²+3r² = 146²'],part(t,.60,1),26));
    return marker('cleaver-check-square-candidates',title+
      formula(250,66,['219 < p ≤ ',['2·219','√3'],' ⇒ 74 ≤ r ≤ 84'],part(t,0,.39),19)+
      formula(250,125,['r ∈ {77,80}'],part(t,.26,.58),21)+
      formula(250,176,['r = 77: 3529   |   r = 80: 46²'],part(t,.43,.80),20)+
      formula(250,231,['219 + 240 = 459'],part(t,.71,1),23));
  }

  const trigLabels=[
    ['양의 미지수를 각으로 바꾸기','근호의 합을 사인으로','범위에 맞는 두 각 조합','코사인 곱을 제곱'],
    ['Substitute angles for the variables','Combine the radicals with a sine sum','Find the two admissible angle triples','Square the cosine product'],
    ['用角表示三个未知数','把根式的和化成正弦','找出两组符合范围的角','把余弦的积平方']
  ];
  function angleReductions(step,t,locale){
    const title=label(250,30,trigLabels[locale][step-1]);
    if(step===1)return marker('radical-trig-variable-substitution',title+
      formula(250,79,['0 < x,y,z ≤ 2'],part(t,0,.36),24)+
      formula(250,144,['x=2sin²α, y=2sin²β, z=2sin²γ'],part(t,.26,.71),20)+
      formula(250,220,['0°< α,β,γ ≤90°'],part(t,.58,1),24));
    if(step===2)return marker('radical-trig-sine-addition',title+
      formula(250,74,['√(2x−xy) = 2sin α cos β'],part(t,0,.44),22)+
      formula(250,140,['2sin(α+β) = 1'],part(t,.30,.74),23)+
      formula(250,219,['2sin(β+γ)=√2, 2sin(γ+α)=√3'],part(t,.59,1),20));
    if(step===3){
      const rows=[['α','β','γ'],['22.5°','7.5°','37.5°'],['67.5°','82.5°','52.5°']];
      const cells=rows.map((row,i)=>row.map((v,j)=>{
        const x=65+j*123,y=50+i*44;
        return rect(x,y,123,44,{fill:i===0?C.light:C.paper,stroke:C.line})+
          text(x+61.5,y+27,v,{size:18});
      }).join('')).join('');
      return marker('radical-trig-two-angle-triples',title+cells+
        formula(250,224,['0° < α,β,γ ≤ 90°'],t,23));
    }
    return marker('radical-trig-square-the-product',title+
      formula(250,76,['cos 45° · cos 15° · sin 15°'],part(t,0,.35),22)+
      formula(250,145,['= ',['√2','8']],part(t,.27,.71),25)+
      formula(250,225,[['1','32'],' ⇒ 1 + 32 = 33'],part(t,.61,1),26));
  }

  const scenes={1:linearSum,2:baseDigits,3:equalLegs,4:complexAngles,5:crossCurrent,6:noProgression,
    7:productGap,8:smallCirclePacking,9:evenArrangement,10:levelCuts,11:contactParallelogram,
    12:commonSets,13:repeatingNumerators,14:halfPerimeter,15:angleReductions};
  for(const [n,count] of [[1,3],[2,3],[3,4],[4,3],[5,4],[6,4],[7,3],[8,4],[9,3],[10,4],[11,5],[12,4],[13,4],[14,5],[15,4]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEI2022=Object.freeze(scenes);
})();
