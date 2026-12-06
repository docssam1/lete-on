(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const note=(x,y,locale,ko,en,zh)=>label(x,y,words(locale,ko,en,zh),C.muted,16);
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color,width=3)=>segment(a,blend(a,b,t),color,width);
  const shape=(type,points,stroke,fill='none',width=2)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,stroke,fill,width)=>shape('polygon',points,stroke,fill,width);
  const path=(points,stroke,width)=>shape('polyline',points,stroke,'none',width);
  const circle=(p,r,color,fill='none',width=2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="'+color+'" fill="'+fill+'" stroke-width="'+width+'"/>';
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,a,b,color)=>path(Array.from({length:33},(_,i)=>polar(o,r,mix(a,b,i/32))),color,2.4);
  function tangentCircles(step,t,locale){
    const at=[149,153],scale=8.5;
    const circles=([[r,s,colour],...rest],fill)=>circle([at[0]+s*r*scale,at[1]],r*scale,colour,fill,1.5)+
      rest.map(([radius,side,col])=>circle([at[0]+side*radius*scale,at[1]],radius*scale,col,'none',1.5)).join('');
    const same=[[7,-1,C.blue],[5,-1,C.gold],[3,1,C.teal],[1,1,C.muted]];
    const split=[[7,-1,C.blue],[5,1,C.teal],[3,1,C.gold],[1,1,C.muted]];
    let art=mark('nested-tangent-circles',circles(step<=2?same:split,'#e6eff8')+
      segment([149,68],[149,238],C.muted,1.5,'4 4')+vertex(at,'A',-9,17)+
      note(375,91,locale,'같은 쪽의 원은 안에 들어가요','Circles on one side are nested','同侧的圆相互包含'));
    if(step>=2)art+=mark('tangent-circle-same-side-bound',label(378,132,'(49 − 25 + 9)π = 33π',C.blue,17));
    if(step>=3)art+=mark('tangent-circle-opposite-sides',note(376,175,locale,'큰 원 두 개를 서로 반대쪽에','Separate the two largest circles','两个大圆分居两侧')+
      label(377,208,'(49 + 25 − 9)π',C.gold,20));
    if(step===4)art+=mark('tangent-circle-exclusive-area',label(377,250,'65π',C.teal,23));
    return art;
  }
  tangentCircles.prompt=['접선의 한쪽에서 겹치는 원을 살펴보고, 두 큰 원을 어느 쪽에 둘지 비교해 보자.',
    'Compare nested circles on one side, then place the two largest circles.',
    '先观察同侧圆的包含关系，再比较两个大圆放在何处。'];

  function spiralRows(step,t,locale){
    const l=37,top=40,s=15,xy=(col,row)=>[l+col*s,top+row*s];
    let art='';
    for(let i=0;i<=15;i++)art+=segment(xy(0,i),xy(15,i),C.line,.8)+segment(xy(i,0),xy(i,15),C.line,.8);
    const number=(col,row,value)=>{const [x,y]=xy(col,row);
      return rect(x+1,y+1,s-2,s-2,{fill:'#f4ead9',rx:2})+label(x+s/2,y+s-4,value,C.gold,8.4);};
    const middle=rect(l+s,top+s,s*13,s*13,{fill:'none',stroke:C.blue,rx:2});
    const edge=rect(l,top,s*15,s*15,{fill:'none',stroke:C.teal,rx:2});
    art+=mark('spiral-odd-square-corners',middle+edge+number(7,7,'1')+number(13,1,'169')+number(14,0,'225')+
      label(375,105,'13² = 169, 15² = 225',C.blue,18));
    if(step>=2)art+=mark('spiral-inner-top-row',rect(l+s,top+s,s*13,s,{fill:'#dcefe9',stroke:C.teal})+
      number(1,1,'157')+number(13,1,'169')+label(381,149,'169 − 12 = 157',C.teal,20));
    if(step>=3)art+=mark('spiral-outer-row-entries',number(0,1,'210')+number(14,1,'170')+
      label(378,190,'225 − 14 − 1 = 210',C.gold,18));
    if(step===4)art+=mark('spiral-row-extreme-sum',write(378,242,['157 + 210 = 367'],t,{size:19}));
    return art;
  }
  spiralRows.prompt=['홀수 크기 정사각형을 완성하는 칸을 찾아 둘째 줄의 양 끝을 비교하자.',
    'Find the squares that finish the spiral layers and compare the entries in the second row.',
    '找出每层结束的平方数，再比较第二行的各个端点。'];

  function inverseTransforms(step,t,locale){
    const at=([x,y])=>[153+18*x,242-18*y], q=at([-6,3]),r=at([-3,6]),o=at([1,5]),p=at([2,9]);
    let art=segment(at([-7.5,0]),at([7,0]),C.line,1.4)+segment(at([0,0]),at([0,10]),C.line,1.4)+
      segment(at([-7.4,7.4]),at([0,0]),C.muted,1.4,'4 4')+label(78,100,'y = −x',C.muted,14);
    art+=mark('inverse-reflection',draw(q,r,step===1?part(t,0,.8):1,C.gold,2)+
      vertex(q,'(−6, 3)',-8,17,C.gold)+vertex(r,'(−3, 6)',-12,-9,C.blue)+
      label(377,96,'(−6, 3) → (−3, 6)',C.blue,19));
    if(step>=2)art+=mark('inverse-quarter-turn',draw(o,r,step===2?part(t,0,.8):1,C.blue)+
      draw(o,p,step===2?part(t,.1,.9):1,C.teal)+vertex(o,'(1, 5)',13,18)+
      label(377,151,'(−4, 1) → (1, 4)',C.teal,19));
    if(step===3)art+=mark('preimage-b-minus-a',vertex(p,'P (2, 9)',18,-10,C.teal)+label(377,223,'b − a = 9 − 2 = 7',C.gold,22));
    return art;
  }
  inverseTransforms.prompt=['대칭이동을 먼저 되돌린 뒤 회전 중심에서 시계 방향으로 90° 돌려 보자.',
    'Undo the reflection first, then reverse the rotation by 90° clockwise.',
    '先还原轴对称，再绕旋转中心顺时针转回90°。'];

  function pouredVolume(step,t,locale){
    const ellipse=(x,y,rx,ry,col,fill='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+col+'" stroke-width="1.6"/>';
    const level=step>=2?6:0;
    let art=mark('cone-volume-before-pour',poly([[35,125],[105,125],[70,200]],C.blue,'#dceaf5',2)+
      ellipse(70,125,35,10,C.blue,'#dceaf5')+segment([70,125],[105,125],C.blue,1.4)+
      label(87,116,'12',C.blue,14)+label(69,167,'18',C.blue,14)+
      label(382,92,'V = π × 12² × 18 ÷ 3',C.blue,19));
    if(step>=2)art+=mark('cylinder-volume-after-pour',rect(140,200-level,140,level,{fill:'#d5ebe5'})+
      ellipse(210,200-level,70,18,C.teal,'#d5ebe5')+ellipse(210,121,70,18,C.teal)+
      segment([140,121],[140,200],C.teal,1.7)+segment([280,121],[280,200],C.teal,1.7)+
      ellipse(210,200,70,18,C.teal)+label(241,190,'24',C.teal,14)+
      label(382,148,'V = π × 24² × h',C.teal,19));
    if(step===3)art+=mark('poured-water-depth',label(382,223,'h = 18 ÷ (3 × 4)',C.muted,19)+
      write(382,258,['1.5'],t,{size:23}));
    return art;
  }
  pouredVolume.prompt=['물을 옮겨도 부피가 같다는 조건으로 원기둥의 물 높이를 구해 보자.',
    'Use the unchanged water volume to find its depth in the cylinder.',
    '利用倒水前后体积不变，求圆柱中的水深。'];

  function brownieGrid(step,t,locale){
    const board=(rows,cols,x,y)=>Array.from({length:rows*cols},(_,k)=>{
      const i=k%cols,j=Math.floor(k/cols),rim=i===0||j===0||i===cols-1||j===rows-1;
      return rect(x+14*i,y+14*j,14,14,{fill:rim?'#f4e7d4':'#dceee9',stroke:C.line,width:.8});
    }).join('');
    let art=mark('brownie-interior-and-border',board(5,12,49,93)+
      note(135,80,locale,'테두리와 안쪽','Border and interior','边缘与内部')+
      label(373,104,'2(m − 2)(n − 2) = mn',C.blue,18));
    if(step>=2)art+=mark('brownie-factor-equation',label(372,150,'(m − 4)(n − 4) = 8',C.teal,18));
    if(step>=3)art+=mark('brownie-two-grid-dimensions',board(6,8,78,177)+label(371,192,'5 × 12,  6 × 8',C.gold,20));
    if(step===4)art+=mark('brownie-largest-grid',write(375,251,['5 × 12 = 60'],t,{size:22}));
    return art;
  }
  brownieGrid.prompt=['테두리와 안쪽을 다르게 칠하고, 직사각형의 가로·세로 칸 수를 찾아보자.',
    'Colour the border and interior separately, then find the possible grid dimensions.',
    '把边缘与内部涂成不同颜色，再找出可行的行数与列数。'];

  function parallelChords(step,t,locale){
    const o=[148,150],scale=4.8,r=Math.sqrt(370)*scale;
    const points=(y,h)=>[[o[0]-h*scale,o[1]-y*scale],[o[0]+h*scale,o[1]-y*scale]];
    const [q1,q2]=points(3,19),[p1,p2]=points(-3,19),[a,b]=points(9,17);
    let art=mark('parallel-equal-chords',circle(o,r,C.blue,'#f2f7fb',1.8)+
      segment(q1,q2,C.teal,2)+segment(p1,p2,C.teal,2)+segment(a,b,C.gold,2)+dot(...o,4,{fill:C.blue})+
      label(94,q1[1]+17,'38',C.teal,16)+label(94,p1[1]+17,'38',C.teal,16)+label(94,a[1]-7,'34',C.gold,16)+
      note(382,89,locale,'긴 두 현은 중심에서 등거리','Equal chords are equidistant','等长弦到圆心等距'));
    if(step>=2)art+=mark('parallel-chord-offsets',draw([148,p1[1]],[148,a[1]],step===2?part(t,0,.82):1,C.blue,2.4)+
      frac(345,131,'d','2',{color:C.blue,size:16})+label(378,140,',',C.muted,16)+frac(411,131,'3d','2',{color:C.blue,size:16}));
    if(step>=3)art+=mark('parallel-chord-two-radii',draw(o,q2,step===3?part(t,0,.84):1,C.teal)+
      draw(o,b,step===3?part(t,.1,.94):1,C.gold)+label(376,184,'19² + (d/2)²',C.teal,20)+
      label(376,213,'= 17² + (3d/2)²',C.gold,20));
    if(step===4)art+=mark('parallel-chord-spacing',label(378,256,'d = 6',C.blue,24));
    return art;
  }
  parallelChords.prompt=['같은 길이의 두 현 사이에 원의 중심을 표시하고 반지름을 그어 보자.',
    'Mark the centre between the equal chords and draw two radii.',
    '在两条等长弦之间标出圆心，再画两条半径。'];

  function pentagonTriangles(step,t,locale){
    const h=Math.sqrt(11),m=Math.sqrt(12),at=([x,y])=>[147+56*x,241-56*y];
    const [a,b,c,d,e,f,g]=[[0,h],[-.5-h/m,h/2+1/m],[-1,0],[1,0],[.5+h/m,h/2+1/m],
      [-.5+h/m,h/2-1/m],[.5-h/m,h/2-1/m]].map(at);
    let art=poly([a,b,c,d,e],C.blue,'#eef4fa');
    if(step>=2)art+=poly([a,b,c],C.teal,'#dcefe8')+poly([a,d,e],C.gold,'#f1e2cd');
    if(step>=3)art+=poly([a,c,d],C.blue,'#e1ebf8')+draw(a,at([0,0]),step===3?part(t,0,.9):1,C.blue,2.1);
    art+=mark('pentagon-inner-equilateral-triangles',path([a,f,b],C.teal,1.5)+segment(f,c,C.teal,1.5)+
      path([a,g,e],C.gold,1.5)+segment(g,d,C.gold,1.5)+
      [[a,'A',0,-9],[b,'B',-12,2],[c,'C',-7,18],[d,'D',7,18],[e,'E',12,2],[f,'F',8,13]].map(([v,n,x,y])=>vertex(v,n,x,y)).join('')+
      label(381,111,'∠ABC = 120°',C.teal,19));
    if(step>=2)art+=mark('pentagon-outer-two-triangles',label(379,154,'[ABC] = [ADE] = √3',C.gold,18));
    if(step>=3)art+=mark('pentagon-centre-triangle-height',label(380,197,'[ACD] = √11',C.blue,20));
    if(step===4)art+=mark('pentagon-combined-area',label(379,240,'√12 + √11',C.teal,24));
    return art;
  }
  pentagonTriangles.prompt=['길이가 모두 같은 선분으로 이루어진 정삼각형부터 찾아보자.',
    'Start by finding equilateral triangles among the equal segments.',
    '先从等长线段中找出等边三角形。'];

  function paperFold(step,t,locale){
    const at=([x,y])=>[58+181*x,242-181*y];
    const [a,b,c,d,q,e,u,v]=[[0,1],[0,0],[1,0],[1,1],[2/3,1],[0,.5],[0,2/9],[1,5/9]].map(at);
    const image=at([-2/15,2/5]),mid=at([5/6,.5]);
    let art=poly([a,b,c,d],C.line,'#f3f6fb')+
      [[a,'A',-10,-8],[b,'B',-9,16],[c,'C',11,16],[d,'D',10,-8],[q,'C′',-2,-10]].map(([w,n,x,y])=>vertex(w,n,x,y)).join('');
    art+=mark('fold-corner-and-image',draw(c,q,step===1?part(t,0,.85):1,C.muted,1.9)+
      label(356,95,'C′D =',C.blue,19)+frac(412,90,'1','3',{color:C.blue,size:16}));
    if(step>=2)art+=mark('fold-perpendicular-bisector',draw(u,v,step===2?part(t,0,.86):1,C.gold,2.7)+dot(...mid,3.7,{fill:C.gold})+
      note(379,130,locale,'접는 선의 기울기','Slope of the crease','折痕的斜率')+frac(380,151,'1','3',{color:C.gold,size:17}));
    if(step>=3)art+=mark('fold-reflected-edge',draw(image,q,step===3?part(t,0,.9):1,C.teal,2.7)+vertex(e,'E',-10,-9,C.teal)+
      note(379,195,locale,'접힌 변의 기울기','Slope of the folded edge','折后边的斜率')+frac(379,214,'3','4',{color:C.teal,size:17}));
    if(step>=4)art+=mark('fold-right-triangle-lengths',poly([a,e,q],C.blue,'#e8f2f9',1.9)+vertex(e,'E',-10,-9,C.teal)+
      frac(43,111,'1','2',{color:C.gold,size:13})+frac(113,48,'2','3',{color:C.blue,size:13})+
      frac(129,133,'5','6',{color:C.teal,size:13}));
    if(step===5)art+=mark('fold-triangle-perimeter',label(378,261,words(locale,'둘레 = 2','Perimeter = 2','周长 = 2'),C.blue,22));
    return art;
  }
  paperFold.prompt=['C와 C′를 잇고, 선분의 수직이등분선에서 접힌 변이 어디로 가는지 확인하자.',
    'Join C to C′ and reflect the edge across the perpendicular bisector.',
    '连接 C 与 C′，再用垂直平分线确定边折到哪里。'];

  function coinCentres(step,t,locale){
    const s=26,at=([x,y])=>[42+s*x,253-s*y];
    const diamond=[[4,2],[6,4],[4,6],[2,4]].map(at);
    const corners=[[[0,0],[2,0],[0,2]],[[8,0],[6,0],[8,2]],[[8,8],[6,8],[8,6]],[[0,8],[2,8],[0,6]]].map(v=>v.map(at));
    const frame=[[0,0],[8,0],[8,8],[0,8]].map(at),safe=[[.5,.5],[7.5,.5],[7.5,7.5],[.5,7.5]].map(at);
    const [x,y]=at([.5,7.5]);
    let art=mark('coin-centre-allowed-square',poly(frame,C.blue,'#f5f7fa',1.6)+
      poly(safe,C.teal,'none',1.7)+corners.map(v=>poly(v,C.muted,'#b6c5d6',1.1)).join('')+poly(diamond,C.muted,'#b6c5d6',1.1)+
      circle(at([5.75,6.7]),s/2,C.gold,'#f7e9d3',1.6)+
      label(376,93,'7 × 7 = 49',C.blue,21));
    const clip='<clipPath id="spring-b-coin-centres"><rect x="'+x+'" y="'+y+'" width="'+7*s+'" height="'+7*s+'"/></clipPath>';
    art+=clip;
    if(step>=2)art+=mark('coin-expanded-corners',group(corners.map(v=>poly(v,'#daab71','#e7c99f',s)).join(''),'clip-path="url(#spring-b-coin-centres)"')+
      label(377,137,'3 + 2√2',C.gold,20));
    if(step>=3)art+=mark('coin-expanded-diamond',group(poly(diamond,'#9acbbd','#b7ded2',s),'clip-path="url(#spring-b-coin-centres)"')+
      poly(diamond,C.teal,'#d9eee9',1.5)+label(354,181,'8 + 4√2 +',C.teal,18)+frac(421,176,'π','4',{color:C.teal,size:15}));
    if(step===4)art+=mark('coin-region-probability',frac(378,235,'44 + 24√2 + π','196',{color:C.blue,size:17}));
    return art;
  }
  coinCentres.prompt=['동전의 중심이 움직일 수 있는 안쪽 정사각형과 검은 부분에 닿는 범위를 그려 보자.',
    'Draw the allowed square for the coin centre and expand each black region by the radius.',
    '画出硬币圆心允许的区域，再将各黑色区域向外扩一个半径。'];

  function brickWalls(step,t,locale){
    const piles=[6,2,1],colors=[C.blue,C.teal,C.gold],rowLength=([n,i])=>Array.from({length:n},(_,j)=>
      rect(51+j*32,83+i*51,29,28,{fill:i===0?'#dce9f8':i===1?'#dcefe9':'#f4e8d6',stroke:colors[i],rx:4})).join('');
    let art=mark('brick-starting-walls',piles.map((n,i)=>rowLength([n,i])+label(35,104+i*51,n,colors[i],19)).join('')+
      note(377,82,locale,'길이별로 게임 값 계산','Find a value for each length','按长度求游戏值'));
    if(step>=2)art+=mark('brick-game-value-row',label(376,123,'g(0), …, g(6)',C.blue,17)+
      label(376,154,'0, 1, 2, 3, 1, 4, 3',C.blue,18));
    if(step>=3)art+=mark('brick-xor-rule',label(376,192,'3 XOR 2 XOR 1 = 0',C.teal,18));
    if(step===4)art+=mark('brick-second-player-position',note(376,237,locale,'베스가 두 번째로 이기는 배치','A win for Beth going second','后手贝丝获胜的局面')+
      label(376,265,'(6, 2, 1)',C.gold,20));
    return art;
  }
  brickWalls.prompt=['벽이 하나일 때의 값부터 구해 세 벽의 배치를 비교하자.',
    'Find the values of individual walls before combining the three walls.',
    '先求各面墙的游戏值，再比较三面墙的局面。'];

  function latticeSlopes(step,t,locale){
    const s=6.6,at=([x,y])=>[45+s*x,248-s*y];
    const grid=Array.from({length:30},(_,i)=>segment(at([i+1,0]),at([i+1,30]),C.line,.8)+segment(at([0,i+1]),at([30,i+1]),C.line,.8)).join('');
    const first=at([30,20]),next=at([28,19]),origin=at([0,0]);
    let art=mark('three-column-group',grid+poly([origin,at([30,0]),first],'none','#dceae9')+
      draw(origin,first,step===1?part(t,0,.9):1,C.teal,2.5)+
      label(45,266,'0',C.muted,13)+label(248,266,'30',C.muted,13)+label(32,54,'30',C.muted,13)+
      note(375,86,locale,'가로좌표 세 개씩 묶기','Group three columns at a time','把三列分为一组'));
    if(step>=2)art+=mark('three-hundred-lattice-points',frac(324,128,'2','3',{color:C.teal,size:16})+
      label(395,140,words(locale,'에서 300개','gives 300 points','对应300个点'),C.teal,17));
    if(step>=3)art+=mark('next-lattice-slope',draw(origin,next,step===3?part(t,0,.9):1,C.gold,2.2)+
      dot(...next,4,{fill:C.gold})+label(next[0]+25,next[1]-9,'(28, 19)',C.gold,13)+
      frac(292,187,'19','28',{color:C.gold,size:16})+label(323,195,'−',C.muted,16)+frac(354,187,'2','3',{color:C.teal,size:16})+
      label(384,195,'=',C.muted,16)+frac(418,187,'1','84',{color:C.blue,size:16}));
    if(step===4)art+=mark('lattice-slope-interval',write(378,246,['1 + 84 = 85'],t,{size:22}));
    return art;
  }
  latticeSlopes.prompt=['점이 정확히 300개 포함되는 기울기와 다음 점이 들어오는 기울기를 비교하자.',
    'Compare the slope that includes 300 points with the first slope that adds another point.',
    '比较恰好包含300点的斜率与第一个新增点对应的斜率。'];

  window.GFIELDProcessAMC10B2021=Object.freeze({
    7:tangentCircles,8:spiralRows,9:inverseTransforms,10:pouredVolume,11:brownieGrid,14:parallelChords,
    20:pentagonTriangles,21:paperFold,23:coinCentres,24:brickWalls,25:latticeSlopes
  });
})();
