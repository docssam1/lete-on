(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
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

  window.GFIELDProcessAMC10A2019=Object.freeze({
    7:lineTriangle,8:recurringSquares,10:tileDiagonal,13:crossingChords,14:fourLines,16:packedCircles,20:parityCross,22:mixedChoices
  });
})();
