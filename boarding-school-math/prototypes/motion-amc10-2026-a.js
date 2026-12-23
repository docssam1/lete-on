(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,group,mix,part}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const poly=(p,c,f='none',w=2)=>'<polygon points="'+p.map(q=>q.join(',')).join(' ')+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  const point=(p,n,x,y)=>dot(...p,3)+label(p[0]+x,p[1]+y,n,C.ink,14);
  const hex=(o,r)=>Array.from({length:6},(_,i)=>[o[0]+r*Math.cos(i*Math.PI/3),o[1]+r*Math.sin(i*Math.PI/3)]);

  function squareHeight(step,t){
    const a=[65,46],b=[65,244],c=[263,244],d=[263,46],e=[164,244],f=[131,178];
    let art=poly([a,b,c,d],C.ink)+seg(a,e,C.line)+seg(b,d,C.line);
    art+=mark('square-parallel-bases',draw(b,e,progress(step,1,t),C.blue)+draw(a,d,progress(step,1,t),C.teal)+
      label(113,267,'12',C.blue,16)+label(164,32,'24',C.teal,16));
    if(step>=2)art+=mark('square-similar-altitudes',poly([b,e,f],C.blue,'#dbe8f5')+poly([a,d,f],C.teal,C.light)+
      seg([f[0],a[1]],[f[0],b[1]],C.gold,1.4,'5 4')+label(146,216,'8',C.gold,14)+label(147,114,'16',C.gold,14)+
      label(379,113,'12 : 24 = 1 : 2',C.gold,19)+label(379,146,'8 + 16 = 24',C.teal,19));
    if(step===3)art+=mark('square-area-result',write(379,218,['12 × 8 ÷ 2 = 48'],t,{size:19}));
    return art+[[a,'A',-10,-8],[b,'B',-12,16],[c,'C',11,16],[d,'D',11,-8],[e,'E',8,16],[f,'F',15,0]].map(([p,n,x,y])=>point(p,n,x,y)).join('');
  }
  squareHeight.prompt=['정사각형 안에서 두 닮은 삼각형의 높이를 비교해 보자.','Compare the heights of the two similar triangles inside the square.','比较正方形内两个相似三角形的高。'];

  function triangleDisk(step,t){
    const a=[44,146],b=[252,146],p=[44+208*16**2/34**2,146-208*16*30/34**2],o=[148,146];
    let art=dot(...o,104,{fill:'#edf3f9',stroke:C.ink,width:2});
    art+=mark('disk-hypotenuse',poly([a,b,p],C.teal,C.light)+draw(a,b,progress(step,1,t),C.blue,2)+
      label(79,111,'16',C.teal,14)+label(174,116,'30',C.teal,14)+label(151,167,'34',C.blue,14)+
      label(366,91,'16² + 30² = 34²',C.blue,19));
    if(step>=2)art+=mark('disk-semicircle-area','<path d="M44 146 A104 104 0 0 0 252 146 Z" fill="#fff" stroke="#325e93" stroke-width="1.5"/>'+
      dot(...o,3,{fill:C.ink})+label(149,205,'C',C.blue,16)+seg([41,95],[65,106],C.blue,1.05)+label(35,97,'A',C.blue,14)+label(177,83,'B',C.blue,14)+
      label(362,149,'C = π × 17² ÷ 2',C.blue,17));
    if(step===3)art+=mark('disk-remove-triangle',label(375,202,'A + B = C − 240',C.teal,18)+frac(361,238,'289π',2,{size:18})+write(433,238,['− 240'],t,{size:16}));
    return art;
  }
  triangleDisk.prompt=['빗변이 지름이 되면 어느 반원에서 삼각형의 넓이를 빼야 할까?','Once the hypotenuse is a diameter, identify the semicircle from which to subtract the triangle.','斜边成为直径后，找出需要减去三角形面积的半圆。'];

  function fractionTree(step,t){
    const values=[[20,27],[7,20],[7,13],[6,7],[1,6],[1,5],[1,4],[1,3],[1,2]];
    const visible=step===1?1:step===2?2:9;
    let art=mark('tree-coprime-start',frac(360,83,'p','q',{color:C.blue,size:20})+label(360,134,'gcd(p, q) = 1',C.blue,16));
    if(step>=2)art+=mark('tree-parent-rule',label(360,170,'{p, q − p}',C.teal,18));
    art+=mark('tree-backward-chain',values.slice(0,visible).map(([n,d],i)=>{
      const x=50+51*(i<5?i:8-i),y=i<5?91:194;
      return frac(x,y,n,d,{size:16,color:i===0||i===8?C.gold:C.blue})+
        (i===4||i===8||i===visible-1?'':label(x+(i<5?25:-25),y+4,i<5?'→':'←',C.teal,15));
    }).join('')+(step===3?label(229,144,'↙',C.teal,23):''));
    if(step===3)art+=mark('tree-level-eight',write(360,222,['8'],t,{size:25}));
    return art;
  }
  fractionTree.prompt=['두 아랫단계 분수 중 하나를 알 때, 윗단계의 분자와 분모를 어떻게 되찾을까?','Recover the parent numerator and denominator from a child fraction.','根据下一层的一个分数，找出上一层的分子和分母。'];

  function intersectingSquares(step,t){
    const o=[143,150],r=112,p=hex(o,r),scale=(2-Math.sqrt(3))/Math.sqrt(3);
    const square=i=>{
      const a=p[i],b=p[(i+1)%6],v=[a[1]-b[1],b[0]-a[0]];
      return [a,b,[b[0]+v[0],b[1]+v[1]],[a[0]+v[0],a[1]+v[1]]];
    };
    let art=poly(p,C.ink);
    art+=mark('hexagon-opposite-squares',poly(square(0),C.blue,'#e5eff8')+poly(square(3),C.teal)+label(386,81,'h = 1 − √3 ÷ 2',C.blue,18));
    if(step>=2)art+=mark('hexagon-three-strips',p.map((_,i)=>poly(square(i),C.muted,'none',.85)).join('')+
      poly(hex(o,r*scale),C.teal,C.light)+dot(...o,2)+label(386,144,'(2 − √3) ÷ √3',C.teal,19));
    if(step>=3)art+=mark('hexagon-lateral-bounds',dot(...o,r/2,{fill:'none',stroke:C.gold,width:1.2})+
      label(382,194,'(2 − √3) ÷ √3 < ½',C.gold,17));
    if(step===4)art+=mark('hexagon-overlap-area',label(367,240,'7√3 ÷ 2 − 6',C.teal,20)+write(454,245,['18'],t,{size:23}));
    return art;
  }
  intersectingSquares.prompt=['마주 보는 정사각형 두 개씩에서 겹치는 부분을 찾아보자.','Find the overlap formed by each pair of opposite squares.','找出每对相对的正方形重叠的部分。'];

  function dome(step,t){
    const u=40,at=([x,y])=>[150+u*x,153-u*y];
    const q=[[-2,2],[2,2],[2,0],[1,0],[1,-2],[-1,-2],[-1,0],[-2,0]].map(at);
    const o=at([0,3/8]),r=Math.sqrt(425)/8*u;
    let art=mark('dome-top-projection',poly(q,C.ink,'#f0f4f7')+seg(at([-2,0]),at([2,0]),C.line)+seg(at([0,0]),at([0,2]),C.line)+
      label(389,69,'R² = r² + 2²',C.blue,20));
    if(step>=2)art+=mark('dome-axis-symmetry',seg(at([0,2.5]),at([0,-2.5]),C.blue,1.2,'5 4')+
      [q[0],q[1],q[4],q[5]].map(p=>dot(...p,3.3,{fill:C.gold})).join(''));
    if(step>=3)art+=mark('dome-equalised-distances',dot(...o,r,{fill:'none',stroke:C.teal,width:1.8})+
      draw(o,q[1],progress(step,3,t),C.blue,2)+draw(o,q[4],progress(step,3,t),C.gold,2)+point(o,'(0, ⅜)',27,-8)+
      label(374,138,'4 + (2 − k)²',C.blue,18)+label(375,166,'1 + (k + 2)²',C.gold,18));
    if(step===4)art+=mark('dome-radius-result',label(335,225,'R =',C.teal,20)+frac(392,224,'√681','8',{color:C.teal,size:22}));
    return art;
  }
  dome.prompt=['윗면 높이에서 본 단면이 정육면체의 어느 모서리까지 닿아야 할까?','Find the corners that determine the cross-section at the height of the cube tops.','找出决定正方体顶面高度处截面的几个角点。'];

  function triples(step){
    const values=['X','O','X','X','X','O','O','O','O'],fills=['#e1eaf5','#d9eeea','#f5e6d6'];
    const wins=[
      [[0,1,2],[3,4,5],[6,7,8]],[[0,1,3],[2,4,5],[6,7,8]],
      [[0,1,2],[3,4,6],[5,7,8]],[[0,3,6],[1,2,4],[5,7,8]]
    ];
    const grid=(x,y,cell,areas=[])=>values.map((value,i)=>{
      const left=x+cell*(i%3),top=y+cell*Math.floor(i/3),area=areas.findIndex(piece=>piece.includes(i));
      return rect(left,top,cell,cell,{fill:fills[area]||C.paper,stroke:C.muted,width:1})+
        label(left+cell/2,top+cell*.67,value,value==='X'?C.blue:C.muted,cell>=42?18:13);
    }).join('');
    let art=mark('triples-corner-constraint',grid(27,66,49,step>=3?[wins[0][2]]:[])+
      (step<3?[[0,0],[2,0],[0,2],[2,2]].map(([x,y])=>dot(37+x*49,76+y*49,3,{fill:C.gold})).join(''):''));
    if(step>=2)art+=mark('triples-total-count',label(331,37,'4 × 3 − 2 = 10',C.blue,19));
    if(step===3)art+=mark('triples-all-o',grid(252,78,34,[wins[0][2]])+grid(373,78,34,[wins[2][2]]));
    if(step===4)art+=mark('triples-four-winning-partitions',wins.map((areas,i)=>grid(219+i%2*103,55+Math.floor(i/2)*102,29,areas)).join('')+
      frac(448,136,4,10,{color:C.blue,size:18})+label(448,178,'=',C.muted,15)+frac(448,203,2,5,{color:C.teal,size:19}));
    return art;
  }
  triples.prompt=['X가 네 개일 때 두 점을 얻으려면 세 조각을 어떻게 나누어야 할까?','Work out how four Xs must be distributed to earn two points.','只有四个 X 时，要得两分，三个区域应怎样分配？'];

  function turbine(step,t){
    const a=Math.sqrt(27)/2,p=step===2?progress(step,2,t):step>2?1:0,u=18;
    const yScale=mix(1,2/a,p),at=([x,y])=>[143+u*x,151-u*y*yScale];
    const centres=[[-2,4.5,'B'],[2,4.5,'A'],[-4,0,'C'],[0,0,'O'],[4,0,'F'],[-2,-4.5,'D'],[2,-4.5,'E']];
    let art=mark('turbine-affine-scale',centres.map(([x,y,n])=>{
      const q=at([x,y]),highlight=n==='A'||n==='O';
      return '<ellipse cx="'+q[0]+'" cy="'+q[1]+'" rx="'+2*u+'" ry="'+(a*yScale*u)+'" fill="'+(highlight?C.light:C.paper)+'" stroke="'+(highlight?C.teal:C.line)+'" stroke-width="1.5"/>'+point(q,n,-10,14);
    }).join('')+label(377,75,step===1?'2 × s':'2 × 2',C.blue,22));
    const o=at([0,0]),top=at([2,4.5]),corner=[top[0],o[1]];
    if(step>=2)art+=mark('turbine-scaled-circle',seg([o[0]-2*u,o[1]],[o[0]+2*u,o[1]],C.teal,1.3)+label(379,108,'r = 2',C.teal,17));
    if(step>=3)art+=mark('turbine-centre-right-triangle',seg(o,corner,C.blue,1.7,'4 3')+seg(corner,top,C.gold,1.7,'4 3')+
      seg(o,top,C.teal,1.8)+label(380,145,'2² + (9 ÷ s)² = 4²',C.teal,18));
    if(step===4)art+=mark('turbine-major-axis',label(349,201,'2s = 3√3',C.blue,20)+write(435,207,['6'],t,{size:24}));
    return art;
  }
  turbine.prompt=['세로 길이를 같은 비율로 줄이면 접점과 중심 사이의 관계가 어떻게 보일까?','Scale only the vertical distances and follow the centres and tangencies.','只缩放竖直距离，观察中心及切点之间的关系。'];

  const writeMath=(...args)=>window.GFIELDInk2023.write(...args);
  const recordTimesLabels=[
    ['LP와 EP의 재생 시간 바꾸어 세기','더 필요한 EP 장수'],
    ['Measure LP play time in EPs','Find how many more EPs are needed'],
    ['用 EP 唱片的时长表示 LP','求还需要多少张 EP']
  ];
  function matchPlayTimeWithRecords(step,t,locale){
    const h=label(250,29,recordTimesLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('record-time-one-lp-three-eps',h+
      rect(67,59,366,44,{fill:C.light,stroke:C.teal})+label(251,88,'1 LP',C.ink,19)+
      [0,1,2].map(i=>rect(67+122*i,109,122,43,{fill:'#edf3f9',stroke:C.blue})+label(128+122*i,137,'1 EP',C.ink,16)).join('')+
      writeMath(250,222,['33 × 3 = 99'],t,{size:25}));
    return mark('record-time-subtract-existing-eps',h+
      rect(66,69,369,48,{fill:C.paper,stroke:C.teal})+
      rect(66,69,369*45/99,48,{fill:C.light,stroke:C.teal})+
      label(66+369*45/198,100,'45',C.ink,19)+label(66+369*(45+27)/99,100,'?',C.blue,20)+
      label(250,145,'99 EP',C.ink,18)+writeMath(250,224,['99 − 45 = 54'],t,{size:26}));
  }
  matchPlayTimeWithRecords.stepCount=2;

  const taxShareLabels=[
    ['세금이 포함된 지불 금액 구하기','전체 금액에서 세금의 비율'],
    ['Find the amount paid including tax','Find the tax as a share of the payment'],
    ['求含税的付款金额','求税额占付款金额的比例']
  ];
  function compareTaxToFinalPayment(step,t,locale){
    const h=label(250,29,taxShareLabels[locale][step-1],C.muted,17);
    const bar=rect(61,76,378,55,{fill:C.paper,stroke:C.teal})+
      rect(61,76,378*100/127,55,{fill:C.light,stroke:C.teal})+label(210,111,'100',C.ink,20)+
      label(399,111,'27',C.blue,20);
    if(step===1)return mark('tax-share-total-with-tax',h+bar+writeMath(250,220,['100 + 27 = 127'],t,{size:26}));
    return mark('tax-share-twenty-one-percent',h+bar+
      frac(187,205,'27','127',{size:23,color:C.teal})+writeMath(271,210,['≈ 21%'],t,{size:25}));
  }
  compareTaxToFinalPayment.stepCount=2;

  const polygonAngleLabels=[
    ['두 종류의 내각에서 평균 구하기','다각형의 내각의 합과 비교'],
    ['Find the mean of the two angle sizes','Compare with the interior-angle sum'],
    ['求两种内角的平均值','与多边形内角和比较']
  ];
  function useMeanAngleToCountPolygonSides(step,t,locale){
    const h=label(250,29,polygonAngleLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('mean-angle-average-150-and-190',h+
      rect(72,70,356,62,{fill:C.paper,stroke:C.line})+
      rect(72,70,178,62,{fill:C.light,stroke:C.teal})+
      label(161,109,'150°',C.teal,23)+label(339,109,'190°',C.blue,23)+
      frac(217,203,'150° + 190°','2',{size:21,color:C.teal})+writeMath(324,208,['=170°'],t,{size:24}));
    return mark('mean-angle-solve-side-count',h+
      writeMath(250,92,['170n = 180(n − 2)'],part(t,0,.46),{size:22})+
      writeMath(250,151,['10n = 360'],part(t,.31,.76),{size:23})+
      writeMath(250,224,['n = 36'],part(t,.61,1),{size:28}));
  }
  useMeanAngleToCountPolygonSides.stepCount=2;

  const stableAverageLabels=[
    ['처음 두 항의 평균 구하기','평균과 같은 항을 추가하기','열째 항까지 같은 평균 유지'],
    ['Find the mean of the first two terms','Append a term equal to the mean','Carry the same mean through the tenth term'],
    ['求首两项的平均数','加入一项等于当前平均数的数','把同一个平均数保持到第十项']
  ];
  function illustrateStableRunningMean(step,t,locale){
    const h=label(250,29,stableAverageLabels[locale][step-1],C.muted,17);
    const ticks=seg([80,117],[420,117],C.line)+[80,250,420].map(x=>seg([x,109],[x,126],C.blue)).join('')+
      [[80,'94'],[250,'142'],[420,'190']].map(([x,n])=>label(x,152,n,C.ink,18)).join('');
    if(step===1)return mark('running-mean-two-endpoints',h+ticks+
      frac(220,207,'94+190','2',{size:22,color:C.teal})+writeMath(327,211,['=142'],t,{size:24}));
    if(step===2)return mark('running-mean-add-the-same-mean',h+
      writeMath(250,91,['142k + 142 = 142(k+1)'],part(t,0,.58),{size:24})+
      frac(230,192,'142(k+1)','k+1',{size:23,color:C.teal})+writeMath(334,199,['=142'],part(t,.42,1),{size:24}));
    return mark('running-mean-tenth-term-is-invariant',h+
      ['94','190','142','142','…','142'].map((n,i)=>rect(47+68*i,64,68,67,{fill:i>1?C.light:C.paper,stroke:C.teal})+
         label(81+68*i,108,n,C.ink,20)).join('')+writeMath(250,222,['a₁₀ = 142'],t,{size:28}));
  }
  illustrateStableRunningMean.stepCount=3;

  const positiveTriplesLabels=[
    ['두 연립방정식을 빼서 변수 하나 구하기','양의 정수인 두 변수의 순서쌍 찾기'],
    ['Subtract the equations and fix one variable','List the positive ordered pairs'],
    ['两式相减后确定一个变量','列出两个正整数的有序数对']
  ];
  function countPositiveSystemTriples(step,t,locale){
    const h=label(250,29,positiveTriplesLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('positive-system-reduce-the-equations',h+
      writeMath(250,82,['(x + 3y + 3z) − (x + y + z) = 10'],part(t,0,.46),{size:19})+
      writeMath(250,149,['2(y + z)=10'],part(t,.31,.75),{size:23})+
      writeMath(250,225,['y+z=5, x=26'],part(t,.61,1),{size:24}));
    return mark('positive-system-four-ordered-pairs',h+
      [['y',1,2,3,4],['z',4,3,2,1]].map((row,i)=>row.map((value,j)=>
        rect(42+83*j,60+48*i,83,48,{fill:j>0?C.light:C.paper,stroke:C.line})+
        label(83+83*j,90+48*i,String(value),C.ink,18)).join('')).join('')+
      writeMath(250,222,['(26,y,z): 4'],t,{size:25}));
  }
  countPositiveSystemTriples.stepCount=2;

  const roundedSpeedLabels=[
    ['반올림 전 거리와 시간의 범위','가능한 속력의 하한 구하기','시속 75마일이 가능한지 확인'],
    ['Find the distance and time intervals','Find the lower bound on speed','Check that 75 miles per hour works'],
    ['求四舍五入前的距离与时间范围','求速度的下界','检验每小时 75 英里可行']
  ];
  function constrainSpeedFromRoundedMeasurements(step,t,locale){
    const h=label(250,29,roundedSpeedLabels[locale][step-1],C.muted,17);
    const d=[['거리','시간'],['Distance','Time'],['距离','时间']][locale];
    if(step===1)return mark('rounding-speed-measurement-intervals',h+
      [[88,'6.5','7.5'],[191,'4.5','5.5']].map(([y,lo,hi],i)=>
        label(115,y,d[i],C.muted,17)+seg([202,y],[421,y],C.line)+draw([227,y],[397,y],t)+
        dot(227,y,4,{fill:C.teal})+dot(397,y,4,{fill:C.paper,stroke:C.teal,width:2})+
        label(227,y+24,lo,C.ink,18)+label(397,y+24,hi,C.ink,18)).join(''));
    if(step===2)return mark('rounding-speed-bound-by-shortest-distance-and-longest-time',h+
      frac(185,91,'6.5 × 60','5.5',{size:23,color:C.teal})+label(263,96,'=',C.ink,22)+
      frac(328,91,'780','11',{size:23,color:C.teal})+writeMath(250,211,['v > 70.90…'],t,{size:27}));
    return mark('rounding-speed-test-seventy-five',h+
      frac(225,86,'6.5 × 60','75',{size:23,color:C.teal})+writeMath(306,91,['= 5.2'],part(t,0,.58),{size:23})+
      writeMath(250,207,['6.5 → 7, 5.2 → 5'],part(t,.41,1),{size:24}));
  }
  constrainSpeedFromRoundedMeasurements.stepCount=3;

  const repeatedSidesLabels=[
    ['닮음비와 대응하는 작은 변','두 삼각형의 대응변 비교','가장 긴 변의 길이 구하기'],
    ['Find the small side that scales to 9','Line up the corresponding side lengths','Find the longest side'],
    ['找出放大后为 9 的短边','对齐两个三角形的对应边','求最长边']
  ];
  function matchTheTwoSimilarTriangles(step,t,locale){
    const h=label(250,29,repeatedSidesLabels[locale][step-1],C.muted,17);
    const headings=[['작은 삼각형','큰 삼각형'],['Smaller','Larger'],['较小','较大']][locale];
    const cells=(rows,active)=>rows.map((row,i)=>row.map((v,j)=>{
      const w=j?92:135,x=j?165+(j-1)*92:30;
      return rect(x,62+56*i,w,56,{fill:active(i,j)?C.light:C.paper,stroke:C.line})+
        label(x+w/2,96+56*i,v,C.ink,19);
    }).join('')).join('');
    if(step===1)return mark('similar-side-nines-correspond-to-different-sides',h+
      cells([[headings[0],'9 ÷ k','9','12'],[headings[1],'9','?','?']],(i,j)=>j===1)+
      writeMath(250,224,['k > 1'],t,{size:27}));
    if(step===2)return mark('similar-side-twelve-must-match-nine-k',h+
      cells([[headings[0],'9 ÷ k','9','12'],[headings[1],'9','9k','12k']],(i,j)=>j>=2)+
      writeMath(173,221,['12k > 12'],part(t,0,.65),{size:23})+label(250,225,'⇒',C.teal,21)+
      writeMath(325,221,['9k = 12'],part(t,.40,1),{size:23}));
    return mark('similar-side-scale-longest-side',h+
      frac(230,82,'4','3',{size:24,color:C.teal})+label(155,87,'k =',C.ink,23)+
      writeMath(250,172,['12 × 4 ÷ 3 = 16'],part(t,0,.62),{size:24})+
      writeMath(250,231,['9 + 12 > 16'],part(t,.44,1),{size:23}));
  }
  matchTheTwoSimilarTriangles.stepCount=3;

  const squareMeanLabels=[
    ['제곱수의 평균과 가운데 항','두 값의 비를 33/25로 놓기','분모를 없애 항의 개수 구하기'],
    ['Find the mean and middle square','Set their ratio equal to 33/25','Clear the denominators and solve'],
    ['求平方数的平均值和中位数','令两者之比为 33/25','消去分母并求项数']
  ];
  function compareMeanAndMedianOfSquares(step,t,locale){
    const h=label(250,29,squareMeanLabels[locale][step-1],C.muted,17);
    const tags=[['평균','중앙값'],['Mean','Median'],['平均值','中位数']][locale];
    if(step===1)return mark('square-mean-write-mean-and-median',h+
      label(140,105,tags[0],C.blue,17)+frac(331,107,'(n+1)(2n+1)','6',{size:22,color:C.teal})+
      label(140,202,tags[1],C.blue,17)+frac(331,203,'(n+1)²','4',{size:22,color:C.teal}));
    if(step===2)return mark('square-mean-ratio',h+
      frac(164,130,'2(2n+1)','3(n+1)',{size:23,color:C.teal})+label(256,134,'=',C.ink,22)+
      frac(340,130,'33','25',{size:23,color:C.teal}));
    return mark('square-mean-solve-odd-length',h+
      writeMath(250,96,['50(2n+1)=99(n+1)'],part(t,0,.58),{size:22})+
      writeMath(250,202,['n=49'],part(t,.42,1),{size:29}));
  }
  compareMeanAndMedianOfSquares.stepCount=3;

  const listedLcmLabels=[
    ['목록에서 최소공배수 후보 찾기','최소공배수가 240인 경우','최소공배수가 n인 경우'],
    ['Identify the possible LCM entries','Check the case where the LCM is 240','Check the case where the LCM is n'],
    ['找出列表中可能的最小公倍数','检验最小公倍数为 240 的情况','检验最小公倍数为 n 的情况']
  ];
  function classifyListedLeastCommonMultiple(step,t,locale){
    const h=label(250,29,listedLcmLabels[locale][step-1],C.muted,17);
    const row=(vals,y)=>vals.map((v,i)=>rect(41+69*i,y,69,50,{fill:i>=4?C.light:C.paper,stroke:C.line})+
      label(76+69*i,y+32,v,C.ink,18)).join('');
    if(step===1)return mark('listed-lcm-two-candidates',h+row(['2','5','24','60','240','n'],69)+
      writeMath(250,214,['LCM ≥ 240'],t,{size:27}));
    if(step===2)return mark('listed-lcm-three-digit-proper-divisor',h+
      writeMath(250,94,['240 ÷ 2 = 120'],part(t,0,.57),{size:25})+
      writeMath(250,202,['240 ÷ 3 = 80'],part(t,.44,1),{size:25}));
    return mark('listed-lcm-multiples-of-two-hundred-forty',h+row(['120','480','720','960'],69)+
      writeMath(250,216,['120+480+720+960=2280'],t,{size:22}));
  }
  classifyListedLeastCommonMultiple.stepCount=3;

  const sockOrderLabels=[
    ['맨 끝에 이어지는 같은 색 양말','끝 세 자리의 색 조건','두 조건의 확률을 곱하기'],
    ['Find the final same-color run','Read the last three colors','Multiply the two conditional probabilities'],
    ['找出末尾连续同色的袜子','检查末三只袜子的颜色','把两个条件概率相乘']
  ];
  function countFinalMatchingSockRun(step,t,locale){
    const h=label(250,29,sockOrderLabels[locale][step-1],C.muted,17);
    const socks=(colors)=>colors.map((color,i)=>rect(38+61*i,79,55,62,{fill:color,stroke:C.line})+
      (color===C.paper?'':label(65+61*i,116,color===C.light?'A':'B',C.ink,19))).join('');
    if(step===1)return mark('sock-run-last-contiguous-color',h+socks([C.paper,C.light,'#e1eafb',C.light,'#e1eafb','#e1eafb','#e1eafb'])+
      draw([284,161],[459,161],t,C.gold));
    if(step===2)return mark('sock-run-last-two-same-third-different',h+socks([C.paper,C.paper,C.paper,C.paper,C.light,'#e1eafb','#e1eafb'])+
      draw([281,162],[464,162],t,C.teal)+label(374,217,'A–B–B',C.blue,24));
    return mark('sock-run-multiply-tail-probabilities',h+
      frac(123,128,'99','199',{size:24,color:C.teal})+label(184,133,'×',C.ink,21)+
      frac(246,128,'100','198',{size:24,color:C.teal})+label(312,133,'=',C.ink,21)+
      frac(374,128,'50','199',{size:24,color:C.teal}));
  }
  countFinalMatchingSockRun.stepCount=3;

  const handshakeLabels=[
    ['전체 악수로 참가자 수 구하기','다른 모임끼리의 악수로 곱 구하기','합과 곱이 맞는 두 인원수'],
    ['Find the total number of people','Use cross-club pairs to find the product','Choose the sizes with the right sum and product'],
    ['由总握手次数求参加人数','用跨社团握手求人数的乘积','找出和与积都符合的两个人数']
  ];
  function findClubSizesFromHandshakeCounts(step,t,locale){
    const h=label(250,29,handshakeLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('club-handshakes-count-all-pairs',h+
      frac(163,95,'n(n−1)','2',{size:21,color:C.teal})+writeMath(320,100,['=119+112=231'],part(t,0,.57),{size:21})+
      writeMath(250,208,['22 × 21 = 462 ⇒ n = 22'],part(t,.42,1),{size:25}));
    if(step===2)return mark('club-handshakes-count-cross-club-pairs',h+
      rect(132,61,236,117,{fill:C.light,stroke:C.teal})+
      label(250,135,'ab = 112',C.teal,24)+label(250,56,'a',C.ink,18)+label(119,126,'b',C.ink,18)+
      writeMath(250,226,['a+b=22'],t,{size:24}));
    return mark('club-handshakes-choose-factor-pair',h+
      writeMath(250,83,['8 × 14 = 112'],part(t,0,.45),{size:24})+
      writeMath(250,153,['8 + 14 = 22'],part(t,.31,.73),{size:24})+
      writeMath(250,226,['14 − 8 = 6'],part(t,.59,1),{size:27}));
  }
  findClubSizesFromHandshakeCounts.stepCount=3;

  const triangleParameterLabels=[
    ['변의 길이가 양수인 범위','세 가지 삼각형 부등식','가능한 정수를 수직선에 표시'],
    ['Find where the side lengths are positive','Inspect the three triangle inequalities','Mark the allowed integers'],
    ['求边长为正的范围','逐条检查三角形不等式','标出符合条件的整数']
  ];
  function solveTriangleSideParameter(step,t,locale){
    const h=label(250,29,triangleParameterLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('side-parameter-positivity-bound',h+
      writeMath(250,93,['c > 0 ⇒ t > −1'],part(t,0,.58),{size:24})+
      writeMath(250,199,['t ∈ ℤ ⇒ t ≥ 0'],part(t,.44,1),{size:24}));
    if(step===2)return mark('side-parameter-factor-differences',h+
      writeMath(250,75,['a+b−c = t²+t+4'],part(t,0,.45),{size:22})+
      writeMath(250,150,['a+c−b = (t−2)(t+1)'],part(t,.31,.74),{size:21})+
      writeMath(250,224,['b+c−a = (10−t)(t+1)'],part(t,.59,1),{size:21}));
    return mark('side-parameter-count-seven-values',h+
      seg([45,121],[458,121],C.line)+draw([65,121],[433,121],t,C.teal)+
      Array.from({length:9},(_,i)=>{
        const x=65+46*i;
        return dot(x,121,4,{fill:i===0||i===8?C.paper:C.teal,stroke:C.teal,width:2})+
          label(x,157,String(i+2),C.ink,18);
      }).join('')+writeMath(250,220,['2 < t < 10'],t,{size:26}));
  }
  solveTriangleSideParameter.stepCount=3;

  const cappedBallScoreLabels=[
    ['점수에서 빠지는 공의 개수 세기','빨간 공의 개수에 따라 상한 구하기','최소 점수를 만드는 경우의 수','최소 점수가 될 확률'],
    ['Count the balls above their color cap','Bound excess balls by the red count','Count all minimum-score draws','Find the minimum-score probability'],
    ['数出超过各颜色上限的球','按红球数量给出上界','数出所有最低分的抽法','求最低分的概率']
  ];
  function countMinimumCappedScoreDraws(step,t,locale){
    const h=label(250,29,cappedBallScoreLabels[locale][step-1],C.muted,17);
    const redDots=Array.from({length:6},(_,i)=>dot(111+i*53,119,16,{fill:i<3?'#f1c9ca':'#fff2f2',stroke:'#a84047',width:2})).join('');
    if(step===1)return mark('capped-balls-show-six-reds',h+redDots+
      draw([96,165],[231,165],t,C.teal)+draw([255,165],[392,165],t,C.gold)+
      label(163,200,'3',C.teal,23)+label(323,200,'3',C.gold,23));
    if(step===2)return mark('capped-balls-bound-nonscoring-count',h+
      rect(58,64,384,118,{fill:C.light,stroke:C.teal})+
      label(250,117,'R: 4, 5  ⇒  ≤2',C.ink,25)+
      label(250,158,'R: 0…3  ⇒  ≤3',C.ink,25)+
      writeMath(250,229,['4 + 4 > 7'],t,{size:24}));
    if(step===3)return mark('capped-balls-count-the-minimum-score-draws',h+
      writeMath(250,78,['7 − 3 = 4'],part(t,0,.47),{size:25})+
      writeMath(250,149,['8 + C(4,3) + C(4,3)'],part(t,.31,.75),{size:23})+
      writeMath(250,228,['= 16'],part(t,.61,1),{size:27}));
    return mark('capped-balls-reduce-minimum-probability',h+
      frac(127,126,'16','C(14,7)',{size:22,color:C.teal})+label(181,130,'=',C.ink,21)+
      frac(246,126,'16','3432',{size:22,color:C.teal})+label(311,130,'=',C.ink,21)+
      frac(372,126,'2','429',{size:24,color:C.teal}));
  }
  countMinimumCappedScoreDraws.stepCount=4;

  const shiftedRecurrenceLabels=[
    ['상수 4를 빼고 등비수열 만들기','감소와 정수 조건으로 차이 구하기','첫 항의 자릿수 합 구하기'],
    ['Subtract four to get a geometric sequence','Apply the decreasing and integer conditions','Find the digit sum of the first term'],
    ['减去 4 得到等比数列','应用递减与整数条件','求首项的数位和']
  ];
  function findLeastIntegerStartingValue(step,t,locale){
    const h=label(250,29,shiftedRecurrenceLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('shift-recurrence-use-half-after-subtracting-four',h+
      label(144,90,'aₖ − 4 =',C.ink,22)+frac(313,85,'aₖ₋₁ − 4','2',{size:22,color:C.teal})+
      label(143,189,'aₖ − 4 =',C.ink,22)+frac(313,184,'a₀ − 4','2ᵏ',{size:22,color:C.teal}));
    if(step===2)return mark('shift-recurrence-first-difference-positive-and-divisible',h+
      writeMath(250,83,['a₀ − 4 > 0'],part(t,0,.46),{size:24})+
      writeMath(250,151,['2¹⁰ ∣ a₀ − 4'],part(t,.30,.74),{size:25})+
      writeMath(250,225,['2¹⁰ = 1024'],part(t,.60,1),{size:24}));
    return mark('shift-recurrence-first-value-and-digit-sum',h+
      writeMath(250,92,['a₀ = 4+1024 = 1028'],part(t,0,.58),{size:24})+
      writeMath(250,191,['1+0+2+8 = 11'],part(t,.43,1),{size:27}));
  }
  findLeastIntegerStartingValue.stepCount=3;

  const boxPrimeLabels=[
    ['일곱 소인수를 세 변에 배정하기','빈 변이 있는 배정을 빼기','같은 상자의 순서 여섯 가지 나누기'],
    ['Assign the seven primes to three sides','Remove assignments with an empty side','Divide by the six orders of each box'],
    ['把七个质因数分配给三条边','排除有空边的分配','除以每个盒子的六种排列']
  ];
  function partitionPrimesIntoBoxSides(step,t,locale){
    const h=label(250,29,boxPrimeLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('box-primes-seven-distinct-factors',h+
      [2,3,5,7,11,13,17].map((p,i)=>rect(33+62*i,63,62,52,{fill:C.light,stroke:C.line})+
        label(64+62*i,97,String(p),C.ink,18)).join('')+
      [0,1,2].map((i)=>rect(84+117*i,169,98,50,{fill:C.paper,stroke:C.teal})+
        label(133+117*i,199,['a','b','c'][i],C.ink,19)).join(''));
    if(step===2)return mark('box-primes-exclude-empty-sides',h+
      writeMath(250,89,['3⁷ − 3 × 2⁷ + 3'],part(t,0,.59),{size:26})+
      writeMath(250,188,['= 1806'],part(t,.43,1),{size:27}));
    return mark('box-primes-divide-by-permutations',h+
      frac(218,122,'1806','6',{size:25,color:C.teal})+writeMath(324,128,['=301'],t,{size:26}));
  }
  partitionPrimesIntoBoxSides.stepCount=3;

  const consecutiveMultiplesLabels=[
    ['연속한 정수의 개수 범위','시작점의 나머지가 정하는 개수','가능한 두 범위가 겹치는 조건','경우별 q의 개수를 합하기'],
    ['Bound the length of the consecutive list','Track the start in each residue class','Require the two possible lengths to overlap','Count the eligible values of q'],
    ['限制连续整数的项数','用起始项的余数判断取整','要求两种可能项数范围相交','求符合条件的 q 的总数']
  ];
  function countPairsOfDivisibilityFrequencies(step,t,locale){
    const h=label(250,29,consecutiveMultiplesLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('consecutive-counts-two-length-bounds',h+
      writeMath(250,89,['2p−1 ≤ n ≤ 2p+1'],part(t,0,.59),{size:23})+
      writeMath(250,187,['3q−2 ≤ n ≤ 3q+2'],part(t,.43,1),{size:23}));
    if(step===2)return mark('consecutive-counts-six-starting-residues',h+
      [[0,1,2,3,4,5],[0,1,0,1,0,1],[0,1,2,0,1,2]].map((r,i)=>r.map((v,j)=>
        rect(56+65*j,62+47*i,65,47,{fill:i?C.light:C.paper,stroke:C.line})+
        label(87+65*j,91+47*i,String(v),C.ink,18)).join('')).join('')+
      writeMath(250,232,['mod 2, mod 3'],t,{size:23}));
    if(step===3)return mark('consecutive-counts-overlap-on-positive-integer',h+
      rect(231,100,59,66,{fill:C.light,stroke:C.line})+
      draw([86,100],[290,100],t)+draw([231,166],[417,166],t,C.gold)+
      label(188,87,'2p−1 … 2p+1',C.teal,19)+label(325,153,'3q−2 … 3q+2',C.ink,19)+
      writeMath(250,226,['|2p − 3q| ≤ 3'],t,{size:24}));
    return mark('consecutive-counts-total-pairs',h+
      writeMath(250,90,['34 × 3 + 67 × 2 − 1'],part(t,0,.60),{size:24})+
      writeMath(250,191,['= 235'],part(t,.43,1),{size:29}));
  }
  countPairsOfDivisibilityFrequencies.stepCount=4;

  const symmetricCubicLabels=[
    ['x=3+t를 넣어 홀수차 계수 찾기','두 함수값의 차에서 짝수차 항 없애기','두 함수값이 같을 조건','가능한 a와 c의 개수'],
    ['Read the odd powers after shifting by 3','Cancel the even powers in the difference','Use the equality to relate a and b','Count choices for a and c'],
    ['平移 3 后找出奇次项的系数','作差时消去偶次项','由两函数值相等联系 a、b','计算 a 与 c 的选法']
  ];
  function countSymmetricInputCubics(step,t,locale){
    const h=label(250,29,symmetricCubicLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('shifted-cubic-read-odd-terms',h+
      writeMath(250,88,['x = 3+t'],part(t,0,.57),{size:25})+
      writeMath(250,189,['t³ + (27+6a+b)t'],part(t,.42,1),{size:23}));
    if(step===2)return mark('shifted-cubic-even-terms-cancel',h+
      writeMath(250,90,['f(3+t)−f(3−t)'],part(t,0,.60),{size:23})+
      writeMath(250,187,['=2t³+2(27+6a+b)t'],part(t,.43,1),{size:23}));
    if(step===3)return mark('shifted-cubic-use-five-for-t-squared',h+
      writeMath(250,90,['t²=5 ⇒ 5+27+6a+b=0'],part(t,0,.60),{size:23})+
      writeMath(250,191,['b=−32−6a'],part(t,.44,1),{size:25}));
    return mark('shifted-cubic-count-allowed-coefficients',h+
      writeMath(250,93,['a ∈ {−7,−6,−5,−4}'],part(t,0,.58),{size:24})+
      writeMath(250,192,['4 × 21 = 84'],part(t,.42,1),{size:29}));
  }
  countSymmetricInputCubics.stepCount=4;

  const nutEqualizationLabels=[
    ['전체 도토리 수와 첫 창고의 상한','필요한 최소 일수 구하기','창고마다 쉬는 날의 수','서로 다른 두 창고씩 짝짓기'],
    ['Use the total and the cap for room one','Find the minimum number of days','Count the days each room is skipped','Pair different rooms to reach the bound'],
    ['使用总数与一号房间的上限','求最少天数','求各房间被跳过的天数','每次配对两个不同的房间']
  ];
  function distributeNutsByPairingSkippedRooms(step,t,locale){
    const h=label(250,29,nutEqualizationLabels[locale][step-1],C.muted,17);
    if(step===1)return mark('nut-rooms-total-and-first-room-cap',h+
      writeMath(250,89,['210+18d=20N'],part(t,0,.58),{size:26})+
      writeMath(250,192,['N≤1+d'],part(t,.43,1),{size:27}));
    if(step===2)return mark('nut-rooms-days-lower-bound',h+
      writeMath(250,77,['210+18d≤20+20d'],part(t,0,.47),{size:23})+
      writeMath(250,149,['d≥95'],part(t,.31,.74),{size:27})+
      writeMath(250,223,['d=95 ⇒ N=96'],part(t,.59,1),{size:24}));
    if(step===3)return mark('nut-rooms-number-of-skips-forms-blocks',h+
      writeMath(250,78,['95−(96−i)=i−1'],part(t,0,.48),{size:24})+
      label(250,148,'2 | 3 3 | 4 4 4 | … | 20 … 20',C.teal,19)+
      writeMath(250,227,['1+2+⋯+19=190'],part(t,.55,1),{size:23}));
    return mark('nut-rooms-pair-half-lists',h+
      rect(64,58,372,42,{fill:C.light,stroke:C.teal})+label(250,85,'1 … 95',C.ink,18)+
      rect(64,123,372,42,{fill:'#edf3f9',stroke:C.blue})+label(250,150,'96 … 190',C.ink,18)+
      [110,250,390].map(x=>draw([x,101],[x,121],t,C.gold)).join('')+
      writeMath(250,227,['19 < 95'],part(t,.42,1),{size:27}));
  }
  distributeNutsByPairingSkippedRooms.stepCount=4;

  window.GFIELDProcessAMC10A2026=Object.freeze({
    1:matchPlayTimeWithRecords, 2:compareTaxToFinalPayment, 3:squareHeight, 4:useMeanAngleToCountPolygonSides,
    5:illustrateStableRunningMean, 6:triangleDisk, 7:countPositiveSystemTriples, 8:constrainSpeedFromRoundedMeasurements,
    9:matchTheTwoSimilarTriangles, 10:compareMeanAndMedianOfSquares, 11:classifyListedLeastCommonMultiple, 12:countFinalMatchingSockRun,
    13:findClubSizesFromHandshakeCounts, 14:solveTriangleSideParameter, 15:fractionTree, 16:countMinimumCappedScoreDraws,
    17:intersectingSquares, 18:findLeastIntegerStartingValue, 19:dome, 20:partitionPrimesIntoBoxSides,
    21:triples, 22:turbine, 23:countPairsOfDivisibilityFrequencies, 24:countSymmetricInputCubics,
    25:distributeNutsByPairingSkippedRooms
  });
})();
