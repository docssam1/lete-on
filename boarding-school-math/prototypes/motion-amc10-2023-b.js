(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const show=(name,body,t)=>mark(name,group(body,'opacity="'+t+'"'));
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const interpolate=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color=C.teal,width=3)=>segment(a,interpolate(a,b,t),color,width);
  const polygon=(p,stroke=C.ink,fill='none',width=2)=>'<polygon points="'+p.map(a=>a.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const polar=([x,y],r,degrees)=>[x+r*Math.cos(degrees*Math.PI/180),y-r*Math.sin(degrees*Math.PI/180)];
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.3,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);
  function arc(o,r,from,to,color){
    const a=polar(o,r,from),b=polar(o,r,to);
    return '<path d="M '+a.join(' ')+' A '+r+' '+r+' 0 0 0 '+b.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="2.4"/>';
  }
  function arrow(a,b,color){
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
    const tip=sign=>[b[0]-8*Math.cos(angle+sign*.5),b[1]-8*Math.sin(angle+sign*.5)];
    return segment(a,b,color,2)+segment(b,tip(1),color,2)+segment(b,tip(-1),color,2);
  }

  function squareRotation(step,t,locale){
    const o=[149,151],r=115,degrees=[135,45,-45,-135];
    const original=degrees.map(angle=>polar(o,r,angle));
    const turn=step===1?20*part(t,0,.82):20,rotated=degrees.map(angle=>polar(o,r,angle-turn));
    const [a,b]=original,[e]=rotated;
    let scene=polygon(original,C.blue,'#e7eff8')+polygon(rotated,C.muted,'none',2)+
      vertex(a,'A',-13,-9)+vertex(b,'B',13,-8)+vertex(e,'E',3,-12,C.teal)+vertex(o,'O',10,12);
    scene+=mark('rotation-at-centre',segment(o,a,C.blue,2.2)+segment(o,e,C.teal,2.2)+
      arc(o,45,135-turn,135,C.gold)+label(143,102,'20°',C.gold,16));
    if(step>=2)scene+=show('rotation-base-angles',segment(a,e,C.teal,2.5)+
      arc(a,32,-45,35,C.teal)+label(a[0]+44,a[1]+19,'80°',C.teal,15)+
      label(369,124,'∠EAO = 80°',C.teal,21)+label(370,165,'∠BAO = 45°',C.blue,21),step===2?part(t,0,.78):1);
    if(step===1)scene+=label(370,130,words(locale,'중심에서 같은 거리','Equal radii from O','到中心 O 等距'),C.muted,17)+
      label(371,170,'OA = OE',C.teal,22);
    if(step===3)scene+=mark('square-angle',arc(a,54,0,35,C.gold)+label(a[0]+65,a[1]-14,'35°',C.gold,17)+
      label(369,216,'∠EAB = 35°',C.gold,23));
    return scene;
  }
  squareRotation.prompt=['회전 중심과 두 꼭짓점을 이어 ∠EAB를 구해 보자.',
    'Join the rotation centre to the two vertices, then find ∠EAB.',
    '连结旋转中心与两个对应顶点，求 ∠EAB。'];

  function dominoSearch(step,t,locale){
    const x=59,y=52,u=64;
    let scene='';
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){
      const target=(r+c)%2===1;
      const fill=step>=3?(target?'#d9eeeb':'#f5f7fa'):C.paper;
      scene+=rect(x+c*u,y+r*u,u,u,{fill,stroke:'#8297aa',width:1.5});
      if(step>=3&&target)scene+=dot(x+(c+.5)*u,y+(r+.5)*u,7,{fill:C.teal});
    }
    if(step<=2){
      const pieces=[[0,0,1,2],[1,0,1,2],[2,0,1,2],[0,2,2,1]];
      scene+=mark('disjoint-pieces',pieces.map(([c,r,w,h],i)=>{
        return group(rect(x+c*u+4,y+r*u+4,w*u-8,h*u-8,{rx:4,fill:i===3?'#e0f1ed':'#e3eef8',stroke:i===3?C.teal:C.blue,width:2})+
          label(x+(c+w/2)*u,y+(r+h/2)*u+5,i+1,C.ink,21),'opacity="'+(step===1?part(t,i*.16,i*.16+.32):1)+'"');
      }).join(''));
    }
    if(step===2)scene+=mark('domino-lower-bound',label(366,109,words(locale,'세 번 물어보면','Three guesses','猜三次'),C.muted,16)+
      label(366,135,words(locale,'최대 세 배치 제외','Rule out at most three','最多排除三种摆法'),C.muted,16)+
      label(376,165,'3 < 4',C.teal,24));
    if(step>=3)scene+=mark('four-side-cells',label(372,129,words(locale,'이웃한 두 칸의 색이 달라','Adjacent cells differ in colour','相邻两格颜色不同'),C.muted,16)+
      label(372,178,words(locale,'변의 가운데 칸 네 곳','Four edge centres','四个边中格'),C.teal,19));
    if(step===4)scene+=mark('domino-guarantee',label(371,225,words(locale,'최소 네 번','Four turns','最少四次'),C.teal,24));
    return scene;
  }
  dominoSearch.prompt=['겹치지 않는 배치와 체스판 색칠로 최소 횟수를 확인해 보자.',
    'Use disjoint placements and a checkerboard to check the minimum.',
    '用互不重叠的摆法和棋盘染色确定最少次数。'];

  function polynomialSigns(step,t,locale){
    const x=48,y=155,u=36,pos=i=>x+i*u;
    const positive=new Set([1,2,5,6,9,10]);
    let scene=arrow([pos(0)-19,y],[pos(11)+20,y],C.muted);
    for(let k=1;k<=10;k++){
      const color=k%2?C.gold:C.blue;
      scene+=segment([pos(k),y-9],[pos(k),y+9],color,1.7)+label(pos(k),y+30,k,color,16);
    }
    for(let i=0;i<=10;i++){
      if(step===1&&i!==10)continue;
      const good=positive.has(i);
      scene+=group(rect(pos(i)+3,y-61,u-6,36,{rx:3,fill:good?'#ddf0e8':'#f6e8dc',stroke:C.line,width:1})+
        label(pos(i)+u/2,y-35,good?'+':'−',good?C.teal:C.gold,21),
        'opacity="'+(step===2?part(t,(10-i)*.053,(10-i)*.053+.35):1)+'"');
    }
    if(step>=2)scene+=mark('sign-intervals',label(142,228,words(locale,'홀수 중복도에서 바뀜','Odd multiplicity flips','奇数重根处变号'),C.gold,17)+
      label(365,228,words(locale,'짝수 중복도에서 유지','Even multiplicity preserves','偶数重根处符号不变'),C.blue,17));
    if(step===1)scene+=mark('rightmost-positive',label(244,221,words(locale,'10보다 큰 곳에서 양수','Positive to the right of 10','10 右侧为正'),C.teal,19));
    if(step===3)scene+=mark('six-positive-intervals',label(243,270,words(locale,'양수인 구간 여섯 개','Six positive intervals','六个正值区间'),C.teal,22));
    return scene;
  }
  polynomialSigns.prompt=['큰 근에서 작은 근 쪽으로 이동하며 인수의 부호를 확인해 보자.',
    'Move from the largest root to the smallest and track the sign.',
    '从最大的根向最小的根移动，逐段检查符号。'];

  function absoluteDiamonds(step,t,locale){
    const origin=[151,145],unit=48,at=([x,y])=>[origin[0]+unit*x,origin[1]-unit*y];
    const tile=[[0,1],[1,0],[2,1],[1,2]];
    let scene=segment(at([-2.65,0]),at([2.65,0]),C.muted,1.4)+segment(at([0,-2.55]),at([0,2.55]),C.muted,1.4);
    scene+=label(277,167,'x',C.muted,16)+label(165,29,'y',C.muted,16);
    scene+=mark('first-quadrant-diamond',polygon(tile.map(at),C.blue,'#daebf7')+
      vertex(at([1,1]),'(1, 1)',2,-8,C.blue));
    if(step>=2){
      const copies=[[-1,1],[-1,-1],[1,-1]];
      for(const [i,[a,b]] of copies.entries())scene+=show('diamond-reflection-'+(i+1),
        polygon(tile.map(([x,y])=>at([a*x,b*y])),C.teal,'#dfefe9'),step===2?part(t,i*.19,i*.19+.45):1);
      scene+=mark('diamond-diagonals',segment(at([0,1]),at([2,1]),C.gold,1.65,'4 4')+
        segment(at([1,0]),at([1,2]),C.gold,1.65,'4 4'));
    }
    if(step===1)scene+=label(382,151,'|x − 1| + |y − 1| ≤ 1',C.ink,17);
    if(step>=2)scene+=label(381,131,words(locale,'정사각형 한 개의 넓이','Area of one square','一个正方形的面积'),C.muted,17)+
      label(381,174,'2 × 2 ÷ 2 = 2',C.blue,21);
    if(step===3)scene+=mark('four-diamonds-area',write(382,230,['4 × 2 = 8'],t,{size:23}));
    return scene;
  }
  absoluteDiamonds.prompt=['제1사분면에서 만든 정사각형을 두 좌표축에 대칭이동해 보자.',
    'Reflect the square from the first quadrant across the coordinate axes.',
    '将第一象限的正方形关于两条坐标轴对称。'];

  function boxDiagonal(step,t,locale){
    const o=[58,137],h=[140,0],d=[52,-47],v=[0,100];
    const at=(a,b,c)=>[o[0]+h[0]*a+d[0]*b+v[0]*c,o[1]+h[1]*a+d[1]*b+v[1]*c];
    let scene=polygon([o,at(1,0,0),at(1,1,0),at(0,1,0)],C.blue,'#dcebf6')+
      polygon([o,at(1,0,0),at(1,0,1),at(0,0,1)],C.blue,'#eef4fa')+
      polygon([at(1,0,0),at(1,1,0),at(1,1,1),at(1,0,1)],C.blue,'#e5eff6')+
      label(126,258,'a',C.blue)+label(239,230,'b',C.blue)+label(43,192,'c',C.blue);
    if(step===1)scene+=mark('box-edges-and-faces',label(373,126,'a + b + c =',C.ink,17)+frac(454,120,'13','4',{color:C.blue,size:15})+
      label(370,173,'ab + bc + ca =',C.ink,17)+frac(455,167,'11','4',{color:C.blue,size:15}));
    if(step>=2)scene+=mark('two-box-diagonals',draw(at(0,0,1),at(1,1,1),step===2?part(t,0,.48):1,C.gold,3)+
      draw(at(0,0,1),at(1,1,0),step===2?part(t,.45,.9):1,C.teal,4)+
      segment(at(1,1,1),at(1,1,0),C.teal,2,'4 4')+
      label(375,128,words(locale,'공간대각선 길이의 제곱','Space-diagonal length squared','体对角线长度的平方'),C.muted,16)+label(379,168,'a² + b² + c²',C.teal,23));
    if(step===3)scene+=mark('box-diagonal-length',label(352,224,'d =',C.teal,22)+frac(407,216,'9','4',{color:C.teal,size:24}));
    return scene;
  }
  boxDiagonal.prompt=['바닥면의 대각선을 먼저 긋고 공간대각선으로 이어 보자.',
    'Draw the base diagonal, then extend the construction to the space diagonal.',
    '先画底面的对角线，再把它与体对角线联系起来。'];

  function frogStrip(step,t,locale){
    const origin=[50,239],s=29,at=(x,y)=>[origin[0]+s*x,origin[1]-s*y];
    const width=step===3?.5:.75;
    let scene=rect(origin[0],at(0,6)[1],6*s,6*s,{fill:'#f1f6fa',stroke:C.blue,width:2});
    scene+=label(133,269,'6',C.blue,17)+label(34,158,'6',C.blue,17);
    const start=at(6-width*.55,3),end=at(6+width*.45,3);
    scene+=mark('frog-start-strip',rect(at(6-width,0)[0],at(0,6)[1],s*width,6*s,{fill:'#d9eeea',stroke:C.teal,width:1.8})+
      arrow(start,interpolate(start,end,step===1?part(t,.1,.85):1),C.gold)+dot(...start,4,{fill:C.teal}));
    if(step===1)scene+=label(373,125,words(locale,'동쪽으로 d만큼 뛰기','Hop east by distance d','向东跳距离 d'),C.muted,17)+label(372,173,'x + d > 6',C.teal,24);
    if(step>=2)scene+=mark('strip-area-ratio',label(374,106,words(locale,'띠의 넓이 ÷ 전체 넓이','Strip area ÷ square area','长条面积 ÷ 正方形面积'),C.muted,16)+
      frac(337,145,'6d','36',{color:C.ink,size:21})+label(382,153,'=',C.muted)+frac(425,145,'d','6',{color:C.teal,size:21}));
    if(step===3)scene+=mark('frog-exit-probability',label(371,201,words(locale,'이동거리의 평균','Mean jump distance','跳跃距离的平均值'),C.muted,17)+
      frac(333,244,'1','2',{color:C.ink,size:19})+label(379,250,'÷ 6 =',C.ink,17)+frac(437,244,'1','12',{color:C.teal,size:22}));
    return scene;
  }
  frogStrip.prompt=['동쪽으로 뛸 때 밖으로 나가는 시작점의 범위를 찾아 보자.',
    'Locate the starting points that leave the square on an eastward hop.',
    '找出向东跳时会跳出正方形的起点范围。'];

  function sphereArcs(step,t,locale){
    const o=[154,147],scale=52,angle=.56,tilt=1.06,k=Math.sqrt(2);
    const corners=[[k,k,0],[-k,k,0],[-k,-k,0],[k,-k,0]];
    const transform=([x,y,z])=>{
      const h=Math.cos(angle)*x-Math.sin(angle)*y,axis=Math.sin(angle)*x+Math.cos(angle)*y;
      return {p:[o[0]+scale*h,o[1]-scale*(Math.cos(tilt)*axis+Math.sin(tilt)*z)],
        depth:Math.sin(tilt)*axis-Math.cos(tilt)*z};
    };
    let scene=dot(...o,2*scale,{fill:'#f2f7fb',stroke:C.blue,width:2});
    if(step>=1){
      scene+=show('sphere-equatorial-square',polygon(corners.map(a=>transform(a).p),C.blue,'#e1ecf5',1.6)+
        segment(transform(corners[0]).p,transform(corners[2]).p,C.gold,1.8,'5 4')+
        vertex(o,'O',-10,15,C.blue),step===1?part(t,0,.83):1);
    }
    const arcs=[];
    for(let i=0;i<4;i++){
      const a=corners[i],b=corners[(i+1)%4],m=[(a[0]+b[0])/2,(a[1]+b[1])/2,0];
      let svg='';
      let prev=transform(a);
      for(let j=1;j<=36;j++){
        const q=j*Math.PI/36,now=transform([
          m[0]+(a[0]-m[0])*Math.cos(q),m[1]+(a[1]-m[1])*Math.cos(q),(i%2?1:-1)*k*Math.sin(q)
        ]);
        const visible=prev.depth+now.depth>=0;
        if(visible||j%3!==0)svg+=segment(prev.p,now.p,visible?C.teal:'#95aabf',visible?2.45:1.7);
        prev=now;
      }
      arcs.push(svg);
    }
    scene+=mark('four-semicircle-arcs',arcs.map((a,i)=>group(a,'opacity="'+(step===1?part(t,i*.13,i*.13+.42):1)+'"')).join(''));
    scene+=corners.map((p,i)=>vertex(transform(p).p,'ABCD'[i],[-7,-13,8,12][i],[-10,-8,16,9][i],C.ink)).join('');
    if(step===1)scene+=label(373,130,words(locale,'네 접점을 이은 정사각형','Square of the four endpoints','连接四个弧端点的正方形'),C.muted,16)+
      label(374,169,words(locale,'대각선의 길이는 4','Diagonal length is 4','对角线长为4'),C.gold,19);
    if(step>=2)scene+=mark('semicircle-radius',label(375,104,words(locale,'정사각형의 한 변','Side of the square','正方形的边长'),C.muted,17)+
      label(375,141,'4 ÷ √2 = 2√2',C.blue,21)+label(376,182,'r = √2',C.teal,23));
    if(step===3)scene+=mark('complete-sphere-curve',label(375,223,'4π√2 = π√32',C.teal,22)+
      write(375,264,['n = 32'],t,{size:20}));
    return scene;
  }
  sphereArcs.prompt=['네 반원의 접점을 이은 정사각형에서 반원의 반지름을 구해 보자.',
    'Use the square joining the arc endpoints to find a semicircle radius.',
    '连接四段弧的端点，从所得的正方形求半圆半径。'];

  function oddBins(step,t,locale){
    const blocks=[[true,true,true],[true,false,false]];
    let scene='';
    for(const [i,values] of blocks.entries()){
      const x=i===0?63:286;
      for(const [j,isOdd] of values.entries()){
        scene+=rect(x+j*49,105,42,54,{rx:5,fill:isOdd?'#dceeea':'#f2f4f7',stroke:isOdd?C.teal:C.line,width:1.6})+
          label(x+j*49+21,138,isOdd?words(locale,'홀','O','奇'):words(locale,'짝','E','偶'),isOdd?C.teal:C.muted,18);
      }
      scene+=label(x+70,83,i===0?words(locale,'세 통 모두 홀수','All three odd','三个箱子都是奇数'):
        words(locale,'한 통만 홀수','Just one odd','仅一个箱子为奇数'),C.muted,16);
    }
    if(step===1)scene+=mark('odd-bin-states',label(244,230,words(locale,'공의 총수가 홀수인 두 상태','Two states with an odd total','球的总数是奇数时的两种状态'),C.teal,20));
    if(step>=2){
      scene+=mark('odd-to-odd-transitions',label(132,188,words(locale,'같은 통에 두 개','Both into one bin','两个放入同一箱'),C.ink,16)+
        label(355,188,words(locale,'두 짝수 통에 하나씩','One in each even bin','两个偶数箱各放一个'),C.ink,16)+
        frac(132,216,'1','3',{color:C.blue,size:19})+frac(356,216,'2','9',{color:C.gold,size:19}));
    }
    if(step===3)scene+=mark('odd-bin-recurrence',label(172,273,'pₙ₊₂ =',C.teal,20)+
      frac(234,266,'2','9',{color:C.teal,size:16})+label(307,273,'+ pₙ ÷ 9',C.teal,20));
    if(step===4)scene+=mark('odd-bin-nearest',label(205,275,'p₂₀₂₃ <',C.ink,21)+frac(298,268,'1','4',{color:C.teal,size:23}));
    return scene;
  }
  oddBins.prompt=['공 두 개를 추가해 세 통이 모두 홀수가 되는 경우를 비교해 보자.',
    'Compare what happens to the three bin counts after two new balls.',
    '增加两个球，比较三箱全为奇数的两种情形。'];

  function sweptRectangle(step,t,locale){
    const origin=[173,234],u=32,at=([x,y])=>[origin[0]+u*x,origin[1]-u*y];
    const start=[[0,0],[2,0],[2,1],[0,1]],translate=(p,w)=>[p[0]-3*w,p[1]+4*w];
    const hull=[[0,0],[2,0],[2,1],[-1,5],[-3,5],[-3,4]];
    let scene=segment(at([-3.7,0]),at([2.65,0]),C.line,1.3)+segment(at([0,-.7]),at([0,5.7]),C.line,1.3);
    if(step>=2)scene+=mark('sweep-hexagon',polygon(hull.map(at),C.teal,'#e0eee8',2.25));
    scene+=mark('sweep-starting-rectangle',polygon(start.map(at),C.blue,'#e5eef8',1.8));
    if(step>=2){
      const w=step===2?part(t,.05,.89):1;
      const moved=start.map(p=>at(translate(p,w)));
      scene+=mark('translation-vector',polygon(moved,C.gold,'#f2e5d1',1.8)+
        arrow(at([0,0]),moved[0],C.gold));
    }
    if(step===1)scene+=label(375,120,'w = 0',C.muted,20)+label(373,158,'(2u, v)',C.blue,23)+label(375,197,'2 × 1',C.teal,23);
    if(step===2)scene+=label(374,134,words(locale,'이동 벡터','Translation vector','平移向量'),C.muted,17)+label(375,179,'(−3, 4)',C.gold,23);
    if(step>=3){
      const mids=hull.map((a,i)=>interpolate(at(a),at(hull[(i+1)%6]),.5));
      const offsets=[[0,24],[15,5],[15,1],[0,-12],[-15,3],[-14,8]];
      scene+=mark('six-boundary-lengths',mids.map(([x,y],i)=>label(x+offsets[i][0],y+offsets[i][1],[2,1,5,2,1,5][i],i%3===2?C.gold:C.blue,19)).join('')+
        label(376,138,'√(3² + 4²) = 5',C.gold,19));
    }
    if(step===4)scene+=mark('swept-perimeter',write(374,213,['2(2 + 1 + 5) = 16'],t,{size:19}));
    return scene;
  }
  sweptRectangle.prompt=['직사각형이 벡터 (−3, 4)를 따라 이동할 때 생기는 바깥 경계를 보자.',
    'Follow the outside boundary as the rectangle moves along (−3, 4).',
    '观察长方形沿向量 (−3, 4) 平移后扫过的外边界。'];

  function foldedPentagon(step,t,locale){
    const o=[148,148],r=113,rSmall=r/(2*Math.cos(Math.PI/5));
    const large=Array.from({length:5},(_,i)=>polar(o,r,90-i*72));
    const small=Array.from({length:5},(_,i)=>polar(o,rSmall,126-i*72));
    const top=large[0], crease=interpolate(o,top,.5),baseMid=interpolate(large[0],large[1],.5);
    let scene=polygon(large,C.blue,'#e9f1f8')+vertex(o,'O',-13,16,C.blue);
    const creaseProgress=step===1?part(t,.15,.8):1;
    if(step===1){
      const foldRatio=(crease[1]-top[1])/(large[1][1]-top[1]);
      const creaseLeft=interpolate(top,large[4],foldRatio),creaseRight=interpolate(top,large[1],foldRatio);
      const tip=interpolate(top,o,part(t,.15,.83));
      scene+=mark('single-fold',polygon([creaseLeft,tip,creaseRight],C.gold,'#f5e4d0')+
        dot(...tip,4,{fill:C.gold})+arrow([top[0],top[1]+9],crease,C.gold)+
        draw(creaseLeft,creaseRight,creaseProgress,C.gold,2.6)+label(371,117,words(locale,'꼭짓점을 중심으로 접기','Fold the vertex to the centre','把顶点折到中心'),C.muted,17)+
        label(349,171,words(locale,'중심부터','From O','距中心'),C.ink,17)+frac(429,166,'R','2',{color:C.teal,size:20}));
    }
    if(step>=2){
      scene+=mark('fold-crease-pentagon',polygon(small,C.teal,'#ddf0e7',2.25)+
        segment(o,top,C.gold,1.7,'4 4')+vertex(crease,'M',-12,-7,C.gold)+vertex(o,'O',-12,16,C.blue)+
        segment(o,baseMid,C.blue,2.2)+segment(o,large[1],C.blue,1.6,'5 4')+
        arc(o,32,54,90,C.blue)+label(171,112,'36°',C.blue,14));
      scene+=label(374,95,words(locale,'중심에서 변까지','Centre to side','中心到边的距离'),C.muted,17)+
        label(318,132,words(locale,'접은 뒤','Folded','折后'),C.teal,16)+frac(393,127,'R','2',{color:C.teal,size:17})+
        label(318,163,words(locale,'접기 전','Original','原来'),C.blue,16)+label(402,163,'R cos 36°',C.blue,16);
    }
    if(step===3)scene+=mark('pentagon-diagonals',draw(large[0],large[2],part(t,0,.82),C.blue,2.3)+
      draw(large[1],large[3],part(t,.1,.9),C.gold,2.3)+label(373,211,'d² = s² + sd',C.ink,19));
    if(step===4)scene+=mark('folded-area-ratio',frac(375,218,'1','4 cos² 36°',{color:C.teal,size:19}));
    if(step===5)scene+=mark('folded-pentagon-area',label(374,211,words(locale,'새 정오각형의 넓이','New pentagon area','折后正五边形的面积'),C.muted,17)+
      write(371,255,['√5 − 1'],t,{size:26}));
    return scene;
  }
  foldedPentagon.prompt=['꼭짓점을 중심에 포갤 때 생기는 접는 선을 따라가 보자.',
    'Follow the crease as each vertex is folded to the centre.',
    '观察每个顶点向中心折叠时形成的折痕。'];

  function shareJuice(step,t,locale){
    const full=[6,6,6,2],even=[5,5,5,5];
    let scene='';
    for(const [i,amount] of (step===1?full:even).entries()){
      const x=44+104*i, h=88*amount/6;
      scene+=rect(x,67,65,92,{rx:5,fill:'#f4f9fc',stroke:C.blue})+
        rect(x+2,155-h,61,h,{rx:4,fill:'#e5b36f'})+
        (step===1&&i<3?label(x+32,184,'1',C.blue,22):frac(x+32,178,step===1?'1':'5',step===1?'3':'6',{color:C.blue,size:17}));
    }
    if(step===1)scene+=mark('juice-divide-four',label(129,235,'(3 +',C.ink,21)+frac(174,229,'1','3',{color:C.blue,size:18})+
      label(226,235,') ÷ 4 =',C.ink,21)+frac(301,229,'5','6',{color:C.teal,size:22}));
    if(step===2)scene+=mark('juice-one-sixth',
      [44,148,252].map(x=>rect(x+2,68,61,14,{rx:3,fill:'#f3dcc0',stroke:C.gold})).join('')+
      label(149,244,'1 −',C.ink,24)+frac(193,238,'5','6',{color:C.blue,size:20})+
      label(230,244,'=',C.ink,21)+frac(271,238,'1','6',{color:C.teal,size:23}));
    return scene;
  }
  shareJuice.prompt=['네 잔의 양을 같게 만든 뒤 가득 찬 잔에서 덜어낼 양을 구하자.',
    'Make the four shares equal, then find how much a full glass gives up.',
    '把四杯分得一样多，再求每杯满杯要倒出多少。'];

  function discountThenTax(step,t,locale){
    const stages=[
      [78,'x',words(locale,'원래 가격','Original price','原价'),C.blue],
      [235,'0.8x',words(locale,'할인 후','After discount','折扣后'),C.blue],
      [401,'0.86x',words(locale,'세금 포함','With tax','含税'),C.teal]
    ];
    let scene=mark('price-discount-then-tax',stages.map(([x,value,title,color])=>
      rect(x-68,85,136,66,{rx:7,fill:'#edf4f8'})+label(x,109,title,C.muted,14)+label(x,138,value,color,23)).join('')+
      label(157,68,'× 0.8',C.blue,16)+label(321,68,'× 1.075',C.teal,16));
    if(step===2)scene+=mark('price-maximum-budget',label(165,219,'0.86x ≤ 43',C.blue,25)+
      label(274,219,'→',C.muted,22)+write(362,221,['x ≤ 50'],t,{size:25}));
    return scene;
  }
  discountThenTax.prompt=['할인한 가격에 세금을 더해 예산 안에서 살 수 있는 가격을 구하자.',
    'Apply the tax to the discounted price and compare the result with the budget.',
    '在折后价上加税，再与预算比较。'];

  function circleAreaRatio(step,t,locale){
    let scene='';
    for(const [x,length,adjacent,opposite] of [[99,5,4,3],[322,13,12,5]]){
      const r=7*length,o=[x,139],a=[x-r,139],b=[x+r,139],
        p=[a[0]+14*adjacent**2/length,a[1]-14*adjacent*opposite/length];
      scene+=dot(...o,r,{fill:'#edf5fa',stroke:C.line,width:1.5})+
        polygon([a,b,p],C.blue,'#e4f1f6',1.7)+segment(a,b,C.teal,3)+
        label((a[0]+p[0])/2,(a[1]+p[1])/2-7,String(adjacent),C.blue,15)+
        label((b[0]+p[0])/2+9,(b[1]+p[1])/2-4,String(opposite),C.blue,15)+
        label(x,159,String(length),C.teal,18);
    }
    scene=mark('circle-compare-diameters',scene);
    if(step===2)scene+=mark('circle-square-scale',frac(154,259,'5²','13²',{color:C.blue,size:19})+
      label(213,264,'=',C.muted,22)+frac(285,259,'25','169',{color:C.teal,size:22}));
    return scene;
  }
  circleAreaRatio.prompt=['원의 지름을 찾은 다음 지름의 제곱으로 넓이를 비교하자.',
    'Identify the two diameters, then compare the squares of their lengths.',
    '先找出两个圆的直径，再比较直径的平方。'];

  function paintedStrip(step,t,locale){
    let scene=mark('strip-common-length-unit',
      rect(54,100,372,57,{fill:'#e5f1ef',stroke:C.teal,rx:3})+
      label(240,78,'25 m = 2500 cm',C.blue,20)+label(240,134,'6.5 mm = 0.65 cm',C.teal,20));
    if(step===2)scene+=mark('strip-area',write(240,220,['2500 × 0.65 = 1625 cm²'],t,{size:24}));
    return scene;
  }
  paintedStrip.prompt=['길이와 너비의 단위를 센티미터로 맞추고 넓이를 구하자.',
    'Convert the length and width to centimetres before finding the area.',
    '把长和宽都换算成厘米，再求面积。'];

  function changeSum(step,t,locale){
    let scene=mark('entries-tripled-sum',label(240,62,words(locale,'원래 합 S','Original sum S','原来的总和 S'),C.muted,19)+
      rect(72,101,165,44,{rx:6,fill:'#e4effa'})+label(153,130,'3S = 45',C.blue,23)+
      label(341,130,'S = 15',C.teal,23));
    if(step===2)scene+=mark('entries-added-sum',label(151,193,'15 + 3n = 45',C.blue,22)+
      label(360,193,'n = 10',C.teal,24)+write(240,253,['45 − 15 = 30'],t,{size:20}));
    return scene;
  }
  changeSum.prompt=['각 수를 세 배 했을 때와 각 수에 3을 더했을 때의 합을 비교하자.',
    'Compare tripling every entry with adding 3 to every entry.',
    '比较每项乘3与每项加3时总和的变化。'];

  function recurrenceParity(step,t,locale){
    const odd=words(locale,'홀','Odd','奇'),even=words(locale,'짝','Even','偶');
    let scene='';
    for(const [i,value] of [1,3,4,7,11,18,29].slice(0,step===1?5:7).entries()){
      const x=20+i*65, isOdd=value%2, color=isOdd?C.blue:C.teal;
      scene+=rect(x,95,57,60,{rx:6,fill:isOdd?'#e7eff8':'#e2f0eb'})+
        label(x+28,121,String(value),color,20)+label(x+28,144,isOdd?odd:even,color,15);
    }
    scene=mark('recurrence-add-parities',scene);
    if(step>=2)scene+=mark('recurrence-three-term-cycle',segment([20,176],[207,176],C.blue,2)+segment([215,176],[402,176],C.blue,2)+
      label(240,211,odd+' → '+odd+' → '+even,C.teal,20));
    if(step===3)scene+=mark('recurrence-even-total',write(240,264,['2023 = 3 × 674 + 1'],t,{size:23}));
    return scene;
  }
  recurrenceParity.prompt=['앞의 두 항이 홀수인지 짝수인지 보고 반복되는 순서를 찾아보자.',
    'Track the last two parities to find the repeating pattern.',
    '观察前两项的奇偶性，找出循环规律。'];

  function unitsPowerCycles(step,t,locale){
    const list=(digit,values,i,y)=>label(58,y,digit,C.ink,21)+values.map((value,j)=>
      rect(100+j*86,y-25,61,43,{rx:6,fill:i===j?'#dceee9':'#edf3f8'})+
      label(131+j*86,y,String(value),i===j?C.teal:C.blue,23)).join('');
    let scene=mark('units-cycle-two',list('2ⁿ',[2,4,8,6],2,101)+label(240,135,'2023 = 4 × 505 + 3',C.muted,17));
    if(step>=2)scene+=mark('units-cycle-three',list('3ⁿ',[3,9,7,1],1,181)+label(240,215,'2022 = 4 × 505 + 2',C.muted,17));
    if(step===3)scene+=mark('units-add-cycles',write(240,266,['8 + 9 = 17'],t,{size:23}));
    return scene;
  }
  unitsPowerCycles.prompt=['거듭제곱의 일의 자리에서 반복되는 숫자를 찾아보자.',
    'Find the repeating units digits for the two powers.',
    '找出两种幂的个位数字循环。'];

  function neighbouringSquares(step,t,locale){
    let scene=mark('square-expand-border',
      rect(64,64,133,133,{fill:'#f1e3cf',stroke:C.gold})+
      rect(64,64,107,107,{fill:'#e3eff8',stroke:C.blue})+
      label(115,124,'n²',C.blue,27)+label(184,122,'n',C.gold,18)+
      label(115,188,'n',C.gold,18)+label(184,188,'1',C.gold,17)+
      label(340,117,'(n + 1)² − n²',C.blue,24)+label(340,156,'= 2n + 1',C.teal,23));
    if(step===2)scene+=mark('square-count-allowable-roots',label(240,234,'1 ≤ n ≤ 1011',C.teal,25)+
      label(240,268,words(locale,'이웃한 제곱수 1011쌍','1011 pairs of consecutive squares','1011 对连续平方数'),C.muted,18));
    return scene;
  }
  neighbouringSquares.prompt=['한 변을 한 칸 늘려 붙는 부분의 넓이로 이웃한 제곱수의 차를 보자.',
    'Use the added border to see the difference between consecutive squares.',
    '看正方形加上一圈后的面积，求相邻平方数之差。'];

  function billCollections(step,t,locale){
    let scene=mark('bills-count-parity',label(240,57,'20a + 50b + 100c = 800',C.ink,23)+
      label(240,93,'2a + 5b + 10c = 80',C.blue,22)+
      label(240,124,words(locale,'b는 짝수','b is even','b 是偶数'),C.muted,18));
    if(step>=2)scene+=mark('bills-sum-range',label(125,169,'b = 2k',C.blue,21)+
      label(319,169,'a = 40 − 5(k + c)',C.teal,21)+label(240,204,'2 ≤ k + c ≤ 7',C.teal,20));
    if(step===3)scene+=mark('bills-count-pairs',write(240,267,['1 + 2 + 3 + 4 + 5 + 6 = 21'],t,{size:22}));
    return scene;
  }
  billCollections.prompt=['50달러 지폐가 몇 장인지에 주목해 가능한 장수 조합을 세어 보자.',
    'Use the number of $50 notes to organise the possible combinations.',
    '从50元纸币的张数入手，整理所有可能的组合。'];

  function integerEquationPairs(step,t,locale){
    let scene=mark('integer-pairs-zero-case',label(240,47,'m² + mn + n² = m²n²',C.muted,18)+
      label(240,77,words(locale,'m = 0 또는 n = 0','m = 0 or n = 0','m = 0 或 n = 0')+'  ⇒  (0, 0)',C.blue,21));
    if(step>=2)scene+=mark('integer-pairs-reciprocals',frac(94,135,'1','m²',{color:C.blue,size:20})+
      label(146,139,'+',C.muted)+frac(195,135,'1','mn',{color:C.blue,size:20})+label(245,139,'+',C.muted)+
      frac(291,135,'1','n²',{color:C.blue,size:20})+label(368,139,'= 1',C.ink,20)+
      label(240,187,'|m|, |n| ≥ 2  ⇒  ¼ + ¼ + ¼ < 1',C.gold,20));
    if(step===3)scene+=mark('integer-pairs-two-nonzero',label(240,224,'m² = 1  ⇒  mn = −1',C.blue,20)+
      write(240,270,['(0, 0), (1, −1), (−1, 1)'],t,{size:22}));
    return scene;
  }
  integerEquationPairs.prompt=['0이 들어가는 경우를 먼저 확인하고, 나머지는 역수를 써서 크기를 비교하자.',
    'Check the zero case first, then use reciprocals to bound the remaining choices.',
    '先检查有0的情况，再用倒数限制其余取值。'];

  function factorialPrimeParity(step,t,locale){
    let scene=mark('factorials-count-copies',label(240,61,'1! × 2! × … × 16!',C.ink,23)+
      label(240,104,words(locale,'인수 k는 17 − k번 나와요.','Factor k occurs 17 − k times.','因数 k 出现 17 − k 次。'),C.blue,20));
    if(step>=2)scene+=mark('factorials-keep-even-integers',rect(55,132,370,45,{rx:7,fill:'#e8f3f2'})+
      label(240,161,'2 × 4 × … × 16 = 2⁸ × 8!',C.teal,21));
    if(step===3)scene+=mark('factorials-fix-odd-powers',label(240,208,'2¹⁵ × 3² × 5 × 7',C.blue,21)+
      write(240,264,['2 × 5 × 7 = 70'],t,{size:25}));
    return scene;
  }
  factorialPrimeParity.prompt=['각 인수가 몇 번 곱해졌는지 세고, 짝수 번씩 묶어 보자.',
    'Count how often each factor occurs and remove matching pairs.',
    '先数每个因数出现多少次，再去掉成对的因数。'];

  function descendingDigits(step,t,locale){
    let scene=mark('digits-reversal-pairs',label(240,55,words(locale,'0이 없으면 뒤집어 짝을 지을 수 있어요.','With no zero, reversal pairs the two types.','不含0时，反转可把两类整数一一配对。'),C.muted,19)+
      label(129,111,'9  7  3',C.blue,25)+label(241,111,'↔',C.muted,24)+label(352,111,'3  7  9',C.blue,25));
    if(step>=2)scene+=mark('digits-append-zero',rect(85,146,306,45,{rx:7,fill:'#e4f0e9'})+
      label(189,175,'9  7  3',C.ink,24)+label(270,175,'0',C.teal,25)+
      label(240,218,words(locale,'1부터 9까지에서 하나 이상 선택','Choose at least one digit from 1 to 9','从1到9中至少选一个数字'),C.muted,17));
    if(step===3)scene+=mark('digits-count-nonempty-subsets',write(240,269,['2⁹ − 1 = 511'],t,{size:24}));
    return scene;
  }
  descendingDigits.prompt=['숫자를 뒤집어 짝을 지은 뒤, 끝자리가 0인 수만 따로 세어 보자.',
    'Pair numbers by reversing their digits, then count those ending in zero.',
    '反转数字配对，再数出末位为0的整数。'];

  function coprimeModuli(step,t,locale){
    let scene=mark('coprime-first-modulus',label(240,46,'c = 15a + 14b',C.ink,24)+
      rect(62,71,356,50,{rx:7,fill:'#e4effa'})+label(240,104,'c ≡ a (mod 14)',C.blue,23));
    if(step>=2)scene+=mark('coprime-second-modulus',rect(62,133,356,50,{rx:7,fill:'#e0f0ea'})+
      label(240,166,'c ≡ −b (mod 15)',C.teal,23));
    if(step===3)scene+=mark('coprime-counterexample',label(131,224,'(a, b, c) = (1, 3, 57)',C.gold,18)+
      label(353,224,'gcd(57, 210) = 3',C.gold,18)+label(240,274,'Ⅱ, Ⅲ',C.teal,25));
    return scene;
  }
  coprimeModuli.prompt=['210을 14와 15로 나누어 각각과 서로소가 되는 조건을 확인하자.',
    'Use the factors 14 and 15 to check when the expression is coprime to 210.',
    '把210分成14与15两个因数，分别检查互质的条件。'];

  function floorEquation(step,t,locale){
    let scene=mark('floor-rule-interval',label(240,44,'k = ⌊x⌋,  k ≤ x < k + 1',C.blue,23)+
      label(202,102,'x =',C.muted,20)+frac(271,96,'k² + 2','3',{color:C.teal,size:22}));
    if(step>=2)scene+=mark('floor-lower-factor',label(240,146,'(k − 1)(k − 2) ≥ 0',C.blue,21));
    if(step>=3)scene+=mark('floor-upper-factor',label(240,186,'k(k − 3) ≤ 0  ⇒  k = 0, 1, 2, 3',C.teal,20));
    if(step===4)scene+=mark('floor-four-solutions',frac(126,242,'2','3',{color:C.teal,size:19})+
      label(200,247,'1',C.blue,22)+label(274,247,'2',C.blue,22)+frac(351,242,'11','3',{color:C.teal,size:19}));
    return scene;
  }
  floorEquation.prompt=['바닥 함수의 값을 정수 k로 두고 x가 놓이는 구간을 비교하자.',
    'Set the floor to an integer k and compare the bounds on x.',
    '把向下取整的结果记作整数 k，再比较 x 的上下界。'];

  function arithmeticSequenceSum(step,t,locale){
    let scene=mark('sequence-sum-two-options',label(240,49,words(locale,'S = 221 또는 223','S = 221 or 223','S = 221 或 223'),C.blue,23)+
      label(240,89,'2S = n[2a + (n − 1)d]',C.ink,21));
    if(step>=2)scene+=mark('sequence-sum-term-bound',
      label(133,131,'1 + 3 + … + (2n − 1) = n²',C.blue,16)+label(338,131,'n² ≤ S < 225',C.teal,21)+
      label(240,165,'3 ≤ n ≤ 14',C.teal,22));
    if(step>=3)scene+=mark('sequence-sum-divisors',label(153,207,'221 = 13 × 17',C.blue,19)+
      label(336,207,'n = 13',C.teal,22));
    if(step===4)scene+=mark('sequence-sum-parameters',label(152,252,'a + 6d = 17',C.blue,20)+
      write(341,256,['5 + 2 + 13 = 20'],t,{size:20}));
    return scene;
  }
  arithmeticSequenceSum.prompt=['합이 될 수 있는 값을 두 가지로 나누고 항의 개수를 정해 보자.',
    'Use the two possible sums to find the number of terms.',
    '利用两个可能的和确定项数。'];

  window.GFIELDProcessAMC10B2023=Object.freeze({
    1:shareJuice,2:discountThenTax,3:circleAreaRatio,4:paintedStrip,5:changeSum,6:recurrenceParity,
    7:squareRotation,8:unitsPowerCycles,9:neighbouringSquares,10:dominoSearch,11:billCollections,
    12:polynomialSigns,13:absoluteDiamonds,14:integerEquationPairs,15:factorialPrimeParity,
    16:descendingDigits,17:boxDiagonal,18:coprimeModuli,19:frogStrip,20:sphereArcs,21:oddBins,
    22:floorEquation,23:arithmeticSequenceSum,24:sweptRectangle,25:foldedPentagon
  });
})();
