// Rebuild the geometric figures and add the current step's construction to the same coordinates.
(() => {
  'use strict';
  const {C,text,line,rect,dot,part,mix,group} = window.GFIELDProcessInk;
  const words = (locale,ko,en,zh) => [ko,en,zh][locale];
  const write = (x,y,formula,t,size=22) => window.GFIELDHandwriting.write(x,y,formula,t,{size,color:C.teal});
  const segment = (a,b,progress,color=C.teal) => progress
    ? line(a[0],a[1],mix(a[0],b[0],progress),mix(a[1],b[1],progress),{color,width:3}) : '';
  const polygon = (points,fill,stroke='none') =>
    '<polygon points="'+points.map(point=>point.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5" />';
  const letter = (point,name,dx,dy) =>
    dot(...point,3.3,{fill:C.ink}) + text(point[0]+dx,point[1]+dy,name,{size:16});

  function assembledRectangle(step,t,locale) {
    const x=57,y=71,s=74,h=2*s;
    const a=[x,y+h],b=[x+3*s,y+h],c=[x+3*s,y],d=[x,y];
    let svg=rect(x,y,2*s,s,{fill:'#e5edf6',stroke:C.ink})+
      rect(x,y+s,2*s,s,{fill:'#e5edf6',stroke:C.ink})+
      rect(x+2*s,y,s,h,{fill:'#e4f2ef',stroke:C.ink});
    for (const [point,name,dx,dy] of [[a,'A',-8,20],[b,'B',8,20],[c,'C',8,-10],[d,'D',-8,-10]]) {
      svg+=letter(point,name,dx,dy);
    }
    const left=x-18;
    const first=step===1?part(t,0,.55):1,second=step===1?part(t,.36,1):1;
    svg+=group(segment([left,y],[left,y+s-3],first,C.blue)+segment([left,y+s+3],[left,y+h],second,C.blue)+
      text(left-8,y+s/2+4,'5',{size:15,color:C.blue})+text(left-8,y+3*s/2+4,'5',{size:15,color:C.blue}),'data-mark="height"');
    svg+=text(387,96,words(locale,'큰 직사각형의 세로','Overall height','大长方形的高'),{size:17,color:C.blue});
    svg+=write(387,132,['5 + 5 = 10'],step===1?part(t,.51,1):1);
    if(step===1)return svg;
    const baseline=y+h+37;
    svg+=group(segment([x,baseline],[x+2*s-2,baseline],part(t,0,.42),C.gold)+
      segment([x+2*s+2,baseline],[x+3*s,baseline],part(t,.21,.61),C.gold)+
      text(x+s,baseline+20,'10',{size:17,color:C.gold})+text(x+2.5*s,baseline+20,'5',{size:17,color:C.gold}),'data-mark="width"');
    return svg+write(387,206,['10 × 15 = 150'],part(t,.56,1));
  }
  assembledRectangle.prompt=[
    '짧은 변이 5피트인 똑같은 직사각형 세 개를 그림처럼 합쳤다. ABCD의 넓이를 구해 보자.',
    'Three congruent rectangles with short side five feet fit together as shown. Find the area of ABCD.',
    '三个短边为5英尺的全等长方形按图拼在一起，求长方形ABCD的面积。'
  ];

  function rhombus(step,t,locale) {
    const a=[30,140],b=[150,190],c=[270,140],d=[150,90],m=[150,140];
    let svg=polygon([a,b,c,d],'#eef4f9',C.ink);
    if(step>=2)svg+=polygon([a,m,b],'#cce9e3');
    svg+=group(segment(a,c,step===1?part(t,0,.6):1,C.blue)+
      segment(d,b,step===1?part(t,.25,.86):1,C.gold)+
      text(91,130,'12',{size:17,color:C.blue})+
      line(140,140,140,150,{color:C.ink,width:1.3})+line(140,150,150,150,{color:C.ink,width:1.3}),'data-mark="diagonals"');
    for(const [point,name,dx,dy] of [[a,'A',-13,-7],[b,'B',0,20],[c,'C',13,-7],[d,'D',0,-10],[m,'M',12,-9]]) {
      svg+=letter(point,name,dx,dy);
    }
    svg+=text(379,82,words(locale,'한 변의 길이','Side length','菱形的边长'),{size:17});
    svg+=write(379,117,['52 ÷ 4 = 13'],step===1?part(t,.5,1):1);
    if(step===1)return svg;
    svg+=group(segment(a,b,step===2?part(t,0,.46):1)+text(78,183,'13',{size:16,color:C.teal})+
      text(164,174,'5',{size:16,color:C.gold}),'data-mark="right-triangle"');
    svg+=write(379,167,['13² − 12² = 25'],step===2?part(t,.43,1):1);
    return step===2?svg:svg+write(258,259,['24 × 10 ÷ 2 = 120'],part(t,.14,1));
  }
  rhombus.prompt=[
    '둘레가 52m인 마름모 ABCD에서 대각선 AC는 24m이다. 넓이는 얼마일까?',
    'A rhombus ABCD has perimeter 52 metres and diagonal AC of 24 metres. Find its area.',
    '菱形ABCD的周长为52米，对角线AC长24米。求菱形的面积。'
  ];

  function symmetry(step,t,locale) {
    const x=i=>47+25*i,y=i=>40+25*i;
    let svg=rect(x(0),y(0),200,200,{fill:'#f9fbfc',stroke:C.ink});
    const axes=[
      [[x(0),y(4)],[x(8),y(4)]],[[x(4),y(0)],[x(4),y(8)]],
      [[x(0),y(0)],[x(8),y(8)]],[[x(0),y(8)],[x(8),y(0)]]
    ];
    svg+=axes.map(([from,to],i)=>group(segment(from,to,step===1?part(t,i*.15,i*.15+.52):1,i<2?C.blue:C.gold),
      'data-axis="'+i+'"')).join('');
    for(let row=0;row<9;row++)for(let col=0;col<9;col++){
      const centre=row===4&&col===4;
      const selected=!centre&&(row===4||col===4||row===col||row+col===8);
      const visible=selected&&step===2&&t>=.12;
      svg+=group(dot(x(col),y(row),centre?6:visible?4.8:2.9,{fill:centre?C.ink:visible?C.teal:C.muted}),
        'data-grid-point=""'+(visible?' data-mark="symmetric-point"':''));
    }
    svg+=text(x(4)+11,y(4)-10,'P',{size:17});
    svg+=text(368,108,words(locale,'대칭축 4개','Four symmetry axes','四条对称轴'),{size:18,color:C.blue});
    if(step===1)return svg;
    svg+=write(373,156,['4 × 8 = 32'],part(t,.22,.65));
    return svg+write(373,223,[['32','80'],' = ',['2','5']],part(t,.62,1),22);
  }
  symmetry.prompt=[
    '정사각형의 중심 P를 제외한 격자점 80개 중 하나를 Q로 고른다. 직선 PQ가 대칭축일 확률은?',
    'Choose Q from the 80 grid points other than the square’s centre P. What is the probability that PQ is an axis of symmetry?',
    '从正方形中心P以外的80个格点中选一个Q。直线PQ为对称轴的概率是多少？'
  ];

  function intersectionTriangle(step,t,locale) {
    const x=u=>152+25*u,y=v=>231-25*v;
    const baseLeft=[x(-4),y(5)],baseRight=[x(4),y(5)],tip=[x(0),y(1)],foot=[x(0),y(5)];
    let svg=line(x(-5.4),y(0),x(5.4),y(0),{width:1.4})+line(x(0),y(-.4),x(0),y(6.65),{width:1.4});
    svg+=text(x(5.65),y(0)+4,'x',{size:13})+text(x(0)+10,y(6.8),'y',{size:13});
    for(let i=-5;i<=5;i++) {
      svg+=line(x(i),y(0)-3,x(i),y(0)+3,{width:1,color:C.muted});
      if(i!==0)svg+=text(x(i),y(0)+16,i,{size:11,color:C.muted});
    }
    if(step===3)svg+=polygon([baseLeft,baseRight,tip],'#d9efea');
    svg+=line(x(-5.15),y(5),x(5.15),y(5),{color:C.blue})+
      line(x(-1.2),y(-.2),x(5.2),y(6.2),{color:C.ink,width:1.7})+
      line(x(1.2),y(-.2),x(-5.2),y(6.2),{color:C.ink,width:1.7});
    svg+=group(segment(baseLeft,baseRight,step===1?t:1,C.blue)+dot(...baseLeft,4.2,{fill:C.blue})+
      dot(...baseRight,4.2,{fill:C.blue})+text(baseLeft[0]+7,baseLeft[1]-12,'(−4, 5)',{size:13})+
      text(baseRight[0]-7,baseRight[1]-12,'(4, 5)',{size:13}),'data-mark="base"');
    svg+=text(375,86,words(locale,'밑변 길이 8','Base length 8','底长8'),{size:19,color:C.blue});
    if(step===1)return svg;
    svg+=group(segment(tip,foot,step===2?t:1,C.gold)+dot(...tip,4.4,{fill:C.gold})+
      text(tip[0]+40,tip[1]+5,'(0, 1)',{size:15})+text(374,129,words(locale,'높이 4','Height 4','高4'),{size:19,color:C.gold}),'data-mark="altitude"');
    return step===2?svg:svg+write(374,194,['8 × 4 ÷ 2 = 16'],part(t,.18,1));
  }
  intersectionTriangle.prompt=[
    '세 직선 y = 5, y = 1 + x, y = 1 − x로 둘러싸인 삼각형의 넓이는 얼마일까?',
    'Find the area enclosed by the lines y = 5, y = 1 + x and y = 1 − x.',
    '求直线y = 5、y = 1 + x和y = 1 − x围成的三角形的面积。'
  ];

  function parallelTriangle(step,t,locale) {
    const a=[99,47],b=[37,236],c=[289,236];
    const onSegment = (p,q,r) => [mix(p[0],q[0],r),mix(p[1],q[1],r)];
    const d=onSegment(a,c,1/3),e=onSegment(b,d,1/2),f=onSegment(b,c,1/4),g=onSegment(b,c,1/2);
    let svg=polygon([a,b,c],'#f5f8fb',C.ink);
    if(step===3) {
      svg+=polygon([b,d,c],'#e5edf6');
      svg+=polygon([b,d,f],'#f2e5d7');
      svg+=polygon([b,e,f],'#cde9e2');
    }
    svg+=line(...b,...d,{width:1.5})+line(...a,...f,{width:1.5});
    svg+=group(segment(d,g,step===1?part(t,0,.76):1,C.blue),'data-mark="parallel"');
    for(const [point,name,dx,dy] of [[a,'A',0,-11],[b,'B',-8,20],[c,'C',8,20],[d,'D',10,-8],
      [e,'E',-13,-2],[f,'F',0,20],[g,'G',0,20]]) {
      svg+=letter(point,name,dx,dy);
    }
    svg+=text(389,89,'DG ∥ AF',{size:19,color:C.blue})+text(389,125,'BF = FG',{size:19,color:C.blue});
    if(step===1)return svg;
    const spans=[[b,f],[f,g],[g,c]];
    svg+=group(spans.map(([p,q],i)=>segment([p[0]+3,276],[q[0]-3,276],step===2?part(t,i*.2,i*.2+.52):1,i===2?C.gold:C.blue)).join(''),'data-mark="base-ratios"');
    svg+=text(390,163,'GC = 2 × FG',{size:18,color:C.gold});
    svg+=text(390,192,'BC = 4 × BF',{size:18,color:C.gold});
    if(step===2)return svg;
    svg+=group(segment(d,f,part(t,0,.47),C.teal),'data-mark="area-segment"');
    svg+=text(390,227,'△BDC → △BDF → △EBF',{size:14,color:C.teal});
    svg+=text(390,254,words(locale,'넓이 240 → 60 → 30','Areas 240 → 60 → 30','面积240 → 60 → 30'),{size:17,color:C.teal});
    return svg;
  }
  parallelTriangle.prompt=[
    'AD : DC = 1 : 2이고 E는 BD의 중점이다. AE와 BC가 F에서 만날 때, 넓이가 360인 ABC 안에서 EBF의 넓이를 구해 보자.',
    'AD : DC = 1 : 2, E is the midpoint of BD, and AE meets BC at F. Find the area of EBF when ABC has area 360.',
    'AD : DC = 1 : 2，E是BD的中点，AE与BC交于F。三角形ABC的面积为360，求EBF的面积。'
  ];

  window.GFIELDProcess2019 = Object.freeze({2:assembledRectangle,4:rhombus,6:symmetry,21:intersectionTriangle,24:parallelTriangle});
})();
