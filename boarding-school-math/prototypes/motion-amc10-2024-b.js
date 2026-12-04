// Native drawings follow the order of the steps in the AMC 10 B solution pack.
(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group} = window.GFIELDProcessInk;
  const {write} = window.GFIELDHandwriting;
  const words = (locale, ko, en, zh) => [ko,en,zh][locale];
  const mark = (name, body) => group(body,'data-mark="'+name+'"');
  const caption = (x,y,value,color=C.teal,size=17) => text(x,y,value,{color,size});
  const segment = (a,b,color=C.ink,width=1.7,dash) => line(...a,...b,{color,width,dash});
  const pen = (a,b,ratio,color,width=3) => ratio
    ? segment(a,[mix(a[0],b[0],ratio),mix(a[1],b[1],ratio)],color,width)
    : '';
  const polygon = (vertices,stroke=C.ink,fill='none',width=1.7) =>
    '<polygon points="'+vertices.map(point=>point.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round" />';
  function labels(points) {
    return points.map(([pos,name,dx,dy])=>dot(...pos,3.2,{fill:C.ink})+
      caption(pos[0]+dx,pos[1]+dy,name,C.ink)).join('');
  }

  function parallelogram(step,t,locale){
    const a=[92,229], b=[294,229], c=[246,62], d=[44,62], e=[68,145.5], f=[(2*a[0]+c[0])/3,(2*a[1]+c[1])/3];
    let scene=polygon([a,b,c,d],C.ink,'#f9fbfc');
    scene+=mark('similar-triangles',group(
      polygon([a,f,e],C.blue,'#dcecf8')+polygon([c,f,b],C.blue,'#dcecf8')+
      caption(98,179,'1',C.blue)+caption(230,184,'4',C.blue),
      'opacity="'+(step===1?part(t,0,.76):1)+'"'));
    if(step>=2)scene+=mark('equal-height',group(polygon([a,f,b],C.gold,'#f5e5d1')+caption(163,213,'2',C.gold),
      'opacity="'+(step===2?part(t,.03,.74):1)+'"'));
    if(step>=3)scene+=mark('whole-area',caption(390,137,words(locale,'전체 넓이','Whole area','整体面积'),C.muted)+
      write(395,173,['4 × 3 = 12'],step===3?t:1,{size:21}));
    if(step===4)scene+=mark('remainder-area',group(polygon([c,d,e,f],C.teal,'#d9eeea')+caption(151,114,'5'),
      'opacity="'+part(t,0,.6)+'"')+caption(395,230,'5 : 4'));
    scene+=segment(a,c)+segment(e,b);
    scene+=labels([[a,'A',-5,22],[b,'B',11,20],[c,'C',10,-9],[d,'D',-12,-7],[e,'E',-14,8],[f,'F',1,18]]);
    if(step<=2)scene+=caption(389,153,step===1?'AE : BC = 1 : 2':'FE : FB = 1 : 2',C.blue);
    return scene;
  }
  parallelogram.prompt=['평행사변형에서 닮은 삼각형을 찾고, 색칠한 두 영역의 넓이 비를 구해 보자.',
    'Find the similar triangles and compare the two shaded areas in the parallelogram.',
    '找出平行四边形中的相似三角形，再求两块阴影的面积比。'];

  function rightTriangle(step,t,locale){
    const w=[50,61], x=[50,201], y=[330,201], z=[330,61], m=[120,201], a=[330,96];
    let scene=rect(50,61,280,140,{stroke:C.ink,width:1.7});
    if(step<=3){
      scene+=mark('equal-corner-areas',polygon([w,x,m],C.blue,'#dbeaf6')+polygon([w,a,z],C.blue,'#dbeaf6'));
    }else{
      scene+=mark('target-triangle',group(polygon([w,m,a],C.teal,'#d9eeea'),
        'opacity="'+part(t,0,.66)+'"')+
        caption(76,159,'4',C.blue)+caption(255,73,'4',C.blue)+caption(276,174,'9',C.gold));
    }
    scene+=segment(w,m)+segment(m,a)+segment(w,a);
    scene+='<path d="M 114.6 190.3 L 125.4 184.9 L 130.7 195.6" fill="none" stroke="'+C.gold+'" stroke-width="1.6" />';
    scene+=labels([[w,'W',-9,-10],[x,'X',-10,18],[y,'Y',14,18],[z,'Z',13,-9],[m,'M',0,21],[a,'A',15,5]]);
    scene+=caption(190,47,'8',C.muted)+caption(33,134,'4',C.muted);
    scene+=caption(84,224,step>=3?'2':'a',C.blue)+caption(350,78,step>=3?'1':'b',C.blue);
    if(step===1)scene+=write(407,172,['a = 2b'],t,{size:24});
    if(step>=2)scene+=mark('pythagoras',caption(410,123,'WM² + MA²',C.gold)+caption(410,144,'= WA²',C.gold));
    if(step===3)scene+=mark('valid-root',caption(414,185,'b = 1')+caption(414,217,'a = 2'));
    if(step===4)scene+=caption(404,183,words(locale,'삼각형 WMA','Triangle WMA','三角形 WMA'))+
      write(399,222,['32 − 4 − 4 − 9'],part(t,.22,1),{size:16})+write(404,249,['15'],part(t,.68,1),{size:24});
    return scene;
  }
  rightTriangle.prompt=['직각과 같은 넓이 조건을 이용해 직사각형 안의 삼각형 넓이를 찾아 보자.',
    'Use the right angle and the equal areas to find the area of the triangle inside the rectangle.',
    '利用直角和面积相等的条件，求长方形内的三角形面积。'];

  function dartboard(step,t,locale) {
    const cx=177,cy=152,scale=12, position=(x,y)=>[cx+x*scale,cy-y*scale];
    const vertices=[[0,8],[8,0],[0,-8],[-8,0]].map(point=>position(...point));
    let scene=mark('square-board',polygon(vertices,C.ink,'#edf2f6',2));
    if(step>=2){
      const opacity=step===2?part(t,0,.79):1;
      scene+=mark('annulus',group(
        dot(cx,cy,Math.sqrt(32)*scale,{fill:'#a8d4cf',stroke:C.teal,width:1.8})+
        dot(cx,cy,Math.sqrt(18)*scale,{fill:'#edf2f6',stroke:C.teal,width:1.5}),
      'opacity="'+opacity+'"'));
    }
    scene+=segment(position(-8.8,0),position(8.9,0),C.muted,1.1,'4 4')+
      segment(position(0,-8.8),position(0,8.9),C.muted,1.1,'4 4')+dot(cx,cy,2.4,{fill:C.ink});
    scene+=caption(292,154,'x',C.muted,14)+caption(179,40,'y',C.muted,14);
    scene+=caption(57,158,'−8',C.muted,14)+caption(275,176,'8',C.muted,14);
    if(step===1)scene+=caption(386,117,words(locale,'표적판의 넓이','Board area','靶盘面积'),C.muted)+
      write(388,151,['16 × 16 ÷ 2'],part(t,.05,.65),{size:19})+write(388,190,['128'],part(t,.65,1),{size:24});
    if(step>=2){
      scene+=mark('tangent-points',[[4,4],[-4,4],[4,-4],[-4,-4]].map(point=>dot(...position(...point),4,{fill:C.gold})).join(''));
      scene+=caption(390,94,'18 ≤ x² + y² ≤ 32',C.muted);
      scene+=caption(389,135,'32π − 18π = 14π');
    }
    if(step===3)scene+=mark('area-ratio',caption(389,176,words(locale,'넓이의 비','Area ratio','面积比'))+
      frac(339,205,'14π','128',{color:C.teal})+caption(392,210,'=')+
      frac(444,205,'7π','64',{color:C.teal})+write(390,255,['7 + 64 = 71'],t,{size:22}));
    return scene;
  }
  dartboard.prompt=['표적판과 원환의 넓이를 각각 구해 확률을 비교해 보자.',
    'Find the areas of the board and the ring to calculate the probability.',
    '求靶盘与圆环面积，算出击中目标的概率。'];

  function lattice(step,t,locale){
    const cells=[[true,false,false,true],[true,false,false,true],[true,true,false,false]];
    const rowNames=[words(locale,'기울기 0','Slope zero','斜率为0'),words(locale,'0이 아닌 유리수','Nonzero rational','非零有理数'),words(locale,'무리수','Irrational','无理数')];
    const header=[words(locale,'0개','0','0个'),words(locale,'1개','1','1个'),words(locale,'2개','2','2个'),words(locale,'2개 초과','More than 2','多于2个')];
    const left=169, colWidth=76, rowHeight=43, top=76;
    let scene='';
    for(const [c,name] of header.entries())scene+=caption(left+(c+.5)*colWidth,58,name,C.muted,15);
    for(const [r,row] of cells.entries()){
      scene+=caption(87,top+r*rowHeight+27,rowNames[r],C.ink,15);
      for(const [c,possible] of row.entries()){
        const shown=step>r,x=left+colWidth*c,y=top+rowHeight*r;
        scene+=rect(x,y,colWidth,rowHeight,{fill:shown&&possible?'#d9eeea':C.paper,stroke:C.line,width:1});
        const value=shown?words(locale,possible?'가능':'불가능',possible?'Yes':'No',possible?'可能':'不可能'):'';
        scene+=group(caption(x+colWidth/2,y+28,value,possible?C.teal:C.muted,17),
          'data-cell="'+(r+1)+'-'+(c+1)+'" opacity="'+(step===r+1?part(t,c*.1,c*.1+.4):1)+'"');
      }
    }
    if(step===4)scene+=mark('possible-total',caption(250,250,words(locale,'가능한 칸','Possible entries','可能的格子'))+
      write(249,276,['2 + 2 + 2 = 6'],t,{size:21}));
    return scene;
  }
  lattice.prompt=['직선의 기울기에 따라 격자점이 몇 개일 수 있는지 표를 채워 보자.',
    'Fill the table with the possible lattice-point counts for each type of slope.',
    '根据直线斜率的类型，填出格点数的可能情况。'];

  function circles(step,t,locale){
    const f=225,s=70,left=107,at=(a,b)=>[left+s*a,f-s*b];
    const r1=1,r2=1/4,c1=at(0,r1),c2=at(1,r2);
    const angleTriangle=[c1,at(0,r2),c2];
    let scene=segment([15,f],[348,f],C.ink,1.7)+dot(...c1,r1*s,{fill:'#eef4f8',stroke:C.blue,width:2})+
      dot(...c2,r2*s,{fill:'#f6e8d4',stroke:C.gold,width:2});
    scene+=mark('pipe-centres',dot(...c1,4,{fill:C.blue})+dot(...c2,4,{fill:C.gold}));
    if(step===1)scene+=mark('centre-triangle',polygon(angleTriangle,C.muted,'none',1.6)+
      frac(85,174,'3','4',{color:C.muted,size:13})+frac(153,173,'5','4',{color:C.muted,size:13}));
    scene+=caption(91,278,'R = 1',C.blue,16)+caption(201,275,'R =',C.gold,16)+frac(233,271,'1','4',{color:C.gold,size:14});
    const gap=at(2/3,1/9), outside=at(2,1);
    if(step>=2)scene+=mark('distance-of-one',segment(at(0,-.28),at(1,-.28),C.muted,1.5)+
      caption(142,259,'1',C.muted));
    if(step>=3){
      const a=step===3?part(t,.03,.45):1,b=step===3?part(t,.45,.84):1;
      scene+=mark('two-radii',group(dot(...gap,s/9,{fill:'#74bfb5',stroke:C.teal,width:2.4})+
        dot(...gap,2.5,{fill:C.teal}),'opacity="'+a+'"')+
        group(dot(...outside,s,{fill:'#d9eeea66',stroke:C.teal,width:2})+
          dot(...outside,3,{fill:C.teal}),'opacity="'+b+'"'));
      scene+=caption(378,106,words(locale,'사이의 원','Between','中间的圆'),C.muted)+frac(378,134,'1','9',{color:C.teal,size:16});
      scene+=caption(378,183,words(locale,'바깥쪽 원','Outside','外侧的圆'),C.muted)+caption(378,212,'1');
    }else{
      scene+=caption(390,129,words(locale,'중심 사이 가로 거리','Horizontal gap','圆心水平距离'),C.muted,15)+
        caption(390,167,step===1?'2√(Rr)':'1',C.teal,20);
    }
    if(step===4)scene+=mark('radii-sum',write(397,263,['1 + ',['1','9'],' = ',['10','9']],t,{size:20}));
    return scene;
  }
  circles.prompt=['공통 접선 위에서 반지름이 1과 1/4인 두 원에 모두 접하는 원의 반지름을 구해 보자.',
    'Find both possible radii of a circle tangent to the common line and to the circles of radii 1 and 1/4.',
    '求同时与公共切线及半径为1和1/4的两个圆相切的圆的两种可能半径。'];

  function brickBlock(step,t,locale){
    const left=[112,162],right=[368,162], width=[60,-28],depth=[-71,-34],height=[0,84];
    const point=(origin,u,v,z)=>[origin[0]+u*width[0]+v*depth[0]+z*height[0],
      origin[1]+u*width[1]+v*depth[1]+z*height[1]];
    function block(origin,counts){
      const at=(u,v,z)=>point(origin,u,v,z);
      let figure=polygon([at(0,0,0),at(1,0,0),at(1,1,0),at(0,1,0)],C.blue,'#e5eef6')+
        polygon([at(0,0,0),at(0,1,0),at(0,1,1),at(0,0,1)],C.blue,'#dce8f4')+
        polygon([at(0,0,0),at(1,0,0),at(1,0,1),at(0,0,1)],C.blue,'#f0f5fa');
      for(let u=1;u<counts[0];u++){
        figure+=segment(at(u/counts[0],1,0),at(u/counts[0],0,0),C.blue,1.1)+
          segment(at(u/counts[0],0,0),at(u/counts[0],0,1),C.blue,1.1);
      }
      for(let v=1;v<counts[1];v++){
        figure+=segment(at(1,v/counts[1],0),at(0,v/counts[1],0),C.blue,1.1)+
          segment(at(0,v/counts[1],0),at(0,v/counts[1],1),C.blue,1.1);
      }
      for(let z=1;z<counts[2];z++){
        figure+=segment(at(0,1,z/counts[2]),at(0,0,z/counts[2]),C.blue,1.1)+
          segment(at(0,0,z/counts[2]),at(1,0,z/counts[2]),C.blue,1.1);
      }
      return figure;
    }
    let scene=block(left,[3,3,3])+block(right,[2,7,2]);
    scene+=caption(104,68,words(locale,'처음 배열','Before','原排列'),C.muted)+
      caption(363,68,words(locale,'다시 배열','After','重排后'),C.muted);
    scene+=caption(143,253,'3a',C.ink)+caption(68,246,'3c',C.ink)+caption(185,184,'3b',C.ink);
    if(step>=2)scene+=mark('rotated-dimensions',caption(400,253,'2b')+caption(323,246,'7a')+caption(444,184,'2c'));
    if(step>=3){
      scene+=mark('dimensional-matches',caption(250,114,'3a + 1 = 2b')+
        caption(251,151,'3b + 1 = 2c')+caption(250,188,'3c + 1 = 7a'));
    }
    if(step===4)scene+=mark('brick-sum',write(244,282,['19 + 29 + 44 = 92'],t,{size:20}));
    return scene;
  }
  brickBlock.prompt=['벽돌 27개를 쌓은 배열과 28개로 다시 쌓은 배열의 세 방향을 비교해 보자.',
    'Compare the dimensions of the blocks made from 27 and 28 bricks.',
    '比较27块砖和28块砖分别堆成的大长方体的三个长度。'];

  window.GFIELDProcessAMC10B2024=Object.freeze({
    10:parallelogram,11:rightTriangle,14:dartboard,19:lattice,21:circles,25:brickBlock
  });
})();
