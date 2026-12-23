(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const show=(name,body,t)=>mark(name,group(body,'opacity="'+t+'"'));
  const label=(x,y,v,color=C.ink,size=18)=>text(x,y,v,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const draw=(a,b,t,color,width=2)=>segment(a,[mix(a[0],b[0],t),mix(a[1],b[1],t)],color,width);
  const polygon=(p,stroke=C.ink,fill='none',width=2)=>'<polygon points="'+p.map(a=>a.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.25,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,17);
  const polar=(origin,r,degrees)=>[origin[0]+r*Math.cos(degrees*Math.PI/180),origin[1]-r*Math.sin(degrees*Math.PI/180)];

  function trapezoid(step,t,locale){
    const a=[43,195],b=[255,195], c=[184.33,142],d=[113.67,142];
    let scene='';
    if(step===1){
      scene=polygon([a,b,[207,89],[89,135]],C.blue,'#eaf1f7')+
        mark('longest-side',draw(a,b,part(t,0,.8),C.teal,4)+label(149,221,'x',C.teal,20))+
        label(375,117,words(locale,'나머지 세 변의 합','Sum of the other sides','其余三边的长度和'),C.muted,17)+
        label(375,155,'x < 26 − x',C.ink,22)+label(375,194,'x < 13',C.teal,23);
    }else{
      const left=[d[0],195],right=[c[0],195];
      scene=polygon([a,b,c,d],C.blue,'#e2eef8')+label(149,132,'4',C.blue)+label(149,218,'12',C.blue);
      scene+=show('trapezoid-construction',segment(d,left,C.gold,2,'4 3')+segment(c,right,C.gold,2,'4 3')+
        label(74,218,'4',C.gold,15)+label(124,175,'3',C.gold,15)+label(69,166,'5',C.teal)+label(229,166,'5',C.teal),step===2?part(t,0,.85):1);
      if(step===3)scene+=mark('perimeter-check',label(367,137,words(locale,'둘레 확인','Check the perimeter','检查周长'),C.muted)+
        write(370,179,['12 + 4 + 5 + 5 = 26'],t,{size:19}));
    }
    return scene;
  }
  trapezoid.prompt=['사각형을 이룰 수 있는 가장 긴 변을 찾아 보자.','Find the longest possible side of the quadrilateral.','求四边形最长边的最大值。'];

  function cubeContributions(step,t,locale){
    const a=[60,117],v=[130,0],d=[49,-40],h=[0,117];
    const at=(x,y,z)=>[a[0]+v[0]*x+d[0]*y+h[0]*z,a[1]+v[1]*x+d[1]*y+h[1]*z];
    const o=at(0,0,0);
    let scene=polygon([o,at(1,0,0),at(1,1,0),at(0,1,0)],C.blue,'#eef4f9')+
      polygon([o,at(1,0,0),at(1,0,1),at(0,0,1)],C.blue,'#e4eef8')+
      polygon([at(1,0,0),at(1,1,0),at(1,1,1),at(1,0,1)],C.blue,'#f4f8fc');
    if(step>=2){
      scene+=show('two-faces-per-edge',polygon([o,at(1,0,0),at(1,1,0),at(0,1,0)],C.teal,'#d3ece5')+
        polygon([o,at(1,0,0),at(1,0,1),at(0,0,1)],C.gold,'#f5e5d0'),
        step===2?part(t,0,.75):1);
    }
    scene+=mark('three-incident-edges',[[1,0,0],[0,1,0],[0,0,1]].map((p,i)=>draw(o,at(...p),step===1?part(t,i*.22,i*.22+.35):1,C.teal,3.5)).join('')+
      vertex(o,'x',-16,-4,C.teal));
    scene+=label(366,114,words(locale,'꼭짓점에 모서리 3개','3 edges at each vertex','每个顶点连接3条棱'),C.muted,17);
    if(step>=2)scene+=label(366,154,words(locale,'모서리마다 면 2개','2 faces share each edge','每条棱由两个面共用'),C.ink,17)+
      label(368,193,'3 × 2 = 6',C.teal,21);
    if(step===3)scene+=mark('cube-value',write(370,238,['6 × 21 = 126'],t,{size:21}));
    return scene;
  }
  cubeContributions.prompt=['꼭짓점 한 곳의 값이 모서리와 면을 거쳐 몇 번 더해지는지 보자.',
    'Track how often the value at one vertex is added through the edges and faces.',
    '追踪一个顶点的值通过棱和面总共被计入几次。'];

  function inscribedSquare(step,t,locale){
    const x=37,y=42,L=211,u=L*(Math.sqrt(3)-1)/(2*Math.sqrt(3));
    const pts=[[x+u,y],[x+L,y+u],[x+L-u,y+L],[x,y+L-u]];
    let scene=rect(x,y,L,L,{fill:'#f4f8fc',stroke:C.ink,width:2})+
      polygon([[x,y],pts[0],pts[3]],C.blue,'#dae9f7')+polygon(pts,C.ink,'#fdfefe',2);
    scene+=mark('leg-sum',draw([x,y],pts[0],step===1?part(t,0,.52):1,C.teal,4)+
      draw(pts[0],[x+L,y],step===1?part(t,.36,.8):1,C.gold,3)+
      label(x+u/2,y-12,'a',C.teal)+label(x+(u+L)/2,y-12,'b',C.gold)+label(x-13,y+(L-u)/2,'b',C.blue));
    scene+=label(366,101,'a + b = √3',C.teal,22);
    if(step>=2)scene+=mark('triangle-area',label(372,141,words(locale,'삼각형 네 개의 넓이','Area of the four triangles','四个三角形的面积'),C.muted,16)+
      label(371,173,'3 − 2 = 1',C.blue,18)+label(353,205,'ab =',C.ink,18)+frac(401,199,'1','2',{color:C.ink,size:18}));
    if(step===3)scene+=mark('short-leg-ratio',label(372,243,'b − a = 1',C.ink,18)+
      frac(316,274,'a','b',{color:C.teal,size:17})+label(386,279,'= 2 − √3',C.teal,20));
    return scene;
  }
  inscribedSquare.prompt=['정사각형의 한 변을 나누는 두 직각변의 합과 곱을 찾아 보자.',
    'Use the sum and product of the two legs along a side of the square.',
    '求正方形边长所对应的两条直角边的和与积。'];

  function farthestPosition(step,t,locale){
    const o=[139,145],radius=97,a=polar(o,radius,180),c=polar(o,radius,60);
    const b=polar(o,radius,step<3?282:mix(282,360,step===3?part(t,.04,.82):1));
    let scene=dot(...o,radius,{fill:'#f0f6fb',stroke:C.blue,width:2})+dot(...o,3,{fill:C.blue})+
      polygon([a,b,c],C.ink,'none',2)+vertex(a,'A',-13,0)+vertex(c,'C',10,-10)+vertex(b,'B',12,12,C.teal);
    scene+=label((a[0]+c[0])/2-11,(a[1]+c[1])/2-12,'48',C.blue);
    if(step===1)scene+=mark('chord-and-angle',label(b[0]-20,b[1]-37,'60°',C.gold,17)+
      label(367,136,words(locale,'외접원의 지름','Circumcircle diameter','外接圆的直径'),C.muted,18)+
      frac(352,179,'48','sin 60°',{color:C.blue,size:19})+label(449,185,'= 32√3',C.teal,19));
    if(step>=2)scene+=mark('diameter-bound',segment(a,polar(o,radius,0),C.gold,2.3,'5 4')+
      label(371,126,'AB ≤ 32√3',C.teal,23));
    if(step>=3){
      const u=[(a[0]-c[0])/Math.hypot(a[0]-c[0],a[1]-c[1]),(a[1]-c[1])/Math.hypot(a[0]-c[0],a[1]-c[1])];
      const last=polar(o,radius,0),v=[(last[0]-c[0])/radius,(last[1]-c[1])/radius];
      const p=[c[0]+10*u[0],c[1]+10*u[1]],q=[c[0]+10*v[0],c[1]+10*v[1]],corner=[p[0]+q[0]-c[0],p[1]+q[1]-c[1]];
      scene+=show('diameter-attained',segment(p,corner,C.teal)+segment(q,corner,C.teal)+
        label(370,172,'∠ACB = 90°',C.muted)+label(371,207,'AB = 32√3',C.teal,21),step===3?part(t,.67,1):1);
    }
    if(step===4)scene+=mark('maximum-squared',write(371,251,['(32√3)² = 3072'],t,{size:21}));
    return scene;
  }
  farthestPosition.prompt=['외접원의 지름을 이용해 A에서 가장 멀리 갈 수 있는 위치를 찾아 보자.',
    'Use the circumcircle diameter to locate the farthest possible position from A.',
    '用外接圆的直径找出离 A 最远的可能位置。'];

  function nestedCircles(step,t,locale){
    const u=13.75,x=31,y=151;
    let scene='';
    for(let r=8;r>=1;r--){
      const shaded=r%2===0&&(r===2||step>=2);
      scene+=dot(x+u*r,y,u*r,{fill:shaded?r===2?'#c4e5dd':'#dcebe8':C.paper,stroke:C.blue,width:1.5});
    }
    scene+=dot(x,y,3.2,{fill:C.blue});
    if(step===1)scene+=mark('paired-disks',draw([x,y],[x+4*u,y],part(t,.12,.85),C.teal,2)+
      label(364,123,words(locale,'반지름 2와 1의 원','Radii 2 and 1','半径为2和1'),C.muted)+
      label(365,173,'(2² − 1²)π = 3π',C.teal,21));
    if(step>=2)scene+=mark('shaded-series',label(368,101,'3 + 7 + … + (4k − 1)',C.ink,17)+
      label(368,148,'k(2k + 1)',C.teal,23));
    if(step===3)scene+=mark('minimum-circles',label(365,190,'1953 < 2023 ≤ 2080',C.ink,17)+
      write(370,239,['2 × 32 = 64'],t,{size:21}));
    return scene;
  }
  nestedCircles.prompt=['두 원판의 넓이를 빼 색칠한 부분의 넓이를 구해 보자.',
    'Subtract the disk areas to find each shaded region.',
    '用两个圆盘的面积相减，求各阴影区域的面积。'];

  function colourGrid(step,t,locale){
    const colors={R:['#f5dcda','#9f362b'],W:['#fff','#496071'],B:['#dce9f9',C.blue],G:['#d7ece2',C.teal]};
    function board(x,y,size,marks){
      let svg='';
      for(let r=0;r<3;r++)for(let c=0;c<3;c++){
        const name=marks[r*3+c];
        const [fill,ink]=colors[name]||['#f5f8fb',C.muted];
        svg+=rect(x+c*size,y+r*size,size,size,{fill,stroke:'#9bacbb',width:1});
        if(name)svg+=label(x+(c+.5)*size,y+(r+.64)*size,name,ink,size*.36);
      }
      return svg;
    }
    let scene='';
    if(step===1){
      scene+=board(61,62,61,['','','','','W','','','','']);
      scene+=mark('grid-centre',rect(122,123,61,61,{fill:'none',stroke:C.teal,width:4})+
        label(368,135,words(locale,'가운데 색 먼저 선택','Choose the centre colour','先选中心格的颜色'),C.ink,17)+
        label(369,176,words(locale,'가운데는 4가지','4 choices for the centre','中心格有4种选择'),C.teal,19));
    }
    if(step>=2){
      scene+=board(42,66,49,step===4?['G','R','B','B','W','G','G','R','B']:['','R','','B','W','G','','R','']);
      scene+=mark('matching-opposites',label(116,50,words(locale,'위와 아래가 같은 경우','Top and bottom match','上、下同色'),C.muted,15)+
        label(116,242,'3 × 2 × 2 = 12',C.teal,18));
    }
    if(step>=3){
      scene+=show('different-opposites',board(291,66,49,step===4?['B','R','B','G','W','G','R','B','R']:['','R','','G','W','G','','B',''])+
        label(365,50,words(locale,'위와 아래가 다른 경우','Top and bottom differ','上、下不同色'),C.muted,15)+
        label(365,242,'3 × 2 = 6',C.teal,18),step===3?part(t,0,.8):1);
    }else if(step===2)scene+=label(364,123,words(locale,'남은 두 색을 사용','Use the remaining two colours','使用其余两种颜色'),C.muted,17)+
      label(372,162,words(locale,'왼쪽 2가지, 오른쪽 2가지','2 choices at left and at right','左、右各有两种选择'),C.ink,16);
    if(step===4)scene+=mark('grid-colourings',write(241,277,['4 × (12 + 6) = 72'],t,{size:21}));
    return scene;
  }
  colourGrid.prompt=['가운데 색을 고른 뒤 위와 아래가 같은 경우와 다른 경우를 세어 보자.',
    'Choose the centre colour, then separate the two cases for top and bottom.',
    '选定中心颜色后，把上、下同色与不同色分开计数。'];

  function touchingCircles(step,t,locale){
    const a=[123,153],b=[173,153],m=[148,153],r=3/28,p=[148,153-100*(.75+r)];
    let scene=dot(...a,100,{fill:'#eef3fa',stroke:C.blue,width:1.8})+
      dot(...b,100,{fill:'#dbe9f280',stroke:C.blue,width:1.8})+
      segment([m[0],35],[m[0],219],C.muted,1.55,'4 4');
    if(step>=2)scene+=show('largest-inner-circle',dot(...m,75,{fill:'#e6f2eb',stroke:C.teal,width:2}),
      step===2?part(t,0,.85):1);
    if(step>=3)scene+=show('tangency-triangle',dot(...p,r*100,{fill:'#f2dcc7',stroke:C.gold,width:2})+
      segment(p,a,C.gold,2)+segment(p,m,C.teal,2)+vertex(p,'P',11,-10,C.gold)+
      segment([m[0]-8,m[1]],[m[0]-8,m[1]-8],C.teal,1.8)+segment([m[0]-8,m[1]-8],[m[0],m[1]-8],C.teal,1.8),
      step===3?part(t,0,.85):1);
    scene+=segment(a,b,C.blue,2)+vertex(a,'A',-11,21,C.blue)+vertex(b,'B',12,21,C.blue)+vertex(m,'M',0,39,C.teal);
    if(step===1)scene+=mark('centre-bisector',label(371,134,words(locale,'두 중심에서 같은 거리','Equal distance to both centres','到两个圆心的距离相等'),C.muted,17)+
      label(371,169,'PA = PB',C.blue,23));
    if(step>=2)scene+=label(326,101,'AM =',C.blue,16)+frac(380,95,'1','4',{color:C.blue,size:17})+
      label(328,138,'r₃ =',C.teal,17)+frac(380,132,'3','4',{color:C.teal,size:17});
    if(step>=3)scene+=label(364,183,'AP = 1 − r',C.gold,20)+label(316,227,'MP =',C.teal,17)+
      frac(377,221,'3','4',{color:C.teal,size:17})+label(425,227,'+ r',C.teal,18);
    if(step===4)scene+=mark('small-circle-radius',label(320,274,'r =',C.teal,21)+frac(386,267,'3','28',{color:C.teal,size:22}));
    return scene;
  }
  touchingCircles.prompt=['두 큰 원의 중심을 잇고 작은 원의 반지름이 들어 있는 직각삼각형을 찾아 보자.',
    'Join the two large centres and locate the right triangle that contains the small radius.',
    '连结两个大圆的圆心，找出含有小圆半径的直角三角形。'];

  function hexFrame(step,t,locale){
    const h=Math.sqrt(3)/2,d=3/7,u=40,origin=[101,58],centre=[1.5,-3*h];
    const at=([x,y])=>[origin[0]+u*x,origin[1]-u*y];
    const turn=([x,y],i)=>{
      const q=-i*Math.PI/3,dx=x-centre[0],dy=y-centre[1];
      return [centre[0]+dx*Math.cos(q)-dy*Math.sin(q),centre[1]+dx*Math.sin(q)+dy*Math.cos(q)];
    };
    const frame=[[0,0],[3,0],[4.5,-3*h],[3,-6*h],[0,-6*h],[-1.5,-3*h]];
    const upper=[[d,0],[d+1,0],[d+1.5,-h],[d+1,-2*h],[d,-2*h],[d-.5,-h]];
    let scene=polygon(frame.map(at),C.ink,'#fff');
    for(let i=0;i<6;i++){
      const color=i===0?C.blue:i===1?C.gold:C.line;
      const fill=step===5?'#e1ecef':i===0?'#e0ecf7':i===1?'#f6e5d3':'#eef3f5';
      scene+=polygon(upper.map(p=>at(turn(p,i))),color,fill,1.5);
    }
    const top=at([d+1.5,-h]),x=at([d+2,0]),near=at([3+d/2,-d*h]),left=at([3+d/2-1,-d*h]);
    if(step===1)scene+=mark('frame-offset',segment(at([0,0]),at([d,0]),C.teal,3.5)+
      frac(367,127,'3','7',{color:C.teal,size:20})+label(366,165,words(locale,'꼭짓점부터의 거리','Offset from the corner','距外框顶点的距离'),C.muted,16));
    if(step>=2){
      const joined=step===2?part(t,.08,.84):1;
      scene+=mark('shared-edge-extension',draw(top,x,joined,C.teal,3)+
        vertex(x,'X',-1,-12,C.teal)+segment(at([0,0]),x,C.blue,2.5));
      scene+=label(371,93,'X = (d + 2, 0)',C.blue,20);
    }
    if(step>=3){
      scene+=show('second-intersection',segment(at([3,0]),near,C.gold,3)+
        segment(near,left,C.gold,2.7)+segment(left,x,C.teal,2.5),step===3?part(t,0,.76):1);
      scene+=label(372,136,'X = (L − 1 + d, 0)',C.gold,20);
    }
    if(step>=4)scene+=mark('frame-length',label(370,182,'L = 3',C.teal,24));
    if(step===5)scene+=mark('unoccupied-area',label(371,224,words(locale,'테두리 안의 빈 영역','Unoccupied area','未被占据的面积'),C.muted,16)+
      frac(369,257,'9√3','2',{color:C.teal,size:23}));
    return scene;
  }
  hexFrame.prompt=['두 블록이 맞닿은 변을 늘여 테두리의 한 변 길이를 구해 보자.',
    'Extend the common edge of two blocks to find the frame side.',
    '延长两个六边形相贴的边，求外框的一条边长。'];

  function icosahedronLayers(step,t,locale){
    const top=[149,39],bottom=[149,258];
    const upper=[58,104,150,196,242].map(x=>[x,104]),lower=[58,104,150,196,242].map(x=>[x,191]);
    let scene='';
    for(const [i,p] of upper.entries()){
      scene+=segment(top,p,C.blue,1.55);
      if(step>=2)scene+=segment(p,lower[i],C.teal,1.5)+segment(p,lower[(i+1)%5],C.line,1.5)+segment(lower[i],bottom,C.teal,1.4);
    }
    scene+=segment(upper[0],upper[4],C.blue,1.8)+
      '<path d="M 58 104 Q 150 138 242 104" fill="none" stroke="'+C.blue+'" stroke-dasharray="4 4"/>';
    if(step>=2)scene+=mark('distance-two-ring',segment(lower[0],lower[4],C.teal,1.8)+
      '<path d="M 58 191 Q 150 157 242 191" fill="none" stroke="'+C.teal+'" stroke-dasharray="4 4"/>'+
      lower.map(p=>dot(...p,6,{fill:'#f3fbf7',stroke:C.teal,width:2})).join(''));
    scene+=vertex(top,'R',0,-12,C.blue)+
      mark('distance-one-ring',upper.map(p=>dot(...p,6,{fill:'#eef4fb',stroke:C.blue,width:2})).join(''));
    if(step>=2)scene+=mark('distance-three-vertex',dot(...bottom,6,{fill:'#fff3e7',stroke:C.gold,width:2}));
    const titles=[words(locale,'거리 1','Distance 1','距离1'),words(locale,'거리 2','Distance 2','距离2'),words(locale,'거리 3','Distance 3','距离3')];
    scene+=label(331,107,titles[0],C.blue,16)+label(406,107,'5',C.blue,21);
    if(step>=2)scene+=label(331,171,titles[1],C.teal,16)+label(406,171,'5',C.teal,21)+
      label(331,218,titles[2],C.gold,16)+label(406,218,'1',C.gold,21);
    if(step===3)scene+=mark('same-distance-pairs',label(367,260,words(locale,'같은 거리의 쌍','Equal-distance pairs','等距点对'),C.muted,15)+
      label(367,285,'10 + 10 = 20',C.ink,19));
    if(step===4)scene+=mark('greater-distance-probability',frac(326,267,'35','55',{color:C.teal,size:18})+
      label(370,273,'÷ 2 =',C.ink,17)+frac(430,267,'7','22',{color:C.teal,size:21}));
    return scene;
  }
  icosahedronLayers.prompt=['R에서 모서리를 몇 번 지나야 닿는지에 따라 꼭짓점을 나누어 보자.',
    'Group the vertices by how many edges are needed to reach them from R.',
    '按从 R 到各顶点最少需要经过的棱数分组。'];

  function ridersMeet(step,t,locale){
    const a=[46,153],b=[434,153],m=[a[0]+(b[0]-a[0])*27/45,153];
    let scene=segment(a,b,C.line,3)+vertex(a,'A',0,28)+vertex(b,'B',0,28)+
      label(239,51,words(locale,'두 도시 사이의 거리 45마일','45 miles between the cities','两座城市相距45英里'),C.muted,19)+
      mark('riders-closing-speed',draw(a,m,step===1?part(t,.05,.75):1,C.blue,4)+
       draw(b,m,step===1?part(t,.05,.75):1,C.gold,4)+label(139,126,'18 mph →',C.blue)+label(372,126,'← 12 mph',C.gold));
    if(step===1)scene+=label(240,235,'18 + 12 = 30 mph',C.teal,21);
    if(step===2)scene+=mark('riders-meeting-point',vertex(m,'M',0,28,C.teal)+
      label(138,206,'27 mi',C.blue,18)+label(365,206,'18 mi',C.gold,18)+
      label(141,253,'45 ÷ 30 = 1.5 h',C.muted,18)+write(340,255,['18 × 1.5 = 27'],t,{size:20}));
    return scene;
  }
  ridersMeet.prompt=['두 사람이 서로 가까워지는 속력으로 만나는 지점을 찾아보자.',
    'Use the closing speed to find where the cyclists meet.',
    '用两人之间距离缩短的速度求相遇点。'];

  function pizzaBalance(step,t,locale){
    const x=105,y=77,w=276,h=29,u=w/12;
    let scene=mark('pizza-difference',rect(x,y,9*u,h,{rx:4,fill:'#dcecf8',stroke:C.blue})+
      rect(x,y+62,4*u,h,{rx:4,fill:'#dcecf8',stroke:C.blue})+
      Array.from({length:8},(_,i)=>segment([x+(i+1)*u,y],[x+(i+1)*u,y+h],C.blue,1)).join('')+
      Array.from({length:3},(_,i)=>segment([x+(i+1)*u,y+62],[x+(i+1)*u,y+62+h],C.blue,1)).join('')+
      rect(x+4*u,y,5*u,h,{fill:'#f0dcbf',stroke:C.gold})+
      frac(68,y+13,'3','4',{color:C.blue,size:17})+frac(68,y+75,'1','3',{color:C.blue,size:17})+
      frac(363,y+12,'5','12',{color:C.gold,size:18}));
    if(step>=2)scene+=show('extra-orange-cups',[233,278,323].map(v=>
      rect(v,y+62,33,h,{rx:5,fill:'#f0dcbf',stroke:C.gold})+frac(v+16.5,y+76,'1','4',{color:C.ink,size:12})).join('')+
      label(169,201,words(locale,'오렌지 3컵','3 cups of oranges','3杯橙片'),C.muted,16)+frac(291,196,'3','4',{color:C.gold,size:18})+
      label(338,201,'lb',C.gold,17),step===2?part(t,0,.75):1);
    if(step===3)scene+=mark('pizza-whole-weight',frac(142,260,'3','4',{color:C.blue,size:17})+label(193,265,'÷',C.muted)+
      frac(241,260,'5','12',{color:C.gold,size:17})+label(286,265,'=',C.muted)+frac(335,260,'9','5',{color:C.teal,size:20})+label(367,265,'lb',C.teal));
    return scene;
  }
  pizzaBalance.prompt=['피자 조각의 차이와 오렌지의 무게 차이를 맞춰 보자.',
    'Balance the difference in pizza amounts with the extra oranges.',
    '用多出的橙片重量补齐两盘披萨的差额。'];

  function squareMultiples(step,t,locale){
    let scene=mark('square-multiple-root',label(240,68,'5 ∣ n²   ⇔   5 ∣ n',C.blue,26)+
      label(239,106,words(locale,'5는 소수','5 is prime','5 是质数'),C.muted,18));
    if(step===2)scene+=show('square-multiple-count',
      label(240,145,'40² < 2023 < 45²',C.ink,20)+segment([45,202],[435,202],C.line,2)+
      [5,10,15,20,25,30,35,40].map((n,i)=>dot(48+54*i,202,4,{fill:C.teal})+
       label(48+54*i,233,String(n),C.teal,18)).join('')+
      label(240,270,words(locale,'가능한 양의 정수 8개','8 possible positive roots','8个可能的正整数平方根'),C.teal,19),part(t,0,.75));
    return scene;
  }
  squareMultiples.prompt=['제곱수가 5의 배수가 되도록 하는 양의 정수를 세어 보자.',
    'Count positive integer roots whose squares are multiples of five.',
    '数一数平方后是5的倍数的正整数。'];

  function trailingZeroDigits(step,t,locale){
    let scene=mark('trailing-zeros-factor-exponents',
      label(240,63,'8⁵ × 15⁵ × 5¹⁰',C.ink,23)+
      [[104,'2¹⁵',C.blue],[238,'5¹⁵',C.gold],[375,'3⁵',C.teal]].map(([x,value,color])=>
       rect(x-43,104,86,51,{rx:7,fill:'#f1f6fa',stroke:color})+label(x,138,value,color,24)).join(''));
    if(step===2)scene+=mark('trailing-zeros-match-factors',segment([104,164],[104,181],C.blue)+
      segment([104,181],[238,181],C.muted)+segment([238,164],[238,181],C.gold)+
      write(240,225,['10¹⁵ × 243'],t,{size:25})+
      label(240,269,words(locale,'3 + 15 = 18자리','3 + 15 = 18 digits','3 + 15 = 18 位'),C.teal,21));
    return scene;
  }
  trailingZeroDigits.prompt=['2와 5를 한 쌍씩 묶어 끝자리의 0 개수를 세어 보자.',
    'Pair twos and fives to count the zeros at the end of the product.',
    '把2和5配对，数出乘积末尾的零。'];

  function diceReachThree(step,t,locale){
    let scene=mark('dice-limit-first-three',label(240,39,words(locale,'누적합이 처음 3이 되는 때','First roll at which the total is 3','累计点数首次达到3'),C.muted,19)+
      [1,2,3,4].map((n,i)=>rect(85+i*85,66,62,42,{rx:7,fill:n===4?'#f6e8df':'#e8f2f5',stroke:C.line})+
       label(116+i*85,94,n===4?'≥ 4':String(n),n===4?C.gold:C.ink,19)).join(''));
    if(step>=2)scene+=mark('dice-reach-three-prefixes',
      ['(3)','(1, 2)','(2, 1)','(1, 1, 1)'].map((v,i)=>label(62+117*i,165,v,C.blue,19)).join(''));
    if(step===3)scene+=show('dice-prefix-probability',frac(76,239,'1','6',{color:C.teal})+label(114,243,'+',C.ink)+
      frac(156,239,'2','36',{color:C.teal})+label(197,243,'+',C.ink)+frac(244,239,'1','216',{color:C.teal})+
      label(293,243,'=',C.ink)+frac(357,239,'49','216',{color:C.teal,size:22}),part(t,0,.75));
    return scene;
  }
  diceReachThree.prompt=['주사위 눈의 합이 3이 되는 순서를 골라 확률을 구해 보자.',
    'List the roll sequences that reach a total of three.',
    '列出累计点数达到3的掷骰顺序。'];

  function temperatureScales(step,t,locale){
    const a=59,b=421,m=a+(b-a)*3/8;
    let scene=mark('temperature-align-two-scales',segment([a,105],[b,105],C.blue,3)+
      segment([a,194],[b,194],C.teal,3)+
      [a,b].map(x=>segment([x,92],[x,118],C.blue)+segment([x,181],[x,207],C.teal)+segment([x,119],[x,180],C.line,1.4,'4 4')).join('')+
      label(a,77,'110°F',C.blue,17)+label(b,77,'350°F',C.blue,17)+label(a,225,'0',C.teal,19)+label(b,225,'100',C.teal,19));
    if(step===1)scene+=label(240,148,words(locale,'같은 간격을 두 눈금으로 표시','Equal intervals on both scales','两种刻度对应同一个区间'),C.muted,18);
    if(step===2)scene+=mark('temperature-interpolate',segment([m,103],[m,193],C.gold,2,'5 3')+
      dot(m,105,4,{fill:C.gold})+dot(m,194,4,{fill:C.gold})+label(m,77,'200°F',C.gold,18)+label(m,225,'37.5',C.gold,20)+
      frac(245,262,'90','240',{color:C.blue})+label(287,266,'=',C.muted)+frac(324,262,'3','8',{color:C.teal}));
    return scene;
  }
  temperatureScales.prompt=['두 온도 눈금에서 같은 구간을 나란히 놓고 위치를 비교해 보자.',
    'Line up both temperature scales and compare the same position.',
    '把两种温度刻度对齐，比较同一位置。'];

  function calendarParity(step,t,locale){
    let scene=mark('calendar-year-parity',label(240,50,'2  0  2  3',C.ink,25)+
      label(240,83,words(locale,'0과 3의 개수를 홀수로 맞추기','The date adds odd counts of 0 and 3','月日中0和3的次数为奇数'),C.blue,18));
    if(step>=2)scene+=mark('calendar-first-three',
      ['01: 13, 31','02: 23','03: 11, 22','10: 13, 31'].map((v,i)=>
        rect(39+i*104,111,92,44,{rx:5,fill:'#e7f1f7'})+label(85+i*104,139,v,C.blue,15)).join(''));
    if(step>=3)scene+=mark('calendar-invalid-days',label(240,190,'04–09: 34, 43, …, 39, 93',C.gold,18)+
      segment([99,182],[381,182],C.gold,1.4));
    if(step===4)scene+=mark('calendar-count',label(125,229,'11: 03, 30',C.blue,18)+label(335,229,
      words(locale,'12월은 없음','December: none','12月无符合日期'),C.muted,17)+
      write(240,280,['2 + 1 + 2 + 2 + 2 = 9'],t,{size:21}));
    return scene;
  }
  calendarParity.prompt=['연도에 홀수 번 나오는 숫자를 월과 일이 어떻게 보완하는지 확인하자.',
    'Check which month and day digits make the year’s odd counts even.',
    '检查哪些月日数字能把年份中出现奇数次的数字补成偶数次。'];

  function quizMeans(step,t,locale){
    let scene=mark('quiz-one-score',label(240,42,words(locale,'점수의 합 = 개수 × 평균','Total = count × mean','总分＝次数×平均分'),C.muted,20)+
      rect(51,77,378,62,{rx:7,fill:'#eaf2fa'})+label(240,104,'nm + 11 = (n + 1)(m + 1)',C.blue,21)+
      label(240,129,'n = 10 − m',C.blue,17));
    if(step>=2)scene+=mark('quiz-three-scores',rect(51,153,378,62,{rx:7,fill:'#eaf4f2'})+
      label(240,180,'nm + 33 = (n + 3)(m + 2)',C.teal,21)+label(240,205,'2n = 27 − 3m',C.teal,17));
    if(step===3)scene+=mark('quiz-solve-mean',write(240,260,['20 − 2m = 27 − 3m','m = 7'],t,{size:21,gap:24}));
    return scene;
  }
  quizMeans.prompt=['시험 횟수에 평균을 곱해 점수의 합으로 바꿔 보자.',
    'Write each total as the number of quiz scores times their mean.',
    '用测验次数乘以平均分表示总分。'];

  function reversedMultiple(step,t,locale){
    let scene=mark('reverse-locate-hundreds',label(122,88,'a b c',C.blue,29)+label(240,88,'→',C.muted,28)+
      label(362,88,'c b a',C.blue,29)+label(240,136,'a = 5',C.teal,25)+
      label(240,163,words(locale,'뒤집은 수의 일의 자리','Units digit of the reversed number','倒序后个位上的数字'),C.muted,17));
    if(step===2)scene+=mark('reverse-count-sevens',
      label(240,214,'504, 511, 518, …, 588, 595',C.blue,20)+frac(201,259,'595 − 504','7',{color:C.teal,size:19})+
      label(328,265,'+ 1 = 14',C.teal,21));
    return scene;
  }
  reversedMultiple.prompt=['거꾸로 쓴 수가 5의 배수가 되는 조건을 찾은 뒤 원래 수를 세어 보자.',
    'Use divisibility of the reversed number to narrow the search for the original.',
    '先用倒序后的整除条件缩小范围，再数出原来的数。'];

  function pairedDivisors(step,t,locale){
    let scene=mark('divisors-select-first',label(240,58,'11, 22, 33, …, 99',C.blue,25)+
      label(185,101,words(locale,'처음 뽑은 수','First selection','第一次选出的数'),C.muted,18)+
      frac(326,95,'9','100',{color:C.blue,size:19}));
    if(step>=2)scene+=mark('divisors-pair-d-with-11d',
      rect(76,139,112,54,{rx:6,fill:'#edf4fa'})+rect(293,139,112,54,{rx:6,fill:'#e2f1eb'})+
      label(132,173,'d',C.blue,23)+label(348,173,'11d',C.teal,23)+
      label(239,173,'↔',C.muted,23)+label(348,221,words(locale,'11의 배수','Multiple of 11','11的倍数'),C.teal,16));
    if(step===3)scene+=mark('divisors-product-probability',
      frac(135,257,'9','100',{color:C.blue})+label(187,263,'×',C.ink)+frac(225,257,'1','2',{color:C.teal})+
      label(271,263,'=',C.ink)+frac(324,257,'9','200',{color:C.teal,size:20}));
    return scene;
  }
  pairedDivisors.prompt=['11의 배수를 먼저 고른 다음 그 약수를 두 개씩 짝지어 보자.',
    'First choose a multiple of 11, then pair up its divisors.',
    '先选出11的倍数，再把它的因数两两配对。'];

  function tournamentGames(step,t,locale){
    let scene=mark('tournament-two-groups',
      rect(41,45,176,58,{rx:7,fill:'#eaf3fb'})+rect(263,45,176,58,{rx:7,fill:'#f3eadf'})+
      label(129,69,words(locale,'왼손잡이','Left-handed','左撇子'),C.blue,16)+label(129,92,'n',C.blue,21)+
      label(351,69,words(locale,'오른손잡이','Right-handed','右撇子'),C.gold,16)+label(351,92,'2n',C.gold,21)+
      label(240,132,'T = 3n(3n − 1) ÷ 2',C.muted,20));
    if(step>=2)scene+=mark('tournament-minimum-right-wins',label(240,170,'5T ÷ 12 ≥ n(2n − 1)  ⇒  n ≤ 3',C.blue,20));
    if(step>=3)scene+=mark('tournament-compatible-total',
      label(89,219,'n:  1, 2, 3',C.muted,17)+label(267,219,'T:  3, 15,',C.blue,18)+label(345,219,'36',C.teal,22));
    if(step===4)scene+=mark('tournament-example-result',write(240,269,['21 : 15 = 7 : 5'],t,{size:22}));
    return scene;
  }
  tournamentGames.prompt=['두 집단의 경기 수와 반드시 나오는 승수부터 계산하자.',
    'Count the matches and the wins that must occur within each group.',
    '先数比赛场次，再找同组比赛必然产生的胜场。'];

  function rectangleTriples(step,t,locale){
    const a=[36,44],b=[240,44],c=[240,234.4],d=[36,234.4],p=[240,152.8],q=[178.8,234.4];
    let scene=polygon([a,b,c,d],C.ink,'#f4f8fc')+vertex(a,'A',-12,-11)+vertex(b,'B',11,-10)+
      vertex(c,'C',12,15)+vertex(d,'D',-12,14)+vertex(p,'P',12,0)+vertex(q,'Q',0,21)+
      label(137,36,'30',C.muted,17)+label(18,142,'28',C.muted,17)+
      mark('rectangle-legs-first',polygon([a,b,p],C.blue,'#e3eff8')+label(191,112,'h',C.blue,17)+label(221,95,'p',C.blue,17)+
        label(363,53,'(h − p)(h + p) = 900',C.blue,18));
    if(step>=2)scene+=mark('rectangle-first-factor-pair',label(364,91,'225 = 9 × 25',C.blue,18)+label(364,121,'p = 16,  h = 34',C.teal,18));
    if(step>=3)scene+=mark('rectangle-second-factor-pair',polygon([p,c,q],C.teal,'#e0efea')+
      label(218,223,'q',C.teal,17)+label(363,160,'36 = 1 × 36 = 2 × 18',C.muted,15)+
      label(363,184,'= 3 × 12 = 4 × 9 = 6²',C.muted,15));
    if(step>=4)scene+=mark('rectangle-third-pythagorean',polygon([a,q,d],C.gold,'#f4e9d7')+
      label(101,215,'21',C.gold,18)+label(363,219,'28² + 21² = 35²',C.gold,20));
    if(step===5)scene+=mark('rectangle-perimeter',polygon([a,p,q],C.teal,'#e3f0eb',2.7)+
      label(139,85,'34',C.blue,17)+label(130,168,'35',C.gold,17)+label(219,189,'15',C.teal,17)+
      write(363,269,['34 + 15 + 35 = 84'],t,{size:18}));
    return scene;
  }
  rectangleTriples.prompt=['직각삼각형 세 개에 피타고라스 정리를 적용해 정수 변을 찾자.',
    'Use the Pythagorean theorem on the three right triangles to find their integer sides.',
    '对三个直角三角形应用勾股定理，找出整数边长。'];

  function polyhedronVertexDegrees(step,t,locale){
    const face=[[58,140],[132,88],[206,140],[132,192]];
    let scene=mark('polyhedron-count-face-edges',polygon(face,C.blue,'#e6eff8')+
      label(132,147,words(locale,'마름모','Rhombus','菱形'),C.blue,18)+
      label(349,83,'F = 12',C.ink,20)+label(349,121,'E = 12 × 4 ÷ 2 = 24',C.blue,20));
    if(step>=2)scene+=mark('polyhedron-euler',label(349,160,'V − E + F = 2',C.teal,20)+label(349,189,'V = 14',C.teal,20));
    if(step===3){
      const stars=[[88,[[65,229],[104,226],[91,271]],C.blue,'3'],[180,[[156,227],[201,225],[154,271],[205,265]],C.gold,'4']];
      scene+=mark('polyhedron-vertex-endpoints',stars.map(([x,ends,color,degree])=>
        ends.map(end=>segment([x,249],end,color)).join('')+dot(x,249,4,{fill:color})+label(x,286,degree,color,17)).join('')+
        label(350,235,'3k + 4(14 − k) = 48',C.blue,17)+write(350,268,['k = 8'],t,{size:22}));
    }
    return scene;
  }
  polyhedronVertexDegrees.prompt=['한 모서리를 공유하는 면의 수와 모서리의 양 끝점을 각각 세어 보자.',
    'Count faces along edges, then count both ends of each edge.',
    '先按棱数面，再数每条棱的两个端点。'];

  function rotationBisectors(step,t,locale){
    const at=(x,y)=>[47+43*x,256-43*y];
    const a=at(1,2),ap=at(3,1),b=at(3,3),bp=at(4,3),p=at(3.5,4.5);
    let scene=segment(at(0,0),at(5.2,0),C.line)+segment(at(0,0),at(0,5.2),C.line)+
      [1,2,3,4,5].map(n=>segment(at(n,0),at(n,5),C.line,1,'2 4')+segment(at(0,n),at(5,n),C.line,1,'2 4')).join('')+
      mark('rotation-paired-points',segment(a,ap,C.blue,2)+segment(b,bp,C.gold,2)+
        vertex(a,'A',-11,-9,C.blue)+vertex(ap,'A′',12,17,C.blue)+
        vertex(b,'B',0,-10,C.gold)+vertex(bp,'B′',17,14,C.gold));
    if(step>=2)scene+=mark('rotation-bisect-b',segment(at(3.5,0),at(3.5,5),C.gold,2,'4 3')+
      label(367,90,'x = 3.5',C.gold,19));
    if(step>=3)scene+=mark('rotation-bisect-a',segment(at(1.3,.1),at(3.8,5.1),C.blue,2,'4 3')+
      label(369,142,'y − 1.5 = 2(x − 2)',C.blue,19));
    if(step===4)scene+=mark('rotation-center-result',vertex(p,'P',13,-9,C.teal)+
      label(368,197,'P = (3.5, 4.5)',C.teal,21)+label(368,235,'|3.5 − 4.5| = 1',C.teal,21));
    return scene;
  }
  rotationBisectors.prompt=['회전 전후 두 점을 이은 선분의 수직이등분선을 그려 보자.',
    'Draw the perpendicular bisectors of the segments joining the paired points.',
    '画出对应点连线的垂直平分线。'];

  function polynomialFromInputs(step,t,locale){
    let scene=mark('polynomial-input-mapping',
      ['P(1) = 1','P(0) = 0','P(9) = 0','P(4) = 0'].map((v,i)=>
        rect(34+i*105,46,97,44,{rx:6,fill:i===0?'#f6e8da':'#e7f1f9'})+
        label(82+i*105,74,v,i===0?C.gold:C.blue,16)).join(''));
    if(step>=2)scene+=mark('polynomial-cubic-rejected',label(184,133,'x(x − 9)(x − 4)',C.blue,21)+label(354,133,'P(1) = 24 ≠ 1',C.gold,18));
    if(step>=3)scene+=mark('polynomial-fourth-root',label(240,181,'x(x − 9)(x − 4)(x − r)',C.teal,22)+label(167,223,'24(1 − r) = 1',C.blue,18)+
      label(296,223,'r =',C.muted,18)+frac(339,216,'23','24',{color:C.teal,size:19}));
    if(step===4)scene+=mark('polynomial-answer-sum',write(240,267,['23 + 24 = 47'],t,{size:22}));
    return scene;
  }
  polynomialFromInputs.prompt=['대입한 입력값에서 근을 찾고 조건을 만족하는 최소 차수를 확인하자.',
    'Find the roots from the substituted inputs and check the least possible degree.',
    '从代入的自变量找出根，并验证满足条件的最低次数。'];

  function pairedProducts(step,t,locale){
    let scene=mark('products-two-factor-pairs',label(240,58,'a(a + 20) = N = c(c + 23)',C.ink,24)+
      label(240,100,'c < a',C.blue,20));
    if(step>=2)scene+=mark('products-factor-gap',label(120,149,'a = c + k',C.blue,19)+label(323,149,'(3 − 2k)c = k(k + 20)',C.teal,18));
    if(step>=3)scene+=mark('products-positive-gap',label(240,194,'3 − 2k > 0  ⇒  k = 1',C.teal,22)+label(240,224,'c = 21, a = 22',C.blue,18));
    if(step===4)scene+=mark('products-digit-sum',label(177,263,'22 × 42 = 21 × 44 = 924',C.muted,18)+label(372,263,'9 + 2 + 4 = 15',C.teal,19));
    return scene;
  }
  pairedProducts.prompt=['곱이 같은 두 약수 쌍에서 작은 약수끼리의 차를 이용하자.',
    'Use the difference between the smaller factors in the two equal products.',
    '利用两组乘积相同的因数里较小因数之间的差。'];

  window.GFIELDProcessAMC10A2023=Object.freeze({
    1:ridersMeet,2:pizzaBalance,3:squareMultiples,4:trapezoid,5:trailingZeroDigits,
    6:cubeContributions,7:diceReachThree,8:temperatureScales,9:calendarParity,10:quizMeans,
    11:inscribedSquare,12:reversedMultiple,13:farthestPosition,14:pairedDivisors,15:nestedCircles,
    16:tournamentGames,17:rectangleTriples,18:polyhedronVertexDegrees,19:rotationBisectors,
    20:colourGrid,21:polynomialFromInputs,22:touchingCircles,23:pairedProducts,24:hexFrame,25:icosahedronLayers
  });
})();
