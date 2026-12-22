// 2023 AMC 8 #7. The same coordinate plane stays under all three stages of ink.
(() => {
  'use strict';
  const {C,line,rect,dot,text,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const x=u=>39+18*u, y=v=>220-18*v;
  const label=(a,b,value,color=C.ink,size=16,anchor='middle')=>text(a,b,value,{color,size,anchor});
  const segment=(a,b,c,d,color,width=2,dash)=>line(x(a),y(b),x(c),y(d),{color,width,dash});
  const points=[[0,0,'A',-13,-9],[3,1,'B',-10,-7],[0,10,'C',15,-9],[2,9,'D',10,-6]];
  const tr=(locale,ko,en,zh)=>[ko,en,zh][locale];
  const ink=(name,body)=>group(body,'data-ink="'+name+'"');
  function base(){
    const grid='#9cabb7';
    let art='',ticks='';
    for(let u=0;u<=18;u++){
      if(u>0)art+=segment(u,0,u,11,grid,.7);
      if(u%2===0)ticks+=text(x(u),237,u,{color:C.ink,size:15,weight:400});
    }
    for(let v=0;v<=11;v++){
      if(v>0)art+=segment(0,v,18,v,grid,.7);
      if(v%2===0&&v>0)ticks+=text(25,y(v)+5,v,{color:C.ink,size:15,weight:400});
    }
    art+=segment(0,0,18,0,C.ink,1.15)+segment(0,0,0,11,C.ink,1.15);
    const letter=(a,b,name)=>text(a,b,name,{color:C.ink,size:17,weight:400});
    let letters=letter(28,19,'y')+letter(374,224,'x');
    art+=rect(x(15),y(5),18,36,{fill:'#e3edf7',stroke:C.blue,width:1.15});
    for(const [u,v,name,dx,dy] of points){
      art+=dot(x(u),y(v),3.2,{fill:C.ink});
      letters+=letter(x(u)+dx,y(v)+dy,name);
    }
    const names=group(letters,'font-style="italic" paint-order="stroke" stroke="#fff" stroke-width="1.8"');
    art+=group(ticks+names,'font-family="Times New Roman, Times, serif"');
    return ink('problem-geometry',art);
  }
  function slope(rising,progress){
    const color=rising?C.teal:C.gold;
    const dy=rising?1:-1,run=rising?3:2,intercept=rising?0:10;
    const f=u=>intercept+dy*u/run;
    let art='';
    const across=part(progress,0,.25),up=part(progress,.24,.46),extend=part(progress,.55,.95);
    if(across)art+=segment(0,intercept,run*across,intercept,C.blue,2.4,'4 3');
    if(across>.2)art+=label(x(run)+15,y(intercept)+(rising?-3:-6),'Δx = '+run,C.blue,14,'start');
    if(up)art+=segment(run,intercept,run,intercept+dy*up,color,2.7,'4 3');
    if(up>.1)art+=label(x(run)+34,y(intercept+dy)+(rising?-34:55),'Δy = '+(rising?'1':'−1'),color,14,'start');
    if(extend)art+=segment(0,intercept,18*extend,f(18*extend),color,2.2);
    if(progress>=.49)art+=dot(x(0),y(intercept),6,{fill:'none',stroke:color,width:1.8});
    const formula=part(progress,.69,.99);
    if(formula){
      const equation=rising?['y = ',['x','3']]:['y = 10 − ',['x','2']];
      art+=label(rising?55:268,273,rising?'AB':'CD',color,18);
      art+=write(rising?134:360,269,equation,formula,{size:22,color});
    }
    return ink(rising?'line-ab':'line-cd',art);
  }
  function compare(progress,locale){
    const top=y(5), low=y(2.5);
    let art='';
    const scan=part(progress,0,.26);
    if(scan>0)art+=segment(15,0,15,11*scan,C.blue,2,'5 4');
    if(progress>=.24){
      art+=dot(x(15),top,6.5,{fill:C.paper,stroke:C.teal,width:2.5});
      art+=label(x(15)-10,top-10,'(15, 5)',C.teal,15,'end');
      art+=label(422,85,'x = 15',C.blue,19);
    }
    if(progress>=.38){
      art+=dot(x(15),low,4.5,{fill:C.gold,stroke:C.paper});
      art+=label(x(15)-10,low+21,'(15, 2.5)',C.gold,15,'end');
    }
    if(progress>=.61){
      art+=label(422,42,'15 ≤ x ≤ 16',C.ink,17);
      art+=label(422,63,'3 ≤ y ≤ 5',C.ink,17);
      art+=label(422,109,'x > 15: AB  y > 5',C.teal,14);
      art+=label(421,198,'CD  y ≤ 2.5 < 3',C.gold,16);
    }
    if(progress>=.9)art+=label(249,296,tr(locale,'교점 (15, 5) 한 개','One intersection at (15, 5)','唯一的交点 (15, 5)'),C.teal,16);
    return ink('test-the-rectangle',art);
  }
  function board(stage,progress,locale){
    return base() + (stage>=1?slope(true,stage===1?progress:1):'')
      + (stage>=2?slope(false,stage===2?progress:1):'')
      + (stage===3?compare(progress,locale):'');
  }
  board.base=base;
  board.prompt=['두 직선과 직사각형의 둘레가 만나는 점은 몇 개인가요?',
    'How many points on the rectangle’s boundary lie on either line?',
    '长方形的边界上，有几个点在这两条直线中的至少一条上？'];

  const cues = [
    [
      [0, 'A에서 B까지 x와 y는 각각 얼마나 변하나요?', 'How much do x and y change from A to B?', '从 A 到 B，x 和 y 分别变化了多少？'],
      [.44, '기울기는 y의 변화량을 x의 변화량으로 나눈 1/3이에요.', 'Divide the change in y by the change in x. The slope is 1/3.', '用 y 的变化量除以 x 的变化量，得斜率 1/3。'],
      [.69, 'x = 0인 점 A의 y좌표가 0이므로 y = x/3이에요.', 'Point A gives a y-intercept of 0, so y = x/3.', 'A 点的横坐标是 0，纵坐标是 0，所以 y = x/3。']
    ],
    [
      [0, 'C에서 D까지 x는 늘고 y는 줄어요. 기울기의 부호는 무엇일까요?', 'From C to D, x increases and y decreases. What is the sign of the slope?', '从 C 到 D，x 增大而 y 减小。斜率是正数还是负数？'],
      [.44, 'x가 2만큼 늘 때 y가 1만큼 줄어 기울기는 −1/2이에요.', 'The change in y is −1 and the change in x is 2, giving a slope of −1/2.', 'x 增加 2，y 减少 1，所以斜率是 −1/2。'],
      [.69, 'x = 0인 점 C의 y좌표가 10이므로 y = 10 − x/2이에요.', 'Point C gives a y-intercept of 10, so y = 10 − x/2.', 'C 点的横坐标是 0，纵坐标是 10，所以 y = 10 − x/2。']
    ],
    [
      [0, '직사각형의 왼쪽 변은 x = 15예요. 두 방정식에 15를 대입해요.', 'The rectangle’s left edge is at x = 15. Substitute 15 into both equations.', '长方形左边的横坐标是 15。把 x = 15 代入两个方程。'],
      [.24, 'AB에서는 y = 5가 나와 왼쪽 위 꼭짓점에 닿아요.', 'AB gives y = 5 and touches the upper-left corner.', 'AB 上的 y = 5，正好经过左上顶点。'],
      [.38, 'CD에서는 y = 2.5가 나와 아랫변의 높이 3보다 낮아요.', 'CD gives y = 2.5, below the bottom edge at y = 3.', 'CD 上的 y = 2.5，低于 y = 3 的底边。'],
      [.61, 'x가 커지면 AB는 더 높아지고 CD는 더 낮아져요. 두 직선 모두 직사각형에 다시 닿을 수 없어요.', 'As x increases, AB rises and CD falls. Neither can meet the boundary farther right.', '随着 x 增大，AB 上升，CD 下降，因此往右两条直线都不会碰到边界。'],
      [.9, 'x = 15에서 찾은 꼭짓점 (15, 5)이 유일한 교점이에요.', 'The corner (15, 5) is the only intersection.', '左上顶点 (15, 5) 是唯一的交点。']
    ]
  ];
  window.GFIELDProcess2023 = Object.assign(window.GFIELDProcess2023 || {}, {
    7: board
  });
  window.GFIELDProcessCues2023 = Object.assign(window.GFIELDProcessCues2023 || {}, {
    7: (stage, progress, locale) => cues[stage - 1].findLast(([start]) => progress >= start)[locale + 1]
  });
})();
