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

  window.GFIELDProcessAMC10A2023=Object.freeze({
    4:trapezoid,6:cubeContributions,11:inscribedSquare,13:farthestPosition,15:nestedCircles,
    20:colourGrid,22:touchingCircles,24:hexFrame,25:icosahedronLayers
  });
})();
