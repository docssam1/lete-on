(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,group,mix,part}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.86):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const points=p=>p.map(q=>q.join(',')).join(' ');
  const poly=(p,c,f='none',w=2)=>'<polygon points="'+points(p)+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  const chain=(p,c,w=2)=>'<polyline points="'+points(p)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const point=(p,n,x,y)=>dot(...p,3)+label(p[0]+x,p[1]+y,n,C.ink,14);
  const polar=(o,r,deg)=>[o[0]+r*Math.cos(deg*Math.PI/180),o[1]-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,start,end)=>Array.from({length:31},(_,i)=>polar(o,r,mix(start,end,i/30)));

  function chordRegions(step,t){
    const o=[144,151],r=103,p=Array.from({length:10},(_,i)=>polar(o,r,36*i));
    let art=mark('circle-skipped-point-chord',dot(...o,r,{fill:'#f4f7fa',stroke:C.line})+
      p.map(q=>dot(...q,3,{fill:C.ink})).join('')+draw(p[0],p[2],progress(step,1,t),C.blue)+
      dot(...p[1],5,{fill:C.gold})+label(372,75,'i → i + 2',C.blue,20));
    if(step>=2)art+=mark('circle-two-crossing-chords',p.map((q,i)=>seg(q,p[(i+2)%10],C.line,1.1)).join('')+
      dot(...o,r*Math.cos(Math.PI/5),{fill:'none',stroke:C.gold,width:1.3})+
      seg(p[0],p[2],C.blue,2.7)+seg(p[1],p[3],C.teal,2.7)+seg(p[1],p[9],C.teal,2.7)+label(372,134,'2 × 2026 ÷ 2',C.teal,20));
    if(step===3)art+=mark('circle-region-total',write(375,227,['1 + 2026 + 2026','4053'],t,{size:21}));
    return art;
  }
  chordRegions.prompt=['현 하나를 고르고 그것과 교차하는 두 현을 찾아보자.','Choose one chord and find both chords that cross it.','选一条弦，找出与它相交的两条弦。'];

  function rotatedLines(step,t){
    const at=([x,y])=>[155+23*x,154-23*y],range=[-4,5];
    const sum=(c,x)=>at([x,c-x]),dif=(c,x)=>at([x,x-c]);
    const q=[[-2,-2],[0,-4],[4,0],[2,2]].map(at);
    let art=mark('strips-rewrite-inequalities',seg(at([-5,0]),at([5,0]),C.line,1.2)+seg(at([0,-5]),at([0,5]),C.line,1.2)+
      label(372,83,'−4 ≤ x + y ≤ 4',C.blue,18)+label(372,117,'0 ≤ x − y ≤ 4',C.teal,18));
    if(step>=2)art+=mark('strips-rectangle-intersection',poly(q,C.ink,'#d9eeea',1.2)+
      [-4,4].map(c=>{const low=Math.max(-4,c-5),high=Math.min(5,c+5);return draw(sum(c,low),sum(c,high),progress(step,2,t),C.blue,1.5);}).join('')+
      [0,4].map(c=>draw(dif(c,range[0]+c/2),dif(c,range[1]),progress(step,2,t),C.teal,1.7)).join('')+
      label(369,155,'1 · (−1) = −1',C.gold,18));
    if(step===3)art+=mark('strips-rectangle-area',q.map(p=>dot(...p,4,{fill:C.gold})).join('')+
      label(199,130,'4√2',C.blue,15)+label(214,196,'2√2',C.teal,15)+
      label(364,206,'(4√2)(2√2)',C.teal,20)+write(367,246,['16'],t,{size:23}));
    return art;
  }
  rotatedLines.prompt=['두 부등식의 경계를 그리고 공통 부분을 확인해 보자.','Draw the boundaries and inspect the region that satisfies both inequalities.','画出两个不等式的边界，找出它们的公共区域。'];

  function cornerTriangles(step,t){
    const a=[59,243],b=[265,239],c=[150,45];
    const between=(p,q,f)=>p.map((x,i)=>mix(x,q[i],f));
    const d=between(a,b,1/3),f=between(b,c,1/4),e=between(c,a,1/5);
    let art=mark('triangle-a-corner',poly([a,b,c],C.ink,'#f5f7f9')+poly([a,d,e],C.blue,'#dce9f5')+
      label(374,80,'1 ÷ 3 × 4 ÷ 5',C.blue,18)+frac(374,121,4,15,{color:C.blue,size:17}));
    if(step>=2)art+=mark('triangle-b-c-corners',poly([b,f,d],C.gold,'#f4e7d7')+poly([c,e,f],C.teal,C.light)+
      frac(348,164,1,6,{color:C.gold,size:17})+frac(396,164,3,20,{color:C.teal,size:17}));
    if(step===3)art+=mark('triangle-inner-area',poly([d,f,e],C.teal,'#c0ddd9')+frac(375,231,5,12,{color:C.teal,size:24}));
    return art+[[a,'A',-10,14],[b,'B',11,13],[c,'C',0,-10],[d,'D',0,15],[f,'F',10,-4],[e,'E',-12,-5]].map(([p,n,x,y])=>point(p,n,x,y)).join('');
  }
  cornerTriangles.prompt=['큰 삼각형의 세 모서리에서 작은 삼각형들을 빼 보자.','Remove the three triangles at the corners of the large triangle.','从大三角形中减去三个角上的小三角形。'];

  function coinLead(step,t){
    const counts=[[1],[1],[1,1],[2,1],[2,3,1],[5,4,1]];
    const at=(n,d)=>[41+43*d,44+37*(n-1)];
    const lines=[],nodes=[];
    const target=[1,4,6,6][step-1];
    for(let n=1;n<=target;n++){
      counts[n-1].forEach((count,i)=>{
        const d=(n%2?1:2)+2*i,p=at(n,d);
        if(n<target)for(const next of [d-1,d+1])if(next>0)lines.push(seg(p,at(n+1,next),C.line,1.2));
        nodes.push(dot(...p,12,{fill:n===target?C.light:C.paper,stroke:C.teal,width:1.35})+label(p[0],p[1]+4,count,C.ink,13));
      });
    }
    let art=mark('coin-positive-lead',seg([41,30],[41,248],C.gold,1.4,'5 4')+
      label(41,270,'d = 0',C.gold,14)+label(389,65,'d → d + 1',C.blue,18)+label(389,93,'d → d − 1',C.teal,18)+lines.join('')+nodes.join(''));
    if(step>=2)art+=mark('coin-fill-fourth-row',label(390,137,'2, 1',C.blue,17));
    if(step>=3)art+=mark('coin-fill-last-row',label(390,174,'5 + 4 + 1 = 10',C.teal,18));
    if(step===4)art+=mark('coin-valid-sequence-fraction',frac(358,221,10,32,{color:C.blue,size:18})+label(390,225,'=',C.ink,17)+frac(427,221,5,16,{color:C.teal,size:22}));
    return art;
  }
  coinLead.prompt=['개수 차가 0에 닿는 경로를 빼면서 표를 채워 보자.','Fill the table while discarding all paths that reach zero lead.','填写路径表，排除领先次数降到零的路径。'];

  function chordLimit(step,t){
    const o=[141,150],r=110,p=polar(o,r,0),q=polar(o,r,120),u=polar(o,r,-120),m=polar(o,r/2,60);
    let art=mark('unit-circle-chord-perpendicular',dot(...o,r,{fill:'#f4f7fa',stroke:C.line})+
      dot(...o,r/2,{fill:C.paper,stroke:C.blue,width:1.4})+seg(p,q,C.ink,2)+draw(o,m,progress(step,1,t),C.blue,2.25)+
      point(o,'O',-12,17)+point(p,'P',12,5)+point(q,'Q',-9,-7)+point(m,'T',9,12));
    if(step>=2)art+=mark('unit-circle-tangent-angle',seg(o,p,C.line,1.3)+seg(o,q,C.line,1.3)+seg(p,u,C.line,1.3)+
      chain(arc(o,32,0,60),C.gold,1.5)+label(380,111,'60° × 2 = 120°',C.gold,19));
    if(step===3)art+=mark('unit-circle-allowed-arc',chain(arc(o,r,-120,-120+240*progress(step,3,t)),C.teal,3.1)+
      label(367,155,'240°',C.teal,20)+frac(347,220,240,360,{color:C.teal,size:18})+label(382,225,'=',C.ink,15)+frac(415,220,2,3,{color:C.teal,size:20}));
    return art;
  }
  chordLimit.prompt=['현에 내린 수선의 길이가 1이 되는 위치를 찾아보자.','Find the position where the perpendicular distance to the chord is one.','找出圆心到弦的垂直距离恰好为 1 的位置。'];

  function discriminant(step,t){
    const o=[52,230],a=[272,230],b=[272,71],c=[52,71],p=[52+220*2/3,71];
    let art=mark('roots-discriminant',label(366,81,'u² − 4v² ≥ 0',C.blue,20)+label(365,117,'u ≥ 2v',C.teal,21));
    if(step>=2)art+=mark('roots-sample-rectangle',poly([o,a,b,c],C.ink,'#f3f6f8')+poly([o,a,b,p],C.teal,C.light,1.3)+
      draw(o,p,progress(step,2,t),C.blue,2.2)+label(158,253,'30',C.ink,15)+label(144,61,'20',C.blue,15)+label(34,150,'10',C.ink,15)+
      label(285,235,'u',C.ink,15)+label(53,60,'v',C.ink,15));
    if(step===3)art+=mark('roots-probability-area',frac(350,205,200,300,{color:C.blue,size:17})+label(389,210,'=',C.ink,17)+frac(426,205,2,3,{color:C.teal,size:21}));
    return art;
  }
  discriminant.prompt=['실근이 생기는 조건을 직사각형 안에서 표시해 보자.','Shade the part of the rectangle that gives real roots.','在长方形内标出方程有实根的区域。'];

  function tangentSemicircles(step,t){
    const r=15/8,u=36,x=43,y=86,h=3*u,w=6*u;
    const a=[x,y],b=[x+w,y],c=[x+w,y+h],d=[x,y+h],p=[x+u*r,y],q=[x+w-u*r,y+h],s=[q[0],p[1]];
    const e=[x+2*u*r,y],f=[x+w-2*u*r,y+h],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];
    let art=mark('semicircles-centres',poly([a,b,c,d],C.ink)+
      '<path d="M'+a.join(' ')+' A'+u*r+' '+u*r+' 0 0 0 '+e.join(' ')+' Z" fill="#dce9f4" stroke="#325e93"/>'+
      '<path d="M'+f.join(' ')+' A'+u*r+' '+u*r+' 0 0 1 '+c.join(' ')+' Z" fill="#d9eeea" stroke="#006963"/>'+
      point(m,'T',-9,6)+point(p,'O₁',-8,-10)+point(q,'O₂',10,18)+draw(p,q,progress(step,1,t),C.gold,2)+label(370,85,'O₁O₂ = 2r',C.gold,20));
    if(step>=2)art+=mark('semicircles-right-triangle',seg(p,s,C.blue,1.75,'4 3')+seg(s,q,C.teal,1.75,'4 3')+
      label(372,132,'(6 − 2r)² + 3² = (2r)²',C.blue,17));
    if(step===3)art+=mark('semicircles-radius',label(362,179,'45 − 24r = 0',C.teal,19)+frac(376,222,15,8,{color:C.teal,size:22}));
    return art+[[a,'A',-9,-7],[b,'B',10,-7],[c,'C',9,13],[d,'D',-10,13],[e,'E',3,-8],[f,'F',-4,13]].map(([v,n,dx,dy])=>point(v,n,dx,dy)).join('');
  }
  tangentSemicircles.prompt=['두 반원의 중심을 이은 선분과 가로·세로 거리로 직각삼각형을 만들어 보자.','Build a right triangle from the centre distance and its two components.','用圆心连线及它的水平、竖直分量组成直角三角形。'];

  function gridPath(step,t){
    const at=([x,y])=>[62+47*x,244-47*y];
    let art=mark('path-one-direction-in-column',Array.from({length:25},(_,i)=>dot(...at([i%5,Math.floor(i/5)]),2,{fill:C.muted})).join('')+
      seg(at([0,0]),at([4,0]),C.ink,1.2)+draw(at([1,0]),at([1,2]),progress(step,1,t),C.teal,3)+
      [1,2,3,4].map(n=>label(43,248-47*n,n,C.ink,13)).join(''));
    if(step>=2)art+=mark('path-height-sequence',chain([[1,0],[1,2],[2,2],[2,3],[3,3],[3,0]].map(at),C.teal,3)+
      [[1,2],[2,3]].map(p=>dot(...at(p),4.5,{fill:C.gold})).join('')+label(366,79,'(2, 3)',C.gold,20));
    if(step>=3)art+=mark('path-multiply-choices',label(378,136,'(5 − d) × 4ᵈ',C.blue,20));
    if(step===4)art+=mark('path-count-all-widths',label(368,197,'16 + 48 + 128 + 256',C.teal,17)+write(370,243,['448'],t,{size:23}));
    return art;
  }
  gridPath.prompt=['오른쪽으로 움직이는 두 높이를 먼저 고르고 경로를 완성해 보자.','Choose the heights of two rightward steps, then complete the path.','先选两次右移的高度，再完成整条路径。'];

  function cardFan(step,t){
    const a=[0,0],b=[1,0],c=[1,Math.sqrt(3)],d=[0,Math.sqrt(3)],f=[Math.sqrt(3),1],h=[1,2-1/Math.sqrt(3)];
    const rotate=(p,ang)=>[p[0]*Math.cos(ang)-p[1]*Math.sin(ang),p[0]*Math.sin(ang)+p[1]*Math.cos(ang)];
    const card=[a,b,c,d],fan=[a,f,h,c];
    const at=([x,y])=>[73+89*x,214-89*y],ring=([x,y])=>[145+51*x,149-51*y];
    if(step===1)return mark('fan-twelve-rotations',[...Array(12).keys()].map(i=>poly(card.map(p=>ring(rotate(p,i*Math.PI/6))),C.line,'none',1)).join('')+
      poly(fan.map(ring),C.teal,C.light)+label(370,106,'360° ÷ 30°',C.blue,20));
    let art=mark('fan-twelve-rotations',label(393,47,'12 × 30°',C.blue,17));
    art+=mark('fan-intersection-h',poly(card.map(at),C.blue,'#e0edf6',1.6)+poly(card.map(p=>at(rotate(p,-Math.PI/6))),C.teal,'none',1.7)+
      [[a,'A',-11,4],[b,'B',5,15],[c,'C',4,-10],[d,'D',-8,-10],[f,'F',10,2],[h,'H',14,-2]].map(([p,n,x,y])=>point(at(p),n,x,y)).join('')+
      label(386,82,'x + √3 y = 2√3',C.blue,16));
    if(step>=3)art+=mark('fan-sector-boundary',chain(arc(at(a),89*2/Math.sqrt(3),30,60),C.gold,1.4)+poly(fan.map(at),C.teal,'none',3)+
      label(384,125,'2 ÷ √3 < √3',C.teal,19));
    if(step>=4)art+=mark('fan-subtract-notch',poly([f,h,c].map(at),C.gold,'#f1dec7',1.6)+
      label(387,173,'HC = 4 ÷ √3 − 2',C.gold,17)+label(385,202,'S(△AFC) = 1',C.teal,17));
    if(step===5)art+=mark('fan-total-area',write(381,256,['20√3 − 24'],t,{size:23}));
    return art+(step>=3?point(at(h),'H',13,7):'');
  }

  const writeMath=(...args)=>window.GFIELDInk2023.write(...args);
  const powerFactorLabels=[
    ['분자와 분모에서 같은 거듭제곱 묶기','공통인수를 약분해 계산하기'],
    ['Extract the common power from both parts','Cancel the common factor and evaluate'],
    ['从分子分母提取相同的幂','约去公因数并计算']
  ];
  function cancelCommonLargePower(step,t,locale){
    const h=label(250,29,powerFactorLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('power-fraction-factor-the-common-power',h+
      frac(250,137,'2²⁰²³(2³+2²−1)','2²⁰²³(2−1)',{size:25,color:C.teal}));
    return mark('power-fraction-cancel-and-evaluate',h+
      frac(232,92,'8+4−1','2−1',{size:25,color:C.teal})+
      writeMath(250,198,['= 11'],t,{size:29}));
  }
  cancelCommonLargePower.stepCount=2;

  const similarMassLabels=[
    ['높이의 비에서 부피의 비 구하기','같은 재료의 질량 비교'],
    ['Cube the height ratio to get the volume ratio','Compare the masses of the same material'],
    ['把高度比立方得到体积比','比较相同材料制成的质量']
  ];
  function scaleSolidMassWithSimilarity(step,t,locale){
    const h=label(250,29,similarMassLabels[locale][step-1],C.muted,17);
    const block=(x,s,ink)=>poly([[x,185],[x+s,185],[x+s,185-s],[x,185-s]],ink,C.light)+
      poly([[x,185-s],[x+s,185-s],[x+s+s*.25,185-s*1.25],[x+s*.25,185-s*1.25]],ink,C.paper)+
      poly([[x+s,185],[x+s*1.25,185-s*.25],[x+s*1.25,185-s*1.25],[x+s,185-s]],ink,C.light);
    const fig=h+block(40,67,C.teal)+block(149,67*4/3,C.blue);
    if(step===1)return mark('similar-mass-cube-the-scale',fig+
      label(75,214,'6',C.ink,18)+label(196,214,'8',C.ink,18)+
      frac(310,94,'8','6',{size:21,color:C.teal})+label(351,98,'=',C.ink,20)+frac(405,94,'4','3',{size:21,color:C.teal})+
      frac(372,188,'64','27',{size:24,color:C.teal}));
    return mark('similar-mass-multiply-by-the-volume-ratio',fig+
      label(75,214,'486',C.ink,18)+label(196,214,'1152',C.ink,18)+
      label(308,112,'486 ×',C.ink,20)+frac(399,106,'64','27',{size:22,color:C.teal})+
      writeMath(368,203,['=1152'],t,{size:25}));
  }
  scaleSolidMassWithSimilarity.stepCount=2;

  const beesVolumeLabels=[
    ['한 꼭짓점에서 색칠되는 구의 부분','꼭짓점 여덟 곳의 부피 합치기','상자 전체에서 닿는 부분 빼기'],
    ['Find the part of a sphere at one corner','Combine the volumes at all eight corners','Subtract the reachable volume from the box'],
    ['求一个角落处能到达的球的一部分','合并八个角落的体积','从长方体中减去可到达的体积']
  ];
  function subtractEightBeeReachOctants(step,t,locale){
    const h=label(250,29,beesVolumeLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('bee-reach-one-spherical-octant',h+
      '<path d="M94 172 L94 83 A89 89 0 0 1 183 172 Z" fill="'+C.light+'" stroke="'+C.teal+'"/>'+
      seg([94,172],[51,210],C.muted)+seg([51,210],[141,210],C.muted)+seg([141,210],[183,172],C.muted)+
      label(139,194,'r = ½',C.ink,18)+frac(366,125,'1','8',{size:29,color:C.teal}));
    if(step===2)return mark('bee-reach-eight-octants-form-one-sphere',h+
      dot(127,143,83,{fill:C.light,stroke:C.teal,width:2})+
      seg([44,143],[210,143],C.teal)+seg([127,60],[127,226],C.teal)+
      '<ellipse cx="127" cy="143" rx="83" ry="21" fill="none" stroke="'+C.blue+'"/>'+
      frac(311,91,'4π','3',{size:24,color:C.teal})+label(378,96,'× (½)³',C.ink,21)+
      frac(381,199,'π','6',{size:24,color:C.teal}));
    return mark('bee-reach-subtract-from-box-volume',h+
      writeMath(250,87,['1 × 2 × 3 = 6'],part(t,0,.59),{size:26})+
      label(224,192,'6 −',C.ink,26)+frac(284,185,'π','6',{size:25,color:C.teal}));
  }
  subtractEightBeeReachOctants.stepCount=3;

  const rationalEquationLabels=[
    ['분모가 0이 되는 수 제외','분모를 통분해 식 정리하기','양수인 해를 확인하기'],
    ['Exclude values with zero denominators','Combine the pairs and clear denominators','Keep the positive solution in the domain'],
    ['排除让分母为零的值','各边通分并消去分母','检验在定义域内的正解']
  ];
  function solveEquationWithTwoDenominatorPairs(step,t,locale){
    const h=label(250,29,rationalEquationLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('rational-pairs-exclude-three-and-four',h+
      writeMath(250,87,['x>0, x≠3,4'],part(t,0,.58),{size:26})+
      label(154,189,'x+4, x−4',C.teal,23)+label(354,189,'x+3, x−3',C.blue,23));
    if(step===2)return mark('rational-pairs-clear-denominators',h+
      frac(161,81,'6x','x²−16',{size:22,color:C.teal})+label(250,86,'=',C.ink,22)+
      frac(339,81,'8x','x²−9',{size:22,color:C.teal})+
      writeMath(250,203,['3(x²−9) = 4(x²−16)'],t,{size:24}));
    return mark('rational-pairs-keep-positive-root',h+
      writeMath(250,90,['x²=37'],part(t,0,.59),{size:28})+
      writeMath(250,199,['x=√37'],part(t,.43,1),{size:29}));
  }
  solveEquationWithTwoDenominatorPairs.stepCount=3;

  const integerQuotientLabels=[
    ['나눗셈으로 정수 부분과 나머지 구하기','분모가 3의 약수가 되는 경우','가능한 n을 모두 세기'],
    ['Separate the quotient and remainder','Find when the denominator divides three','Count all possible integers n'],
    ['分开整数商与余数','找出分母是 3 的因数的情况','数出所有可能的整数 n']
  ];
  function countIntegerQuotientInputs(step,t,locale){
    const h=label(250,29,integerQuotientLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('integer-quotient-divide-polynomial-by-linear',h+
      writeMath(250,83,['n²−1=(n+2)(n−2)+3'],part(t,0,.51),{size:24})+
      label(201,190,'n−2 +',C.ink,22)+frac(301,185,'3','n+2',{size:23,color:C.teal}));
    if(step===2)return mark('integer-quotient-choose-signed-divisors',h+
      writeMath(250,86,['(n+2) ∣ 3'],part(t,0,.55),{size:25})+
      writeMath(250,194,['n+2 ∈ {−3,−1,1,3}'],part(t,.42,1),{size:25}));
    return mark('integer-quotient-count-four-allowed-n',h+
      [['n+2','−3','−1','1','3'],['n','−5','−3','−1','1']].map((row,i)=>row.map((v,j)=>
         rect(40+84*j,65+51*i,84,51,{fill:i===1?C.light:C.paper,stroke:C.line})+
         label(82+84*j,98+51*i,v,C.ink,20)).join('')).join('')+
      writeMath(250,224,['4'],t,{size:28}));
  }
  countIntegerQuotientInputs.stepCount=3;

  const circleCoefficientLabels=[
    ['두 점을 대입해 a와 c 찾기','세 번째 점을 대입해 계수의 합 구하기'],
    ['Use two points to find a and c','Use the third point and add the coefficients'],
    ['代入两点求 a 与 c','代入第三点并求系数之和']
  ];
  function determineCircleEquationCoefficients(step,t,locale){
    const h=label(250,29,circleCoefficientLabels[locale][step-1],C.muted,17);
    const on=([x,y])=>[95+29*x,198-29*y];
    const [ox,oy]=on([1.5,2]);
    const fig=h+dot(ox,oy,72.5,{fill:'none',stroke:C.line,width:2})+
      seg(on([-1.4,0]),on([4.6,0]),C.line)+seg(on([0,-1]),on([0,5]),C.line)+
      [0,1,2,3,4].map(n=>seg(on([n,-.08]),on([n,.08]),C.line)).join('')+
      [1,2,3,4].map(n=>seg(on([-.08,n]),on([.08,n]),C.line)).join('');
    const labelPoint=(p,n,dx,dy)=>dot(...on(p),4,{fill:C.teal})+label(on(p)[0]+dx,on(p)[1]+dy,n,C.ink,15);
    const p0=labelPoint([0,0],'(0,0)',-25,19),p1=labelPoint([3,0],'(3,0)',8,21);
    if(step===1)return mark('circle-coefficients-substitute-origin-and-x-intercept',fig+p0+p1+
      writeMath(362,82,['c = 0'],part(t,0,.39),{size:24})+
      writeMath(362,153,['9+3a=0'],part(t,.28,.74),{size:23})+
      writeMath(362,223,['a=−3'],part(t,.60,1),{size:25}));
    return mark('circle-coefficients-substitute-y-intercept-and-sum',fig+p0+p1+labelPoint([0,4],'(0,4)',-23,-11)+
      writeMath(363,84,['16+4b=0'],part(t,0,.44),{size:22})+
      writeMath(363,155,['b=−4'],part(t,.31,.74),{size:24})+
      writeMath(363,224,['a+b+c=−7'],part(t,.61,1),{size:23}));
  }
  determineCircleEquationCoefficients.stepCount=2;

  const sequenceSetsLabels=[
    ['각 집합 첫 항과 마지막 항','2026이 들어갈 때 k의 조건','범위 안의 짝수 개수 구하기'],
    ['Identify the first and last terms of each set','Find the allowed values of k for 2026','Count the even integers in this range'],
    ['找出每个集合的首项和末项','找出包含 2026 时 k 的条件','数出范围内的偶数']
  ];
  function countArithmeticSetsContainingTarget(step,t,locale){
    const h=label(250,29,sequenceSetsLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('arithmetic-sets-find-the-last-term',h+
      ['k','k+2','k+4','…','3k−2'].map((s,i)=>rect(40+84*i,69,84,59,{fill:i===4?C.light:C.paper,stroke:C.line})+
        label(82+84*i,106,s,C.ink,19)).join('')+
      writeMath(250,220,['k+2(k−1)=3k−2'],t,{size:25}));
    if(step===2)return mark('arithmetic-sets-bound-and-parity-of-k',h+
      writeMath(250,85,['k ≤ 2026 ≤ 3k−2'],part(t,0,.58),{size:24})+
      writeMath(250,184,['676 ≤ k ≤ 2026'],part(t,.42,1),{size:25}));
    return mark('arithmetic-sets-count-even-indices',h+
      frac(217,87,'2026−676','2',{size:23,color:C.teal})+
      label(335,94,'+ 1 = 676',C.ink,21)+
      writeMath(250,195,['6+7+6=19'],t,{size:27}));
  }
  countArithmeticSetsContainingTarget.stepCount=3;

  const deskStateLabels=[
    ['한 명 또는 두 명이 앉는 자리','세 명이 앉을 때 중복 빼기','네 명과 다섯 명까지 합산'],
    ['List the one- and two-student configurations','Remove duplicate triples of occupied desks','Add the four- and five-student configurations'],
    ['列出一人和两人时的座位组合','去掉重复的三人座位组合','计入四人与五人的座位组合']
  ];
  function enumerateDeskSeatingStates(step,t,locale){
    const h=label(250,29,deskStateLabels[locale][step-1],C.muted,17);
    const table=(arr,y)=>arr.map((value,j)=>{
      const size=420/arr.length;
      return rect(40+size*j,y,size,48,{fill:C.light,stroke:C.line})+
        label(40+size*(j+.5),y+30,value,C.ink,17);
    }).join('');
    if(step===1)return mark('desks-enumerate-separated-pairs',h+
      table(['1','2','3','4','5'],59)+table(['13','14','15','24','25','35'],128)+
      writeMath(250,226,['5, 6'],t,{size:26}));
    if(step===2)return mark('desks-enumerate-distinct-three-student-sets',h+
      table(['124','125','134','135'],55)+table(['145','235','245'],127)+
      writeMath(250,225,['7'],t,{size:26}));
    return mark('desks-add-four-and-five-student-configurations',h+
      table(['1235','1245','1345'],56)+table(['12345'],123)+
      writeMath(250,225,['5+6+7+3+1=22'],t,{size:24}));
  }
  enumerateDeskSeatingStates.stepCount=3;

  const cubeSumLabels=[
    ['지수를 밑이 2인 두 수로 바꾸기','합의 세제곱에서 두 세제곱을 분리하기'],
    ['Express the powers in two base-two terms','Recover the sum of the two cubes'],
    ['用两个以 2 为底的幂来改写','从和的立方求两个立方之和']
  ];
  function recoverCubesFromGivenSumAndProduct(step,t,locale){
    const h=label(250,29,cubeSumLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('cube-sum-use-the-given-sum-and-product',h+
      writeMath(250,76,['a=2ʳ, b=2ˢ'],part(t,0,.45),{size:25})+
      writeMath(250,147,['a+b=7, ab=4'],part(t,.31,.73),{size:25})+
      writeMath(250,224,['8ʳ+8ˢ=a³+b³'],part(t,.60,1),{size:24}));
    return mark('cube-sum-subtract-the-mixed-term',h+
      writeMath(250,83,['(a+b)³=a³+b³+3ab(a+b)'],part(t,0,.46),{size:22})+
      writeMath(250,154,['a³+b³=7³−3 × 4 × 7'],part(t,.30,.74),{size:23})+
      writeMath(250,226,['=259'],part(t,.59,1),{size:27}));
  }
  recoverCubesFromGivenSumAndProduct.stepCount=2;

  const squareColoringLabels=[
    ['하얀 칸이 0개 또는 1개인 경우','하얀 두 칸이 이웃하거나 대각선인 경우','하얀 칸의 개수별로 합산'],
    ['Color the grid with zero or one white square','Compare adjacent and diagonal white squares','Add the counts for all white-square cases'],
    ['处理零个或一个白格的情况','比较两个白格相邻或在对角的情况','按白格数量合计']
  ];
  function countFourCellColorings(step,t,locale){
    const h=label(250,29,squareColoringLabels[locale][step-1],C.muted,17);
    const colors={W:C.paper,R:'#f1c9ca',B:'#dbe8f5'};
    const grid=(x,list)=>Array.from(list,(key,i)=>rect(x+51*(i%2),58+51*Math.floor(i/2),51,51,{fill:colors[key],stroke:C.line,width:1.4})).join('');
    if(step===1)return mark('square-colors-zero-or-one-white',h+
      grid(113,'RRRR')+grid(285,'WBBB')+writeMath(164,218,['2'],t,{size:26})+writeMath(335,218,['4 × 2 = 8'],t,{size:25}));
    if(step===2)return mark('square-colors-adjacent-versus-diagonal-whites',h+
      grid(113,'WWRR')+grid(285,'WRBW')+writeMath(164,218,['4 × 2 = 8'],t,{size:24})+
      writeMath(336,218,['2 × 2 × 2 = 8'],t,{size:23}));
    return mark('square-colors-sum-all-white-counts',h+
      grid(113,'WWWR')+grid(285,'WWWW')+
      writeMath(250,214,['2+8+8+8+8+1=35'],t,{size:26}));
  }
  countFourCellColorings.stepCount=3;

  const falseStatementsLabels=[
    ['거짓 진술이 1000개 이하일 때의 모순','참인 진술의 번호 범위','참 거짓의 합으로 개수 구하기'],
    ['Rule out at most 1000 false statements','Find the index range of true statements','Use the combined truth and falsehood count'],
    ['排除假陈述不超过 1000 条','确定真陈述的编号范围','用真假陈述的总数列式']
  ];
  function countTrueAndFalseStatements(step,t,locale){
    const h=label(250,29,falseStatementsLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('false-count-at-most-one-thousand-is-impossible',h+
      writeMath(250,91,['F ≤ 1000'],part(t,0,.59),{size:28})+
      writeMath(250,189,['F = 2026 > 1000'],part(t,.42,1),{size:27}));
    if(step===2)return mark('false-count-range-of-true-statements',h+
      rect(56,71,388,55,{fill:C.paper,stroke:C.line})+rect(56,71,213,55,{fill:C.light,stroke:C.teal})+
      label(68,151,'1',C.ink,18)+label(259,151,'F−1000',C.ink,18)+label(432,151,'2026',C.ink,18)+
      writeMath(250,225,['k+1000 ≤ F'],t,{size:25}));
    return mark('false-count-solve-two-part-total',h+
      writeMath(250,79,['F+(F−1000)=2026'],part(t,0,.46),{size:24})+
      writeMath(250,152,['F=1513'],part(t,.31,.74),{size:26})+
      writeMath(250,226,['1513−1000=513'],part(t,.60,1),{size:24}));
  }
  countTrueAndFalseStatements.stepCount=3;

  const factorialPowerLabels=[
    ['팩토리얼 속 소인수 5의 개수','팩토리얼 속 소인수 3의 개수','처음 나누어떨어지지 않는 지수'],
    ['Count factors of 5 in the factorial','Count factors of 3 in the factorial','Find the first exponent that fails'],
    ['计算阶乘中质因数 5 的指数','计算阶乘中质因数 3 的指数','求第一个不能整除的指数']
  ];
  function boundPowerDividingFactorial(step,t,locale){
    const h=label(250,29,factorialPowerLabels[locale][step-1],C.muted,17);
    const times=(rows)=>rows.map((row,i)=>row.map((v,j)=>rect(40+70*j,58+i*50,70,50,{fill:i?C.light:C.paper,stroke:C.line})+
      label(75+70*j,90+i*50,v,C.ink,17)).join('')).join('');
    if(step===1)return mark('factorial-power-count-fives',h+
      times([['5','25','125','625'],['405','81','16','3']])+
      writeMath(250,220,['405+81+16+3=505'],t,{size:24}));
    if(step===2)return mark('factorial-power-count-threes',h+
      times([['3','9','27','81','243','729'],['675','225','75','25','8','2']])+
      writeMath(250,220,['675+225+75+25+8+2=1010'],t,{size:22}));
    return mark('factorial-power-first-failure',h+
      writeMath(250,82,['4n ≤ 1010, 2n ≤ 505'],part(t,0,.48),{size:23})+
      writeMath(250,150,['n ≤ 252'],part(t,.31,.75),{size:26})+
      writeMath(250,225,['252+1=253'],part(t,.60,1),{size:27}));
  }
  boundPowerDividingFactorial.stepCount=3;

  const alternateGameLabels=[
    ['아니카가 먼저 뽑는 경우','벤이 먼저 뽑는 경우','두 확률의 차이'],
    ['Start with Anika’s draw','Start with Ben’s draw','Find the difference between the probabilities'],
    ['阿妮卡先抽时的情况','本先抽时的情况','求两个概率的差']
  ];
  function compareAlternatingDrawWinOdds(step,t,locale){
    const h=label(250,29,alternateGameLabels[locale][step-1],C.muted,17);
    const start=(top,end)=>rect(64,75,83,57,{fill:C.light,stroke:C.teal})+label(106,111,top,C.ink,22)+
      rect(351,75,83,57,{fill:C.light,stroke:C.teal})+label(392,111,end,C.ink,22)+
      draw([159,103],[339,103],t);
    if(step===1)return mark('alternate-draw-anika-passes-to-ben',h+start('A','B')+
      frac(250,70,'2','5',{size:20,color:C.teal})+label(181,187,'A =',C.ink,22)+frac(250,183,'2','5',{size:23,color:C.teal})+
      label(298,187,'B',C.ink,22));
    if(step===2)return mark('alternate-draw-ben-wins-or-passes',h+start('B','A')+
      frac(250,70,'3','5',{size:20,color:C.teal})+label(147,194,'B =',C.ink,22)+
      frac(210,189,'2','5',{size:23,color:C.teal})+label(266,194,'+',C.ink,19)+
      frac(320,189,'3','5',{size:23,color:C.teal})+label(370,194,'A',C.ink,22));
    return mark('alternate-draw-solve-and-subtract',h+
      label(180,84,'B =',C.ink,21)+frac(246,80,'10','19',{size:21,color:C.teal})+
      label(180,150,'A =',C.ink,21)+frac(246,146,'4','19',{size:21,color:C.teal})+
      label(180,221,'B−A =',C.ink,21)+frac(260,217,'6','19',{size:22,color:C.teal}));
  }
  compareAlternatingDrawWinOdds.stepCount=3;

  const tripleRemainderLabels=[
    ['1부터 7까지 나머지가 한 번씩 나옴','8 이상을 받은 사람이 0명 또는 1명','8 이상을 받은 사람이 2명','8 이상을 받은 사람이 3명'],
    ['See each remainder once from 1 to 7','Count zero or one number at least eight','Count two numbers at least eight','Count three numbers at least eight'],
    ['1 至 7 中每种余数恰好出现一次','计算零人或一人拿到至少 8 的情况','计算两人拿到至少 8 的情况','计算三人都拿到至少 8 的情况']
  ];
  function countTriplesWithSumDivisibleBySeven(step,t,locale){
    const h=label(250,29,tripleRemainderLabels[locale][step-1],C.muted,17);
    const sequence=(values,y)=>values.map((n,j)=>rect(33+62*j,y,62,46,{fill:y<100?C.paper:C.light,stroke:C.line})+
      label(64+62*j,y+28,String(n),C.ink,17)).join('');
    if(step===1)return mark('seven-sum-remainders-appear-once',h+
      sequence([1,2,3,4,5,6,7],63)+sequence([1,2,3,4,5,6,0],118)+
      writeMath(250,225,['a+b+c ≡ 0 (mod 7)'],t,{size:23}));
    if(step===2)return mark('seven-sum-count-zero-or-one-large-number',h+
      writeMath(250,86,['0: 7²=49'],part(t,0,.59),{size:25})+
      writeMath(250,192,['1: 3 × 3 × 7=63'],part(t,.42,1),{size:25}));
    if(step===3)return mark('seven-sum-count-two-large-numbers',h+
      writeMath(250,86,['2: 3 × 3²'],part(t,0,.59),{size:27})+
      writeMath(250,195,['=27'],part(t,.42,1),{size:30}));
    return mark('seven-sum-count-three-large-numbers-and-total',h+
      writeMath(250,76,['(1,3,3), (2,2,3)'],part(t,0,.46),{size:24})+
      writeMath(250,150,['3+3=6'],part(t,.31,.75),{size:25})+
      writeMath(250,226,['49+63+27+6=145'],part(t,.60,1),{size:24}));
  }
  countTriplesWithSumDivisibleBySeven.stepCount=4;

  const expectedCubeFacesLabels=[
    ['한 면에서 파란 꼭짓점이 0개 또는 1개','나머지 확률은 파란 꼭짓점 2개 이상','여섯 면의 기대값 합치기'],
    ['Find zero or one blue vertex on a face','Take the complement for two or more','Add the expectations of all six faces'],
    ['求一个面上零个或一个蓝色顶点的概率','用补集求至少两个蓝色顶点','把六个面的期望相加']
  ];
  function sumExpectedCubeFaceIndicators(step,t,locale){
    const h=label(250,29,expectedCubeFacesLabels[locale][step-1],C.muted,17);
    const face=(x,blue)=>rect(x,63,90,90,{fill:C.paper,stroke:C.line})+
      [[x,63],[x+90,63],[x,153],[x+90,153]].map(([a,b],i)=>
        dot(a,b,5,{fill:i<blue?C.blue:C.paper,stroke:C.blue,width:2})).join('');
    if(step===1)return mark('cube-expectation-zero-or-one-blue',h+face(90,0)+face(315,1)+
      label(96,221,'(',C.ink,21)+frac(130,216,'2','3',{size:20,color:C.teal})+label(167,221,')⁴',C.ink,21)+
      label(277,221,'4·(',C.ink,21)+frac(316,216,'1','3',{size:19,color:C.teal})+label(350,221,')·(',C.ink,20)+
      frac(389,216,'2','3',{size:19,color:C.teal})+label(421,221,')³',C.ink,21));
    if(step===2)return mark('cube-expectation-take-the-complement',h+
      label(113,87,'1−(',C.ink,21)+frac(152,82,'2','3',{size:18,color:C.teal})+label(201,87,')⁴−4·(',C.ink,21)+
      frac(255,82,'1','3',{size:18,color:C.teal})+label(295,87,')·(',C.ink,21)+
      frac(334,82,'2','3',{size:18,color:C.teal})+label(371,87,')³',C.ink,21)+
      frac(250,183,'11','27',{size:24,color:C.teal}));
    const square=[[90,112],[192,112],[192,205],[90,205]],back=square.map(([x,y])=>[x+47,y-49]);
    return mark('cube-expectation-add-six-face-expectations',h+
      poly(square,C.teal,C.light)+poly([square[0],square[1],back[1],back[0]],C.teal,C.paper)+
      poly([square[1],square[2],back[2],back[1]],C.teal,C.light)+
      label(324,137,'6 ×',C.ink,21)+frac(377,132,'11','27',{size:23,color:C.teal})+
      label(337,216,'=',C.ink,22)+frac(390,212,'22','9',{size:24,color:C.teal}));
  }
  sumExpectedCubeFaceIndicators.stepCount=3;

  const rollingTripleMeanLabels=[
    ['각 항이 처음부터 더 큰 두 수열','C와 D의 첫 여섯 차이','C와 E의 첫 여섯 차이','양의 차이가 유지되는 수열 고르기'],
    ['Compare sequences that start termwise below C','Track the first six differences between C and D','Track the first six differences between C and E','Choose the sequence that remains ahead'],
    ['逐项比较起初小于 C 的数列','记录 C 与 D 的前六个差','记录 C 与 E 的前六个差','选择持续领先的数列']
  ];
  function compareRollingThreeTermMeans(step,t,locale){
    const h=label(250,29,rollingTripleMeanLabels[locale][step-1],C.muted,17);
    const row=(values,y)=>values.map((s,j)=>{
      const w=420/values.length,x=40+w*j;
      const cells=rect(x,y,w,51,{fill:j>=3?C.light:C.paper,stroke:C.line});
      return cells+(Array.isArray(s)?frac(x+w/2,y+23,...s,{size:17,color:C.teal}):label(x+w/2,y+33,s,C.ink,19));
    }).join('');
    if(step===1)return mark('rolling-means-termwise-comparison-preserved',h+
      writeMath(250,89,['Cᵢ>Aᵢ, Cᵢ>Bᵢ'],part(t,0,.60),{size:26})+
      writeMath(250,190,['i=1,2,3,…'],part(t,.42,1),{size:25}));
    if(step===2)return mark('rolling-means-differences-with-d',h+
      label(250,74,'C − D',C.ink,22)+row(['−1','0','1','0',['1','3'],['4','9']],101)+
      writeMath(250,223,['d₇ > 0'],t,{size:25}));
    if(step===3)return mark('rolling-means-differences-with-e',h+
      label(250,74,'C − E',C.ink,22)+row(['−1','−1','2','0',['1','3'],['7','9']],101)+
      writeMath(250,223,['d₇ > 0'],t,{size:25}));
    return mark('rolling-means-select-largest-sequence',h+
      writeMath(250,88,['d₅ > 0, d₆ > 0, d₇ > 0'],part(t,0,.59),{size:25})+
      writeMath(250,192,['C: (3,4,8)'],part(t,.43,1),{size:28}));
  }
  compareRollingThreeTermMeans.stepCount=4;

  window.GFIELDProcessAMC10B2026=Object.freeze({
    1:cancelCommonLargePower, 2:scaleSolidMassWithSimilarity, 3:subtractEightBeeReachOctants, 4:solveEquationWithTwoDenominatorPairs,
    5:chordRegions, 6:countIntegerQuotientInputs, 7:determineCircleEquationCoefficients, 8:countArithmeticSetsContainingTarget,
    9:enumerateDeskSeatingStates, 10:rotatedLines, 11:cornerTriangles, 12:coinLead,
    13:chordLimit, 14:recoverCubesFromGivenSumAndProduct, 15:discriminant, 16:countFourCellColorings,
    17:countTrueAndFalseStatements, 18:boundPowerDividingFactorial, 19:compareAlternatingDrawWinOdds, 20:countTriplesWithSumDivisibleBySeven,
    21:tangentSemicircles, 22:gridPath, 23:sumExpectedCubeFaceIndicators, 24:compareRollingThreeTermMeans,
    25:cardFan
  });
})();
