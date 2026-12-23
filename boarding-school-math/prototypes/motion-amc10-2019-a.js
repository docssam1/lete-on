(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const note=(x,y,locale,ko,en,zh)=>label(x,y,words(locale,ko,en,zh),C.muted,16);
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const atProgress=(step,n,t)=>step===n?part(t,0,.83):1;
  const draw=(a,b,t,color,width=3)=>segment(a,[mix(a[0],b[0],t),mix(a[1],b[1],t)],color,width);
  const shape=(type,points,stroke,fill,width)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,color,fill='none',width=2)=>shape('polygon',points,color,fill,width);
  const path=(points,color,width=2)=>shape('polyline',points,color,'none',width);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,a,b)=>Array.from({length:37},(_,i)=>polar(o,r,mix(a,b,i/36)));
  const circle=(p,r,stroke,fill='none',width=2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'"/>';
  const vertex=(p,value,dx,dy,color=C.ink)=>dot(...p,3.1,{fill:color})+label(p[0]+dx,p[1]+dy,value,color,15);

  function lineTriangle(step,t){
    const at=([x,y])=>[41+27*x,252-27*y];
    const [o,p,a,b,h]=[[0,0],[2,2],[6,4],[4,6],[5,5]].map(at);
    let art=segment(o,at([8.5,0]),C.muted,1.2)+segment(o,at([0,8.4]),C.muted,1.2)+
      label(276,256,'x',C.muted,14)+label(40,16,'y',C.muted,14);
    art+=mark('triangle-three-lines',poly([p,a,b],C.blue,'#e8f1f8')+
      segment(at([0,1]),at([8,5]),C.blue,1.5)+segment(at([1,0]),at([5,8]),C.blue,1.5)+
      segment(at([2,8]),at([8,2]),C.gold,2.1)+label(390,82,'x + y = 10',C.gold,20)+
      vertex(p,'(2, 2)',-25,22)+vertex(a,'(6, 4)',31,19)+vertex(b,'(4, 6)',-28,-9));
    if(step>=2)art+=mark('triangle-perpendicular-height',draw(p,h,atProgress(step,2,t),C.teal,2.8)+
      path([[h[0]-8,h[1]+8],[h[0],h[1]+16],[h[0]+8,h[1]+8]],C.teal,1.7)+
      label(390,136,'2√2  ·  3√2',C.teal,21)+vertex(h,'(5, 5)',34,-8,C.teal));
    if(step===3)art+=mark('triangle-line-area',write(390,212,['2√2 × 3√2 ÷ 2 = 6'],t,{size:18}));
    return art;
  }
  lineTriangle.prompt=['세 교점을 표시한 뒤 기울기 −1인 밑변에 수선을 그어 보자.','Plot the three intersections and draw the perpendicular to the base of slope −1.','标出三个交点，再向斜率为 −1 的底边作垂线。'];

  function recurringSquares(step,t,locale){
    const axis=146,w=27,x=68,period=4*w;
    function upper(u,col=C.blue){
      return path([[u,axis],[u,axis-w],[u+w,axis-w],[u+w,axis]],col,2)+segment([u+w,axis-w],[u+w+11,axis-w-11],col,2);
    }
    function lower(u,col=C.blue){
      return path([[u,axis],[u,axis+w],[u+w,axis+w],[u+w,axis]],col,2)+segment([u,axis+w],[u-11,axis+w+11],col,2);
    }
    let art=segment([35,axis],[467,axis],C.muted,1.6)+label(474,axis+4,'ℓ',C.ink,17);
    art+=[0,1,2,3].map(i=>upper(x+i*period)).join('')+[0,1,2].map(i=>lower(x+2*w+i*period)).join('');
    const p=x+w/2,q=p+period,turn=x+1.5*w;
    art+=mark('square-pattern-translation',draw([p,75],[q,75],atProgress(step,1,t),C.teal,2.5)+
      path([[q-7,70],[q,75],[q-7,80]],C.teal,2.1)+label((p+q)/2,61,['한 주기','One period','一个周期'][locale],C.teal,17));
    if(step>=2)art+=mark('square-pattern-half-turn',path(arc([turn,axis],26,90,90+180*atProgress(step,2,t)),C.gold,2.3)+
      dot(turn,axis,4,{fill:C.gold})+label(turn+34,axis+49,'180°',C.gold,18));
    if(step===3){
      const ghost=x+2*w+period;
      art+=mark('square-pattern-reflections-fail',segment([ghost+w,axis+w],[ghost+w+11,axis+w+11],C.gold,2.1,'3 3')+
        label(250,241,['대칭이동하면 붙은 선분의 방향이 달라져요','Reflections put the segment on the wrong side','反射后，附着线段的方向不符'][locale],C.gold,17)+
        label(250,272,['가능한 변환 2종류','2 transformations work','符合的变换有两类'][locale],C.teal,20));
    }
    return art;
  }
  recurringSquares.prompt=['정사각형의 위치뿐 아니라 붙은 선분의 방향도 따라가 보자.','Track both the positions of the squares and the direction of their attached segments.','同时追踪正方形的位置与附着线段的方向。'];

  function tileDiagonal(step,t){
    const ox=32,oy=240,s=20,at=([x,y])=>[ox+x*s,oy-y*s];
    const events=[...Array.from({length:16},(_,i)=>[(i+1)/17,C.blue]),
      ...Array.from({length:9},(_,i)=>[(i+1)/10,C.gold])].sort((a,b)=>a[0]-b[0]);
    const travel=step===1?0:atProgress(step,2,t);
    const markers=[0,...events.map(([x])=>x),1];
    let art=rect(ox,oy-10*s,17*s,10*s,{fill:'#f6f8fa',stroke:C.blue,width:1.9});
    if(step>=2)for(let i=0;i<markers.length-1;i++){
      if(i>0&&markers[i]>travel)break;
      const mid=(markers[i]+markers[i+1])/2;
      const [x,y]=at([Math.floor(17*mid),Math.floor(10*mid)+1]);
      art+=rect(x,y,s,s,{fill:'#d9eee9'});
    }
    for(let x=1;x<17;x++)art+=segment(at([x,0]),at([x,10]),C.line,1);
    for(let y=1;y<10;y++)art+=segment(at([0,y]),at([17,y]),C.line,1);
    art+=mark('tiles-diagonal-coprime',segment(at([0,0]),at([17,10]),C.teal,2.2)+
      label(425,84,'gcd(17, 10)',C.blue,17)+label(425,110,'= 1',C.blue,18));
    if(step>=2)art+=mark('tiles-grid-line-crossings',events.filter(([x])=>x<=travel).map(([x,c])=>dot(...at([17*x,10*x]),2.6,{fill:c})).join('')+
      label(433,158,'16 + 9',C.gold,20));
    if(step===3)art+=mark('tiles-final-count',write(433,220,['1 + 25 = 26'],t,{size:17}));
    return art+label(202,266,'17',C.muted,16)+label(15,145,'10',C.muted,15);
  }
  tileDiagonal.prompt=['대각선이 세로선과 가로선을 지날 때마다 새로운 타일 하나를 표시해 보자.','Mark a new tile whenever the diagonal crosses a horizontal or vertical grid line.','每当对角线穿过一条横格线或竖格线，就标出进入的新格。'];

  function crossingChords(step,t){
    const rad=Math.PI/180,ca=Math.cos(40*rad),sa=Math.sin(40*rad);
    const scale=151,at=([x,y])=>[56+x*scale,211-y*scale];
    const [b,c,a,d,e,f,o]=[[0,0],[1,0],[1-ca,sa],[1-ca*ca,ca*sa],
      [Math.cos(70*rad)**2,Math.cos(70*rad)*Math.sin(70*rad)],
      [1-ca,Math.tan(50*rad)*(1-ca)],[.5,0]].map(at);
    let art=circle(o,scale/2,C.line,'#f5f8fb',1.4)+poly([a,b,c],C.blue,'none',2.3);
    art+=mark('chords-base-angles',label(375,86,'70°  ·  70°  ·  40°',C.blue,19));
    const corner=(p)=>{
      const pointTowards=(q)=>[p[0]+9*(q[0]-p[0])/Math.hypot(q[0]-p[0],q[1]-p[1]),p[1]+9*(q[1]-p[1])/Math.hypot(q[0]-p[0],q[1]-p[1])];
      const u=pointTowards(a),v=pointTowards(f);
      return path([u,[u[0]+v[0]-p[0],u[1]+v[1]-p[1]],v],C.teal,1.5);
    };
    if(step>=2)art+=mark('chords-two-right-angles',draw(b,d,atProgress(step,2,t),C.teal,2)+draw(c,e,atProgress(step,2,t),C.teal,2)+
      corner(d)+corner(e)+label(374,146,'∠ADF = ∠AEF = 90°',C.teal,19));
    if(step===3)art+=mark('chords-vertical-angle',path(arc(f,26,230,340),C.gold,2.2)+
      label(374,202,'360° − 90° − 90° − 70°',C.gold,16)+write(374,242,['110'],t,{size:21})+label(401,242,'°',C.teal,17));
    return art+vertex(a,'A',-13,-9)+vertex(b,'B',-9,16)+vertex(c,'C',12,16)+
      (step>=2?vertex(d,'D',9,-6)+vertex(e,'E',-11,9)+vertex(f,'F',16,6,C.teal):'');
  }
  crossingChords.prompt=['지름 BC를 보는 두 직각을 표시하고 사각형 ADFE의 각을 더해 보자.','Mark the two right angles subtended by BC, then use the angle sum of quadrilateral ADFE.','标出直径 BC 所对的两个直角，再利用四边形 ADFE 的内角和。'];

  function fourLines(step,t){
    const shapes=[
      {label:1,lines:[[0,0,1,1],[0,1,1,0],[.5,0,.5,1],[0,.5,1,.5]],dots:[[.5,.5]]},
      {label:3,lines:[[0,0,1,1],[0,1,1,0],[.5,0,.5,1],[.72,0,.72,1]],dots:[[.5,.5],[.72,.72],[.72,.28]]},
      {label:4,lines:[[0,0,1,1],[0,1,1,0],[.5,0,.5,1],[0,.24,1,.24]],dots:[[.5,.5],[.24,.24],[.5,.24],[.76,.24]]},
      {label:0,lines:[.16,.39,.61,.84].map(x=>[x,0,x,1]),dots:[]},
      {label:5,lines:[[.27,0,.27,1],[.72,0,.72,1],[0,0,1,1],[0,.83,1,.23]],dots:[[.27,.27],[.72,.72],[.27,.668],[.72,.398],[.51875,.51875]]},
      {label:6,lines:[[0,0,1,1],[0,.21,1,.62],[0,.73,1,.21],[0,.98,1,.05]],dots:[[.21/.59,.21/.59],[.73/1.52,.73/1.52],[.98/1.93,.98/1.93],[.52/.93,.21+.41*.52/.93],[.77/1.34,.21+.41*.77/1.34],[.25/.41,.73-.52*.25/.41]]}
    ];
    function mini(d,i){
      const x=49+73*i,y=90,w=49,proj=([a,b])=>[x+w*a,y+w*b];
      return d.lines.map(([a,b,c,e])=>segment(proj([a,b]),proj([c,e]),C.blue,1.5)).join('')+
        d.dots.map(p=>dot(...proj(p),2.1,{fill:C.gold})).join('')+label(x+w/2,163,String(d.label),C.ink,15);
    }
    let art=mark('line-cases-concurrent',shapes.slice(0,3).map(mini).join(''));
    if(step>=2)art+=mark('line-cases-no-triple',shapes.slice(3).map((d,i)=>mini(d,i+3)).join('')+
      label(250,202,'0, 1, 3, 4, 5, 6',C.teal,22));
    if(step===3)art+=mark('line-cases-total',write(250,250,['0 + 1 + 3 + 4 + 5 + 6 = 19'],t,{size:23}));
    return art;
  }
  fourLines.prompt=['한 점에 직선 셋 이상이 모이는 경우를 먼저 보고, 다른 경우에는 평행한 직선 쌍을 제외해 보자.','First consider three or more concurrent lines, then exclude parallel pairs in the remaining cases.','先看三条或四条直线共点的情形，再在其他情形中排除平行线对。'];

  function packedCircles(step,t){
    const u=24,o=[153,150],at=([x,y])=>[o[0]+u*x,o[1]-u*y],v=Math.sqrt(3);
    const spots=[[-2,0],[0,0],[2,0],...[-1,1].flatMap(s=>[-3,-1,1,3].map(x=>[x,s*v])),[0,2*v],[0,-2*v]];
    const [a,b,c,d,p]=[[0,2*v],[-1,v],[1,v],[0,0],[0,v]].map(at);
    let art=circle(o,u*(1+2*v),C.blue,'#dfece9',2)+spots.map(q=>circle(at(q),u,C.blue,'#f9fbfc',1.25)).join('');
    art+=mark('circles-centre-rhombus',poly([a,b,d,c],C.gold,'none',2.5)+label(383,89,'AB = AC = BD = CD = 2',C.gold,16));
    if(step>=2)art+=mark('circles-height-interval',draw(a,d,atProgress(step,2,t),C.teal,2.2)+segment(b,c,C.teal,2)+
      draw(o,at([0,1+2*v]),atProgress(step,2,t),C.teal,2.5)+
      label(383,146,'AP = √3',C.teal,20)+label(383,184,'R = 1 + 2√3',C.teal,20));
    if(step===3)art+=mark('circles-shaded-area',write(383,244,['4π√3'],t,{size:23}));
    return art+[[a,'A',11,-7],[b,'B',-9,14],[c,'C',10,14],[d,'D',12,12],[p,'P',-10,-7]].map(([p,n,x,y])=>vertex(p,n,x,y)).join('');
  }
  packedCircles.prompt=['단위원의 중심을 이어 만든 마름모의 높이와 큰 원의 반지름을 비교해 보자.','Find a row step from the rhombus of unit-circle centres, then use it for the outer radius.','用单位圆圆心组成的菱形求相邻两排的高度差，再求大圆的半径。'];

  function parityCross(step,t,locale){
    const size=50,x=67,y=71;
    let art='';
    for(let row=0;row<3;row++)for(let col=0;col<3;col++){
      const filled=step>=2&&(row===1||col===1);
      art+=rect(x+col*size,y+row*size,size,size,{fill:filled?'#d8eee8':'#f2f6fa',stroke:C.blue});
      if(step>=2)art+=label(x+col*size+size/2,y+row*size+31,
        (filled?['홀','Odd','奇']:['짝','Even','偶'])[locale],filled?C.teal:C.muted,15);
    }
    art+=mark('parity-five-odd-entries',label(375,98,'3, 1, 1',C.blue,22));
    if(step>=2)art+=mark('parity-cross-pattern',path([[x-8,y+size],[x-17,y+size],[x-17,y+2*size],[x-8,y+2*size]],C.teal,2)+
      label(375,153,'3 × 3 = 9',C.teal,20));
    if(step===3)art+=mark('parity-cross-probability',frac(338,227,9,126,{color:C.teal})+label(373,233,'=',C.teal)+
      frac(409,227,1,14,{color:C.teal}));
    return art;
  }
  parityCross.prompt=['홀수가 세 개 들어가는 행과 열을 각각 고르면 남은 자리가 어떻게 정해지는지 보자.','Choose the row and column containing three odd numbers each and inspect the other cells.','选出各有三个奇数的行与列，再看其余格子如何确定。'];

  function mixedChoices(step,t,locale){
    const a=[61,211],b=[222,50],s=b[0]-a[0];
    const at=([x,y])=>[a[0]+s*x,a[1]-s*y];
    let art=rect(a[0],b[1],s,s,{fill:'#f1f5fa',stroke:C.blue,width:1.7});
    art+=mark('mixture-endpoints',[[0,0],[1,1],[0,1],[1,0]].map(([x,y])=>dot(...at([x,y]),5,{fill:x===y?C.muted:C.gold})).join('')+
      label(387,85,['두 수 모두 끝점','Both endpoints','两个都是端点'][locale],C.gold,16)+frac(387,108,1,8,{color:C.gold,size:15}));
    if(step>=2)art+=mark('mixture-one-uniform',[[[0,.5],[0,1]],[[1,0],[1,.5]],[[.5,0],[1,0]],[[0,1],[.5,1]]].map(([a,b])=>
      draw(at(a),at(b),atProgress(step,2,t),C.teal,4)).join('')+
      label(387,148,['한 수는 균등 선택','One uniform value','一个均匀选取'][locale],C.teal,16)+frac(387,172,1,4,{color:C.teal,size:15}));
    if(step>=3)art+=mark('mixture-two-uniform',poly([[0,1],[0,.5],[.5,1]].map(at),C.blue,'#dce8f5',1.5)+
      poly([[1,0],[1,.5],[.5,0]].map(at),C.blue,'#dce8f5',1.5)+
      label(387,209,['두 수 모두 균등 선택','Both uniform','两个都均匀选取'][locale],C.blue,16)+frac(387,232,1,16,{color:C.blue,size:15}));
    if(step===4)art+=mark('mixture-probability-total',frac(116,260,1,8,{size:15})+label(148,266,'+',C.ink,18)+frac(177,260,1,4,{size:15})+
      label(207,266,'+',C.ink,18)+frac(236,260,1,16,{size:15})+label(291,266,'=',C.ink,18)+frac(340,260,7,16,{color:C.teal,size:17}));
    return art+label(56,230,'0',C.muted,14)+label(225,230,'1',C.muted,14)+label(48,53,'1',C.muted,14);
  }
  mixedChoices.prompt=['두 끝점은 꼭짓점, 한 수만 균등 선택인 경우는 변, 두 수 모두 균등 선택인 경우는 내부에서 확인해 보자.','Use vertices for two endpoints, edges for one uniform value, and the interior for two uniform values.','用顶点、边和内部，分别表示两个端点、一个均匀值和两个均匀值。'];

  function nestedSingleDigitPowers(step,t,locale){
    let art=mark('powers-first-outside-equals-one',
      label(117,76,'1⁹ = 1',C.blue,23)+label(241,76,'0¹ = 0',C.gold,23)+label(365,76,'2⁰ = 1',C.teal,23));
    if(step===2)art+=mark('powers-second-and-total',
      label(241,149,'2⁰ = 1  ⇒  1¹ = 1  ⇒  1⁹ = 1',C.blue,21)+write(241,247,['1 + 1 = 2'],t,{size:26}));
    return art;
  }
  nestedSingleDigitPowers.prompt=['가장 안쪽 거듭제곱부터 하나씩 계산해 보자.',
    'Evaluate each expression from the innermost power outward.',
    '从最内层的幂开始逐层计算。'];

  function hundredsDigitOfFactorialDifference(step,t,locale){
    let art=mark('factorial-multiple-of-one-thousand',
      label(241,56,'15! = 1 × 2 × ⋯ × 15',C.ink,23)+
      label(122,113,'5, 10, 15',C.gold,24)+label(359,113,'1000 = 2³ × 5³',C.blue,22));
    if(step===2)art+=mark('factorial-difference-hundreds-digit',
      label(240,179,'1000 | (20! − 15!)',C.teal,25)+
      note(241,216,locale,'백의 자리는 0','The hundreds digit is 0','百位数字是0'));
    return art;
  }
  hundredsDigitOfFactorialDifference.prompt=['두 계승에 모두 1000이 인수로 들어 있는지 확인하자.',
    'Check that both factorials have 1000 as a factor.',
    '检验两个阶乘是否都有因数1000。'];

  function agesOneYearApart(step,t,locale){
    let art=mark('ages-table-before-and-after',
      label(241,30,'Bonita',C.blue,17)+label(359,30,'Ana',C.gold,17)+
      note(98,62,locale,'작년','Last year','去年')+note(98,117,locale,'올해','This year','今年')+
      label(241,62,'b',C.blue,25)+label(359,62,'5b',C.gold,25)+
      label(241,117,'b + 1',C.blue,23)+label(359,117,'5b + 1',C.gold,23));
    if(step>=2)art+=mark('ages-square-and-factor',
      label(132,184,'(b + 1)² = 5b + 1',C.blue,21)+label(357,184,'b(b − 3) = 0',C.gold,21));
    if(step===3)art+=mark('ages-positive-difference',
      label(140,254,'b = 3',C.teal,23)+write(344,256,['15 − 3 = 12'],t,{size:24}));
    return art;
  }
  agesOneYearApart.prompt=['작년 나이와 올해 나이를 표에 적고 두 조건을 식으로 나타내 보자.',
    'Put last year’s and this year’s ages in a table, then write the equations.',
    '先列表写出去年和今年的年龄，再根据条件列式。'];

  function guaranteeFifteenOfAColour(step,t,locale){
    const counts=[14,14,14,13,11,9],colours=['#e6a2a0','#a4c9ac','#eed9a1','#a6c5de','#fcfafa','#8596a3'];
    let art=mark('draw-limit-for-each-colour',counts.map((n,i)=>{
      const x=57+73*i;
      return rect(x-17,177-n*7,34,n*7,{fill:colours[i],stroke:C.line})+label(x,200,String(n),C.blue,20);
    }).join('')+segment([28,177],[450,177],C.line,1.8));
    if(step>=2)art+=mark('draw-seventy-five-without-fifteen',label(241,234,'14 + 14 + 14 + 13 + 11 + 9 = 75',C.ink,19));
    if(step===3)art+=mark('draw-next-guarantees-fifteen',write(241,276,['75 + 1 = 76'],t,{size:23}));
    return art;
  }
  guaranteeFifteenOfAColour.prompt=['어느 색도 15개가 되지 않게 가장 많이 뽑는 경우를 세자.',
    'Count the most draws possible before any colour reaches fifteen.',
    '数出每种颜色都还不到15个时最多能取多少个。'];

  function consecutiveSumLength(step,t,locale){
    let art=mark('integer-sequence-use-endpoints',
      label(240,59,'a, a + 1, …, a + k − 1',C.blue,23)+
      frac(199,119,'k(2a + k − 1)','2',{color:C.blue,size:21})+label(348,124,'= 45',C.teal,23));
    if(step>=2)art+=mark('integer-sequence-length-divides-ninety',label(240,184,'k(2a + k − 1) = 90',C.gold,23));
    if(step===3)art+=mark('integer-sequence-longest-example',
      label(134,257,'k = 90',C.teal,23)+write(344,257,['−44, …, 45'],t,{size:22}));
    return art;
  }
  consecutiveSumLength.prompt=['합을 시작 수와 항의 개수로 나타내고 가능한 가장 큰 개수를 찾아보자.',
    'Express the sum in terms of the first term and length, then find the longest list.',
    '用首项与项数表示总和，再找出最大的项数。'];

  function cyclicQuadrilateralTypes(step,t,locale){
    const o=[117,139],r=83,pts=[20,117,199,285].map(a=>polar(o,r,a));
    let art=mark('cyclic-opposite-angles-supplementary',
      circle(o,r,C.line,'#eef4fa',1.8)+poly(pts,C.blue,'none',2.4)+
      label(354,86,'∠A + ∠C = 180°',C.blue,21)+
      vertex(pts[0],'A',13,-5)+vertex(pts[2],'C',-13,9));
    if(step>=2)art+=mark('cyclic-parallelogram-right-angles',
      note(352,152,locale,'정사각형과 직사각형','Square and rectangle','正方形与长方形')+
      label(352,184,'90° + 90°',C.teal,22));
    if(step===3)art+=mark('cyclic-isosceles-trapezoid',
      note(354,231,locale,'등변사다리꼴도 가능','Isosceles trapezium also fits','等腰梯形也符合')+
      write(353,272,['2 + 1 = 3'],t,{size:20}));
    return art;
  }
  cyclicQuadrilateralTypes.prompt=['원에 내접하려면 마주 보는 각의 합이 어떻게 되어야 할까?',
    'What must the opposite angles add to for the vertices to lie on one circle?',
    '四个顶点同在一个圆上时，对角之和应是多少？'];

  function productDividedBySum(step,t,locale){
    let art=mark('factorial-quotient-simplify',
      frac(117,65,'n!','n(n + 1) ÷ 2',{color:C.blue,size:19})+
      label(237,72,'=',C.muted,22)+frac(359,65,'2(n − 1)!','n + 1',{color:C.teal,size:21}));
    if(step>=2)art+=mark('factorial-quotient-three-integers',
      label(115,147,'999 → 500',C.blue,20)+label(241,147,'998 → 999',C.gold,20)+
      label(372,147,'997 → 499',C.blue,20)+label(240,184,'999 = 27 × 37',C.gold,21));
    if(step===3)art+=mark('factorial-quotient-prime-obstruction',
      note(241,231,locale,'997은 소수','997 is prime','997 是质数')+write(241,274,['n = 996'],t,{size:24}));
    return art;
  }
  productDividedBySum.prompt=['먼저 n을 약분한 뒤 분모의 인수가 계승에 들어 있는지 확인하자.',
    'Cancel n first, then check whether the denominator divides the factorial product.',
    '先约掉 n，再判断分母能否整除阶乘。'];

  function divisorsThatAreSquaresOrCubes(step,t,locale){
    let art=mark('divisors-two-prime-exponents',
      label(240,58,'201⁹ = 3⁹ × 67⁹',C.ink,25));
    if(step>=2)art+=mark('divisors-square-and-cube-counts',
      note(128,117,locale,'완전제곱수','Perfect squares','完全平方数')+note(353,117,locale,'완전세제곱수','Perfect cubes','完全立方数')+
      label(128,163,'5² = 25',C.blue,24)+label(353,163,'4² = 16',C.gold,24));
    if(step===3)art+=mark('divisors-subtract-overlap',
      label(240,213,'{0, 6} ⇒ 2² = 4',C.teal,21)+write(240,270,['25 + 16 − 4 = 37'],t,{size:23}));
    return art;
  }
  divisorsThatAreSquaresOrCubes.prompt=['소인수의 지수에 따라 제곱수, 세제곱수, 두 조건을 모두 만족하는 경우를 세자.',
    'Count square divisors, cube divisors and their overlap by prime exponents.',
    '按质因数的指数分别数出平方数约数、立方数约数及其重叠部分。'];

  function calendarDistribution(step,t,locale){
    let art=mark('calendar-all-first-twenty-eight-modes',
      label(240,51,'1, 2, …, 28',C.blue,23)+note(240,83,locale,'각각 12번씩','Each occurs 12 times','每个数出现12次')+
      label(240,126,'d = (14 + 15) ÷ 2 = 14.5',C.teal,22));
    if(step>=2)art+=mark('calendar-median-count-boundaries',
      label(113,176,'180',C.blue,20)+label(241,176,'183',C.gold,24)+label(365,176,'192',C.blue,20)+
      label(240,210,'M = 16',C.teal,22));
    if(step===3)art+=mark('calendar-compare-three-statistics',
      label(151,263,'μ ≈ 15.72',C.blue,21)+write(354,262,['d < μ < M'],t,{size:24}));
    return art;
  }
  calendarDistribution.prompt=['날짜 숫자가 몇 번 등장하는지 세어 최빈값, 중앙값, 평균을 비교하자.',
    'Count the date frequencies to compare the modes, median and mean.',
    '按日期数字出现的次数，比较众数、中位数和平均数。'];

  function reciprocalArithmeticSequence(step,t,locale){
    let art=mark('recurrence-reciprocal-values',
      label(242,54,'bₙ = 1 ÷ aₙ',C.blue,24)+label(241,103,'bₙ = 2bₙ₋₁ − bₙ₋₂',C.ink,23));
    if(step>=2)art+=mark('recurrence-common-difference',
      frac(123,169,'7','3',{color:C.blue,size:22})+label(222,175,'− 1 =',C.muted,22)+
      frac(338,169,'4','3',{color:C.teal,size:22}));
    if(step===3)art+=mark('recurrence-last-reciprocal-and-sum',
      label(85,263,'a₂₀₁₉ =',C.ink,20)+frac(183,255,'3','8075',{color:C.teal,size:20})+
      write(371,264,['3 + 8075 = 8078'],t,{size:19}));
    return art;
  }
  reciprocalArithmeticSequence.prompt=['각 항의 역수를 취한 뒤 연속한 두 항의 차를 비교해 보자.',
    'Take reciprocals and compare the successive differences.',
    '对各项取倒数，再比较相邻两项之差。'];

  function cubeTowerBijection(step,t,locale){
    const colors=['#ce7270','#ce7270','#6a9cc5','#6a9cc5','#6a9cc5','#75a58e','#75a58e','#75a58e','#75a58e'];
    const tower=(x,n)=>colors.slice(0,n).map((c,i)=>rect(x,245-22*i,30,20,{fill:c,stroke:C.line})).join('');
    let art=mark('tower-add-unused-cube',
      tower(89,8)+rect(49,59,30,20,{fill:colors[8],stroke:C.line})+
      note(151,64,locale,'남은 정육면체 한 개','One cube remains','剩一个正方体'));
    if(step>=2)art+=mark('tower-remove-top-to-invert',
      tower(185,9)+label(152,142,'↔',C.teal,22));
    if(step===3)art+=mark('tower-choose-colour-positions',
      label(348,130,'C(9, 2) = 36',C.gold,19)+label(348,174,'C(7, 3) = 35',C.blue,19)+
      write(349,246,['36 × 35 = 1260'],t,{size:19}));
    return art;
  }
  cubeTowerBijection.prompt=['남은 정육면체를 맨 위에 올리고, 이 과정을 되돌릴 수 있는지 확인하자.',
    'Place the unused cube on top and check that the step can be reversed.',
    '把剩余的正方体放在顶端，再确认这个操作可以逆转。'];

  function repeatingDigitsInBaseK(step,t,locale){
    let art=mark('base-k-shift-two-places',
      label(241,57,'k²x − x = (23)ₖ',C.ink,24)+label(241,105,'(k² − 1)x = 2k + 3',C.blue,23));
    if(step>=2)art+=mark('base-k-factor-quadratic',
      label(241,166,'7(k² − 1) = 51(2k + 3)',C.blue,21)+
      label(241,211,'(k − 16)(7k + 10) = 0',C.gold,22));
    if(step===3)art+=mark('base-k-positive-integer-base',write(240,270,['k = 16'],t,{size:25}));
    return art;
  }
  repeatingDigitsInBaseK.prompt=['k²을 곱해 소수점을 두 자리 옮긴 뒤 반복되는 부분을 없애 보자.',
    'Shift two places by multiplying by k², then subtract to cancel the repeating tail.',
    '乘以 k² 将小数点右移两位，再相减消去循环部分。'];

  function symmetricQuarticFactors(step,t,locale){
    let art=mark('quartic-pair-inner-and-outer-factors',
      label(241,57,'x² + 5x + 4',C.blue,23)+label(241,105,'x² + 5x + 6',C.gold,23));
    if(step>=2)art+=mark('quartic-use-symmetric-substitution',
      label(241,163,'u = x² + 5x + 5',C.teal,22)+label(241,212,'(u − 1)(u + 1) + 2019 = u² + 2018',C.ink,19));
    if(step===3)art+=mark('quartic-attain-minimum',write(240,272,['u = 0 ⇒ 2018'],t,{size:23}));
    return art;
  }
  symmetricQuarticFactors.prompt=['가운데 값에서 1씩 차이 나는 두 식으로 묶어 보자.',
    'Pair the factors so both products are one unit from the same expression.',
    '配对因式，使两个乘积与同一个式子的差分别为1和 −1。'];

  function sphereAndIncircleSection(step,t,locale){
    const o=[135,184],top=[135,134],left=[15,224],right=[255,224];
    let art=mark('sphere-section-triangle-area',
      poly([top,left,right],C.blue,'#e5eff9')+segment(top,[135,224],C.gold,1.7,'4 4')+
      label(134,249,'24',C.blue,22)+label(69,170,'15',C.blue,19)+label(153,163,'9',C.gold,19)+
      label(351,79,'A = 108,  s = 27',C.blue,20));
    if(step>=2)art+=mark('sphere-section-incircle-radius',
      circle(o,40,C.teal,'none',2.2)+dot(...o,4,{fill:C.teal})+
      label(352,126,'r = 108 ÷ 27 = 4',C.teal,20));
    if(step===3)art+=mark('sphere-section-right-triangle',
      poly([[298,220],[367,220],[367,164]],C.gold,'#f5ead8')+
      label(332,241,'4',C.teal,19)+label(319,183,'6',C.blue,19)+
      write(409,268,['2√5'],t,{size:21}));
    return art;
  }
  sphereAndIncircleSection.prompt=['평면에서 내접원의 반지름을 구하고 구의 중심과 연결해 보자.',
    'Find the inradius of the plane section and connect it to the sphere’s centre.',
    '求出平面截面内切圆的半径，再把它与球心连起来。'];

  function countingGameRounds(step,t,locale){
    let art=mark('counting-round-lengths',
      label(119,60,'Tadd',C.muted,21)+label(347,60,'3k − 2',C.blue,22)+
      label(119,104,words(locale,'세 사람 전체','All three','三人合计'),C.muted,18)+label(347,104,'9k − 3',C.gold,22));
    if(step>=2)art+=mark('counting-find-target-round',
      label(241,166,'1926 < 2019 ≤ 2035',C.teal,23)+
      note(241,197,locale,'37번째 차례','Round 37','第37轮'));
    if(step===3)art+=mark('counting-previous-total-plus-offset',write(240,267,['5886 + 93 = 5979'],t,{size:24}));
    return art;
  }
  countingGameRounds.prompt=['세 사람이 한 번씩 말하는 것을 한 묶음으로 보고 목표 숫자가 있는 묶음을 찾자.',
    'Group one turn from each child into a round and locate the round containing the target.',
    '把三人各一次报数合为一轮，找出目标数所在的轮次。'];

  function partialFractionAtEachRoot(step,t,locale){
    let art=mark('partial-fraction-clear-denominators',
      label(240,54,'1 = A(s − q)(s − r) + B(s − p)(s − r)',C.blue,18)+
      label(240,92,'+ C(s − p)(s − q)',C.blue,21));
    if(step>=2)art+=mark('partial-fraction-substitute-root',
      label(241,152,'s = p',C.gold,23)+label(241,198,'1 = A(p − q)(p − r)',C.teal,22));
    if(step===3)art+=mark('partial-fraction-root-sums',
      label(242,238,'(p + q + r)² − 3(pq + qr + rp)',C.ink,19)+
      write(241,276,['22² − 3 × 80 = 244'],t,{size:22}));
    return art;
  }
  partialFractionAtEachRoot.prompt=['먼저 분모를 없앤 뒤 세 근을 하나씩 대입해 보자.',
    'Clear the denominators first, then substitute the three roots.',
    '先消去分母，再依次代入三个根。'];

  function factorialIntegerClassification(step,t,locale){
    let art=mark('factorial-primes-and-four-fail',
      note(123,56,locale,'소수 n','Prime n','质数 n')+label(350,56,'n = 4',C.gold,22)+
      label(123,103,'n − 1 < n',C.blue,23)+label(350,103,'11 < 12',C.gold,23));
    if(step>=2)art+=mark('factorial-unordered-group-count',
      frac(240,145,'(n²)!','(n!)ⁿ × n!',{color:C.blue,size:21}));
    if(step>=3)art+=mark('factorial-composite-divides-smaller-factorial',
      label(240,217,'n | (n − 1)!',C.teal,24));
    if(step===4)art+=mark('factorial-count-valid-integers',write(240,275,['50 − (15 + 1) = 34'],t,{size:23}));
    return art;
  }
  factorialIntegerClassification.prompt=['소수와 합성수를 나누어 필요한 인수가 계승에 들어 있는지 확인해 보자.',
    'Separate primes and composites and check the required factors in each factorial.',
    '分开讨论质数和合数，检查阶乘是否含有所需因数。'];

  window.GFIELDProcessAMC10A2019=Object.freeze({
    1:nestedSingleDigitPowers,2:hundredsDigitOfFactorialDifference,3:agesOneYearApart,
    4:guaranteeFifteenOfAColour,5:consecutiveSumLength,6:cyclicQuadrilateralTypes,7:lineTriangle,
    8:recurringSquares,9:productDividedBySum,10:tileDiagonal,11:divisorsThatAreSquaresOrCubes,
    12:calendarDistribution,13:crossingChords,14:fourLines,15:reciprocalArithmeticSequence,16:packedCircles,
    17:cubeTowerBijection,18:repeatingDigitsInBaseK,19:symmetricQuarticFactors,20:parityCross,
    21:sphereAndIncircleSection,22:mixedChoices,23:countingGameRounds,24:partialFractionAtEachRoot,
    25:factorialIntegerClassification
  });
})();
