// Diagrams follow the same three steps as the corresponding solution articles.
(() => {
  'use strict';
  const {C, text, line, rect, dot, group, part, mix} = window.GFIELDProcessInk;
  const {write} = window.GFIELDHandwriting;
  const note = (x, y, value, color = C.teal) => text(x, y, value, {color,size:17});
  const pen = (x, y, expression, progress, color = C.teal) =>
    write(x,y,expression,progress,{size:25,color});

  function segment(a, b, progress, color = C.teal, width = 3) {
    if (!progress) return '';
    return line(a[0],a[1],mix(a[0],b[0],progress),mix(a[1],b[1],progress),{color,width});
  }

  function boundary(points, color = C.ink) {
    return points.map((point,i) => segment(point,points[(i+1)%points.length],1,color,1.6)).join('');
  }

  function hexagon(step, t) {
    const x=52, y=39, width=215, s=width*(2-Math.SQRT2);
    const a=[x,y], b=[x+width,y], c=[x+width,y+width], d=[x,y+width];
    const p=[x+s,y], q=[x+width,y+width-s], r=[x+width-s,y+width], lower=[x,y+s];
    let picture=rect(x,y,width,width,{stroke:C.line,width:2});
    picture+=boundary([a,p,q,c,r,lower]);
    for (const [pos,name,dx,dy] of [[a,'A',-15,-8],[b,'B',13,-8],[c,'C',13,15],[d,'D',-14,15],[p,'P',0,-9],[q,'Q',14,5],[r,'R',0,19],[lower,'S',-15,5]]) {
      picture+=dot(pos[0],pos[1],3,{fill:C.ink})+note(pos[0]+dx,pos[1]+dy,name,C.ink);
    }
    picture+=group(segment(p,b,step===1?part(t,.04,.45):1,C.gold)+
      segment(b,q,step===1?part(t,.4,.75):1,C.gold)+
      note((p[0]+b[0])/2,y+22,'1 − s',C.gold)+note(b[0]-25,(b[1]+q[1])/2,'1 − s',C.gold),
    'data-mark="equal-legs"');
    picture+=note((a[0]+p[0])/2,y+21,'s',C.ink)+note(c[0]-14,(q[1]+c[1])/2,'s',C.ink);
    if (step>=2) {
      const elapsed=step===2?t:1;
      picture+=group(segment(p,q,part(elapsed,0,.52))+
        line(b[0]-11,b[1],b[0]-11,b[1]+11,{width:1.5,color:C.gold})+
        line(b[0]-11,b[1]+11,b[0],b[1]+11,{width:1.5,color:C.gold})+
        note((p[0]+q[0])/2-13,(p[1]+q[1])/2+22,'s',C.teal),'data-mark="hypotenuse"');
      picture+=pen(385,102,['s = √2(1 − s)'],part(elapsed,.5,1));
    }
    if (step>=3) picture+=pen(387,176,['s = 2 − √2'],t);
    return picture;
  }
  hexagon.prompt=[
    '정사각형 안에 그린 육각형의 여섯 변은 모두 길이가 같아. 그 길이 s를 구해 보자.',
    'All six sides of the hexagon inside the unit square have length s. Find s.',
    '单位正方形内的六边形六条边都长s，求s。'
  ];

  function card(step, t) {
    const scale=28, x=56, y=48;
    const w=(5+Math.sqrt(7))*scale, h=(5-Math.sqrt(7))*scale;
    const outer1=[x,y], outer2=[x+w,y+h], inner1=[x+scale,y+scale], inner2=[x+w-scale,y+h-scale];
    let picture=rect(x,y,w,h,{stroke:C.ink,width:1.7});
    picture+=rect(x,y,scale,scale,{fill:C.light,stroke:C.blue})+
      rect(x+w-scale,y+h-scale,scale,scale,{fill:C.light,stroke:C.blue});
    picture+=note(x+w/2,y-12,'x',C.ink)+note(x-16,y+h/2,'y',C.ink);
    picture+=group(segment(outer1,outer2,step===1?part(t,.05,.38):1,C.blue,2)+
      segment(inner1,inner2,step===1?part(t,.38,.8):1,C.gold,4)+
      note(346,64,'8',C.blue)+note(346,96,'4√2',C.gold),'data-mark="two-diagonals"');
    picture+=line(291,59,323,59,{color:C.blue,width:2})+line(291,91,323,91,{color:C.gold,width:4});
    if (step===1) {
      picture+=text(60,157,'x² + y² = 64',{anchor:'start',color:C.blue});
      picture+=text(60,190,'(x − 2)² + (y − 2)² = 32',{anchor:'start',color:C.gold});
    } else {
      picture+=pen(184,159,['64 − 4(x + y) + 8 = 32'],step===2?t:1,C.gold);
      picture+=pen(183,211,step===2?['x + y = 10']:['xy = ',['100 − 64','2'],' = 18'],part(t,.3,1));
    }
    return picture;
  }
  card.prompt=[
    '두 대각선 8cm와 4√2cm를 이용해 처음 직사각형의 넓이를 구해 보자.',
    'Use the diagonals of 8 cm and 4√2 cm to find the area of the original rectangle.',
    '根据8厘米和4√2厘米两条对角线，求原来长方形的面积。'
  ];

  function trapezium(step,t) {
    const origin=[203,235], scale=73;
    const at=(x,y)=>[origin[0]+x*scale,origin[1]-y*scale];
    const p=-15/8, q=Math.sqrt(1-(p+2)**2);
    const h=q+Math.sqrt(4-(p+2/3)**2);
    const a=at(-2,0), b=at(-2/3,h), c=at(2/3,h), d=at(2,0), point=at(p,q);
    let picture=boundary([a,b,c,d])+line(origin[0],16,origin[0],250,{color:C.line,dash:'5 5',width:1.7});
    for (const [position,name,dx,dy] of [[a,'A',-3,20],[b,'B',-4,-10],[c,'C',4,-10],[d,'D',4,20],[point,'P',-16,4]]) {
      picture+=dot(position[0],position[1],3,{fill:C.ink})+note(position[0]+dx,position[1]+dy,name,C.ink);
    }
    if (step===1) {
      picture+=note(at(-1,0)[0],226,'a',C.ink)+note(at(-1/3,h)[0],64,'b',C.ink);
      picture+=note(426,103,'A(−a, 0)',C.blue)+note(426,129,'D(a, 0)',C.blue);
      picture+=note(426,172,'B(−b, h)',C.gold)+note(426,198,'C(b, h)',C.gold);
      return picture;
    }
    picture+=group(segment(point,a,step===2?t:1,C.blue)+segment(point,d,step===2?t:1,C.blue)+
      note(49,206,'1',C.blue)+note(114,190,'4',C.blue),'data-mark="bottom-distances"');
    picture+=note(424,118,'4pa = −15',C.blue);
    if (step===3) {
      picture+=group(segment(point,b,t,C.gold)+segment(point,c,t,C.gold)+note(95,106,'2',C.gold)+
        note(156,123,'3',C.gold),'data-mark="top-distances"');
      picture+=note(424,164,'4pb = −5',C.gold)+pen(424,225,[['b','a'],' = ',['1','3']],part(t,.48,1));
    }
    return picture;
  }
  trapezium.prompt=[
    '등변사다리꼴과 점 P 사이의 네 거리를 이용해 두 밑변 BC와 AD의 비를 구해 보자.',
    'Use the four distances from P to the vertices of the isosceles trapezoid to find BC divided by AD.',
    '利用P到等腰梯形四个顶点的距离，求BC与AD的比。'
  ];

  window.GFIELDProcessAMC10A2022=Object.freeze({5:hexagon,10:card,23:trapezium});
})();
