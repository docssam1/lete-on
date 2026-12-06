// The base geometry stays fixed while the current step adds marks or counts.
(() => {
  'use strict';
  const {C, text, line, rect, dot, part, mix, group} = window.GFIELDProcessInk;
  const label = (locale, ko, en, zh) => [ko, en, zh][locale];
  const write = (x,y,formula,t) => window.GFIELDHandwriting.write(x,y,[formula],t,{size:23});

  function trace(a,b,t,color=C.teal) {
    if (!t) return '';
    return line(a[0],a[1],mix(a[0],b[0],t),mix(a[1],b[1],t),{color,width:3});
  }
  function path(points,t,color=C.teal) {
    const segments = points.length-1;
    return points.slice(1).map((point,i) => trace(points[i],point,part(t,i/segments,(i+1)/segments),color)).join('');
  }

  const hexDots = [];
  for (let q=-3;q<=3;q++) for (let r=-3;r<=3;r++) {
    const ring = Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r));
    if (ring<=3) hexDots.push({ring,x:153+32*(q+r/2),y:150+16*Math.sqrt(3)*r});
  }
  function hexagons(step,t,locale) {
    const colours = [C.ink,C.teal,C.blue,C.gold];
    let svg = hexDots.map(({x,y,ring}) => {
      const progress = ring===0 ? 1 : part(t,(ring-1)*.19,(ring-1)*.19+.22);
      const fill = step===2 || ring===0 ? colours[ring] : '#d4dfe5';
      return group(dot(x,y,step===2?6+2*progress:7,{fill}), 'data-ring="'+ring+'"');
    }).join('');
    for (let ring=1;ring<=3;ring++) {
      const corners = Array.from({length:7},(_,i)=>[153+32*ring*Math.cos(i*Math.PI/3),150+32*ring*Math.sin(i*Math.PI/3)]);
      const amount = step===1 ? part(t,(ring-1)*.22,(ring-1)*.22+.5) : 1;
      svg += group(path(corners,amount,colours[ring]),'data-mark="ring-'+ring+'" opacity=".67"');
    }
    svg += text(364,77,label(locale,'중심점 1개','1 centre dot','1个中心点'),{size:18});
    if (step===1) return svg + text(364,137,label(locale,'둘레에 세 겹','Three surrounding rings','外围共有三层'),{size:18,color:C.blue});
    [6,12,18].forEach((count,i)=>{
      if(t>=.13+i*.17) svg += text(364,118+i*35,'6 × '+(i+1)+' = '+count,{color:colours[i+1],size:20});
    });
    return svg + write(370,254,'1 + 6 + 12 + 18 = 37',part(t,.55,1));
  }
  hexagons.prompt = [
    '육각형 점 배열에 바깥 띠를 한 겹 더할 때, 넷째 그림에는 점이 몇 개 있을까?',
    'After adding another ring to the hexagonal dot pattern, how many dots are in the fourth figure?',
    '给六边形点阵再加一层，第四个图形一共有多少个点？'
  ];

  function semicircle(step,t,locale) {
    const x=145, y=213, unit=6.4, radius=17*unit, w=8*unit, h=15*unit;
    const [f,d,o,a,e,b] = [[x-radius,y],[x-w,y],[x,y],[x+w,y],[x+radius,y],[x+w,y-h]];
    let svg = '<path d="M '+f.join(' ')+' A '+radius+' '+radius+' 0 0 1 '+e.join(' ')+'" fill="none" stroke="'+C.ink+'" stroke-width="2" />';
    svg += rect(d[0],y-h,2*w,h,{fill:step===3?'#d3ebe6':'#e4ebf1',stroke:C.ink,width:2});
    svg += line(...f,...e,{width:2});
    for (const [name,[px,py],above] of [['F',f,false],['D',d,false],['A',a,false],['E',e,false],['C',[d[0],y-h],true],['B',b,true]]) {
      svg += dot(px,py,3.6,{fill:C.ink}) + text(px,py+(above?-9:20),name,{size:15});
    }
    svg += text((f[0]+d[0])/2,y+36,'9',{size:16}) + text((a[0]+e[0])/2,y+36,'9',{size:16});
    svg += text(x,y+62,'16',{size:17});
    svg += group(dot(...o,4.2,{fill:C.blue}) + text(x,y+21,'O',{size:15,color:C.blue}) +
      trace(o,a,step===1?t:1,C.blue) + text((o[0]+a[0])/2,y-7,'8',{size:16,color:C.blue}), 'data-mark="centre"');
    svg += text(371,77,label(locale,'반지름 17','Radius 17','半径17'),{color:C.blue,size:20});
    if (step===1) return svg + write(368,128,'8 + 9 = 17',part(t,.42,1));
    const rightAngle = [[a[0]-11,y],[a[0]-11,y-11],[a[0],y-11]];
    svg += group(trace(o,b,step===2?part(t,0,.52):1) + path(rightAngle,1,C.blue) +
      text(172,151,'17',{color:C.teal,size:18}), 'data-mark="radius-to-corner"');
    svg += write(374,122,'17² − 8² = 225',step===2?part(t,.42,1):1);
    if (step===2) return svg;
    svg += group(trace(a,b,part(t,0,.48),C.gold) + text(b[0]+19,y-h/2,'15',{color:C.gold,size:19}), 'data-mark="height"');
    return svg + write(374,202,'16 × 15 = 240',part(t,.45,1));
  }
  semicircle.prompt = [
    '반원 안에 직사각형이 있다. DA = 16, FD = AE = 9일 때 직사각형의 넓이는 얼마일까?',
    'A rectangle sits inside a semicircle. Find its area when DA = 16 and FD = AE = 9.',
    '半圆内有一个长方形。已知DA = 16，FD = AE = 9，求长方形的面积。'
  ];

  const routes = [Array.from({length:8},(_,column)=>Number(column===5))];
  for (let row=1;row<8;row++) {
    const below = routes[row-1];
    routes.push(below.map((_,col)=>(below[col-1]??0)+(below[col+1]??0)));
  }
  function checkerboard(step,t,locale) {
    const size=29, x=column=>30+column*size, y=row=>34+(7-row)*size;
    const position = (row,col) => [x(col)+size/2,y(row)+size/2];
    const connect = (from,to) => {
      const side = Math.sign(to[0]-from[0]);
      return trace([from[0]+side*5,from[1]-9],[to[0]-side*5,to[1]+9],t,C.gold);
    };
    let svg = '';
    for(let row=0;row<8;row++) for(let col=0;col<8;col++) {
      const light = (row+col)%2===1;
      svg += rect(x(col),y(row),size,size,{fill:light?C.paper:C.ink,stroke:C.line,width:.6});
    }
    const [px,py] = position(0,5);
    const [qx,qy] = position(7,6);
    svg += text(px,py+6,'P',{size:17,color:C.blue}) + text(qx,qy+6,'Q',{size:16,color:C.blue});
    const last = step===1?1:step===2?Math.min(6,1+Math.floor(t*5+.001)):6;
    for(let row=1;row<=last;row++) for(let col=0;col<8;col++) {
      const count = routes[row][col];
      if (!count||Math.abs(6-col)>7-row) continue;
      const [cx,cy] = position(row,col);
      const highlighted = row===last;
      svg += group((highlighted ? dot(cx,cy,11,{fill:C.light}) : '') +
        text(cx,cy+5,count,{size:15,color:highlighted?C.teal:C.ink}),
      'data-row="'+row+'" data-column="'+col+'" data-count="'+count+'"');
    }
    if (step===1) {
      svg += connect(position(0,5),position(1,4)) + connect(position(0,5),position(1,6));
      return svg + text(371,274,label(locale,'첫 이동은 두 칸 중 하나','Two possible first moves','第一步可到两个格子'),{size:17});
    }
    if (step===2) {
      return svg + text(371,274,label(locale,'아래 두 칸의 수를 더해요','Add the counts below','相加下方两格的路径数'),{size:17});
    }
    svg += connect(position(6,5),position(7,6)) + connect(position(6,7),position(7,6));
    svg += text(371,95,label(locale,'Q로 들어오는 경로','Paths arriving at Q','到达Q的路径'),{size:18,color:C.teal});
    return svg + write(371,151,'19 + 9 = 28',part(t,.44,1));
  }
  checkerboard.prompt = [
    'P에서 한 줄씩 위의 이웃한 흰 칸으로 이동해 Q에 이르는 경로를 세어 보자.',
    'Count the paths from P to Q, moving up one row to an adjacent white square at each step.',
    '从P出发，每步走到上一行相邻的白格。数一数到Q有多少条路径。'
  ];

  function rectangles(step,t) {
    const x=48,y=30,a=120,b=60,c=135,e=a+b+c,h=a-b+c;
    const boundary = [rect(x,y,a,a,{fill:'#e6eff8',stroke:C.ink}),rect(x+a,y,b+c,a-b,{fill:C.paper,stroke:C.ink}),
      rect(x+a,y+a-b,b,b,{fill:'#d9eeea',stroke:C.ink}),rect(x,y+a,a+b,c-b,{fill:C.paper,stroke:C.ink}),
      rect(x+a+b,y+a-b,c,c,{fill:'#e6eff8',stroke:C.ink})];
    let svg=boundary.join('');
    svg += text(x+a/2,y+a/2,'S₁') + text(x+a+b/2,y+a-b/2+5,'S₂') +
      text(x+a+b+c/2,y+a-b+c/2,'S₃') + text(x+(a+b)/2,y+a+(c-b)/2,'R₁') +
      text(x+a+(b+c)/2,y+(a-b)/2+5,'R₂');
    const horizontal = [[0,a,'a'],[a,a+b,'b'],[a+b,e,'c']];
    svg += group(horizontal.map(([from,to,name],i)=>trace([x+from,y+h+21],[x+to-4,y+h+21], step===1?part(t,i*.19,i*.19+.42):1,C.blue) +
      text(x+(from+to)/2,y+h+17,name,{size:16,color:C.blue})).join(''),'data-mark="width"');
    svg += text(413,y+h+27,'3322',{color:C.blue,size:20});
    if (step===1) return svg;
    const vx=x+e+13;
    svg += group(trace([vx,y],[vx,y+a-b-3],step===2?part(t,0,.48):1,C.gold) +
      trace([vx,y+a-b],[vx,y+h],step===2?part(t,.39,.89):1,C.gold) +
      text(vx+28,y+(a-b)/2,'a − b',{size:16,color:C.gold}) +
      text(vx+20,y+a-b+c/2,'c',{size:16,color:C.gold}), 'data-mark="height"');
    svg += text(454,137,'2020',{color:C.gold,size:20});
    if(step===2)return svg;
    const target = [[x+a,y+a-b],[x+a+b,y+a-b],[x+a+b,y+a],[x+a,y+a],[x+a,y+a-b]];
    svg += group(path(target,part(t,0,.61)), 'data-mark="middle-square"');
    return svg + write(208,285,'3322 − 2020 = 2 × 651',part(t,.54,1));
  }
  rectangles.prompt = [
    '세 정사각형과 두 직사각형을 맞춘 큰 직사각형의 가로는 3322, 세로는 2020이다. S₂의 한 변은 얼마일까?',
    'The large rectangle is 3322 units wide and 2020 units high. Find the side length of the square S₂.',
    '大长方形的宽是3322，高是2020。求正方形S₂的边长。'
  ];

  window.GFIELDProcess2020 = Object.freeze({4:hexagons,18:semicircle,21:checkerboard,25:rectangles});
})();
