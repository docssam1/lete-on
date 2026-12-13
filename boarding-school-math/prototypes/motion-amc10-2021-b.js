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
    const tick=(x,y,color)=>segment([x-4,y+4],[x+4,y-4],color,1.8);
    const dimension=(a,b,color)=>segment(a,b,color,1.8)+tick(...a,color)+tick(...b,color);
    const coneCenter=123, coneRim=102, coneTip=190, coneRadius=41;
    const coneLeft=coneCenter-coneRadius, coneRight=coneCenter+coneRadius;
    const cone=mark('cone-outline',
      poly([[coneLeft,coneRim],[coneRight,coneRim],[coneCenter,coneTip]],C.blue,'#dceaf5',2));
    if(step===0)return cone;
    let art=mark('cone-volume-before-pour',cone+
      mark('cone-radius',dimension([coneCenter,coneRim],[coneRight,coneRim],C.blue)+
        label(144,91,'12 cm',C.blue,16))+
      mark('cone-height',segment([64,coneRim],[coneLeft,coneRim],C.line,1.3,'3 3')+
        segment([64,coneTip],[coneCenter,coneTip],C.line,1.3,'3 3')+
        dimension([64,coneRim],[64,coneTip],C.blue)+text(57,151,'18 cm',{color:C.blue,size:16,anchor:'end'})));
    const coneVolume=write(coneCenter,218,[['π × 12² × 18','3']],1,{size:19,color:C.blue});
    if(step<2)return art+mark('cone-volume-calculation',coneVolume);

    const left=287, right=451, middle=(left+right)/2, rim=92, bottom=190, water=169;
    art+=mark('cylinder-volume-after-pour',
      rect(left,water,right-left,bottom-water,{fill:'#d5ebe5'})+
      path([[left,rim],[left,bottom],[right,bottom],[right,rim]],C.teal,2)+
      segment([left,water],[right,water],C.teal,2)+
      mark('cylinder-radius',dimension([middle,bottom],[right,bottom],C.teal)+
        label(408,185,'24 cm',C.teal,16))+
      mark('cylinder-water-depth',dimension([465,water],[465,bottom],C.teal)+
        label(480,184,'h',C.teal,17)))+
      write(221,144,['→'],1,{size:24,color:C.muted})+
      mark('equal-water-volumes',coneVolume+label(221,225,'=',C.ink,22)+
        write(352,218,['π × 24² ×'],1,{size:19})+label(402,224,'h',C.teal,18));
    if(step===3)art+=mark('poured-water-depth',
      label(176,271,'h =',C.teal,19)+
      write(253,266,[['18','3 × 4'],' = ',['3','2'],' = 1.5'],t,{size:20})+
      label(331,271,'cm',C.teal,16));
    return art;
  }
  pouredVolume.base=()=>pouredVolume(0,1);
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


  function integerDistanceFromZero(step,t,locale){
    const pos=n=>240+19*n;
    let art=mark('number-line-boundary-at-three-pi',
      segment([40,181],[440,181],C.line,2)+
      Array.from({length:21},(_,i)=>i-10).map(n=>segment([pos(n),175],[pos(n),187],C.line,1.2)).join('')+
      segment([pos(-3*Math.PI),181],[pos(3*Math.PI),181],C.blue,3)+
      [-3*Math.PI,3*Math.PI].map(n=>circle([pos(n),181],4,C.blue,'white',2)).join('')+
      label(pos(-3*Math.PI),153,'−3π',C.blue,19)+label(pos(3*Math.PI),153,'3π',C.blue,19)+
      label(240,68,'9 < 3π < 10',C.ink,26));
    if(step===2)art+=mark('number-line-integer-count',
      Array.from({length:19},(_,i)=>dot(pos(i-9),181,3.7,{fill:i===9?C.gold:C.teal})).join('')+
      label(pos(-9),211,'−9',C.teal,18)+label(pos(0),211,'0',C.gold,18)+label(pos(9),211,'9',C.teal,18)+
      write(240,267,['9 + 1 + 9 = 19'],t,{size:24}));
    return art;
  }
  integerDistanceFromZero.prompt=['수직선에서 −3π와 3π 사이의 정수를 표시해 보자.',
    'Mark the integers between −3π and 3π.',
    '在数轴上标出 −3π 与 3π 之间的整数。'];

  function signsUnderSquareRoot(step,t,locale){
    let art=mark('radicals-root-of-square-is-absolute',label(240,62,'√(u²) = |u|',C.blue,26)+
      label(136,111,'|3 − 2√3|',C.gold,24)+label(353,111,'|3 + 2√3|',C.teal,24));
    if(step>=2)art+=mark('radicals-compare-squares',
      label(240,162,'12 > 9  ⇒  2√3 > 3',C.ink,24)+
      label(136,209,'2√3 − 3',C.gold,24)+label(353,209,'3 + 2√3',C.teal,24));
    if(step===3)art+=mark('radicals-cancel-constants',write(240,269,['4√3'],t,{size:27}));
    return art;
  }
  signsUnderSquareRoot.prompt=['제곱근을 절댓값으로 바꾸고 각 괄호 안의 부호를 확인하자.',
    'Rewrite the square roots as absolute values and check the signs.',
    '把平方根化为绝对值，再判断绝对值内的符号。'];

  function twoDebateTeams(step,t,locale){
    let art=mark('debate-two-equal-counts',
      note(133,55,locale,'11학년 대표','Junior team members','十一年级队员')+
      note(351,55,locale,'12학년 대표','Senior team members','十二年级队员')+
      frac(133,105,'j','4',{color:C.blue,size:22})+
      label(241,113,'=',C.muted,24)+frac(351,105,'28 − j','10',{color:C.teal,size:22}));
    if(step>=2)art+=mark('debate-clear-denominators',
      label(241,178,'10j = 4(28 − j)',C.blue,23)+label(241,221,'14j = 112',C.teal,22));
    if(step===3)art+=mark('debate-eight-juniors',write(241,273,['j = 8'],t,{size:24}));
    return art;
  }
  twoDebateTeams.prompt=['두 학년에서 토론팀에 들어간 학생 수를 각각 식으로 나타내자.',
    'Write an expression for the number of debate-team members in each grade.',
    '分别列出两个年级参加辩论队的人数。'];

  function shirtPairs(step,t,locale){
    let art=mark('shirts-blue-pairs-first',
      rect(54,75,295,40,{fill:'#e6eef9',stroke:C.blue})+
      label(125,64,words(locale,'파란색 57벌','57 blue shirts','57 件蓝色衬衫'),C.blue,18)+
      segment([291,75],[291,115],C.line,2)+label(181,102,'23 × 2 = 46',C.blue,22)+
      label(321,102,'11',C.blue,22));
    if(step===2)art+=mark('shirts-pair-the-yellow-shirts',
      rect(54,163,295,40,{fill:'#f2e8d7',stroke:C.gold})+
      label(125,152,words(locale,'노란색 75벌','75 yellow shirts','75 件黄色衬衫'),C.gold,18)+
      segment([107,163],[107,203],C.line,2)+label(81,191,'11',C.gold,21)+
      label(223,191,'75 − 11 = 64',C.gold,23)+segment([321,120],[81,154],C.muted,1.6,'4 3')+
      write(241,267,['64 ÷ 2 = 32'],t,{size:24}));
    return art;
  }
  shirtPairs.prompt=['같은 색으로 짝지은 파란 셔츠를 빼고 남은 셔츠를 세어 보자.',
    'Set aside the blue-blue pairs and count the shirts that remain.',
    '先去掉蓝色配蓝色的衬衫，再数剩下的衬衫。'];

  function agesFromProducts(step,t,locale){
    let art=mark('ages-factor-thirty',label(240,62,'30 = 5 × 6',C.blue,26));
    if(step>=2)art+=mark('ages-exclude-repeated-factor',
      label(137,142,'24 = 3 × 8',C.teal,24)+label(345,142,'24 = 4 × 6',C.gold,24)+
      segment([368,132],[399,145],C.gold,2.2)+
      note(345,180,locale,'6이 두 번 나와요','6 would occur twice','6 会重复出现'));
    if(step===3)art+=mark('ages-add-four-values',write(240,250,['5 + 6 + 3 + 8 = 22'],t,{size:24}));
    return art;
  }
  agesFromProducts.prompt=['두 곱의 한 자리 약수 쌍을 찾고, 나이가 겹치는 쌍을 빼자.',
    'Find one-digit factor pairs and exclude the pair that reuses an age.',
    '找出一位数因数对，排除重复使用同一年龄的组合。'];

  function weightedClassAverages(step,t,locale){
    let art=mark('weighted-mean-seven-shares',
      Array.from({length:7},(_,i)=>rect(45+57*i,66,53,46,{
        fill:i<3?'#e3eef9':'#e1f0e9',stroke:i<3?C.blue:C.teal})).join('')+
      label(126,137,'84',C.blue,23)+label(323,137,'70',C.teal,23));
    if(step>=2)art+=mark('weighted-mean-add-weighted-scores',
      label(240,193,'3 × 84 + 4 × 70 = 532',C.ink,24));
    if(step===3)art+=mark('weighted-mean-divide-by-seven',write(240,266,['532 ÷ 7 = 76'],t,{size:24}));
    return art;
  }
  weightedClassAverages.prompt=['인원 비에 맞춰 두 반의 평균에 각각 얼마를 곱할지 정해 보자.',
    'Use the class-size ratio to weight each mean.',
    '按两班人数之比给两个平均分加权。'];

  function oddAndEvenDivisors(step,t,locale){
    let art=mark('divisors-three-factors-of-two',label(240,62,'N = 34² × 63 × 270',C.ink,24)+
      label(240,108,'N = 2³M',C.blue,25)+note(349,109,locale,'M은 홀수','M is odd','M 是奇数'));
    if(step>=2)art+=mark('divisors-group-by-odd-part',
      label(82,183,'d',C.blue,27)+label(185,183,'2d',C.gold,25)+
      label(292,183,'4d',C.gold,25)+label(398,183,'8d',C.gold,25)+
      segment([145,196],[435,196],C.gold,2)+label(290,223,'14d',C.gold,23));
    if(step===3)art+=mark('divisors-ratio-of-sums',write(240,274,['1 : 14'],t,{size:26}));
    return art;
  }
  oddAndEvenDivisors.prompt=['홀수 약수 d마다 d의 2배, 4배, 8배를 묶어 보자.',
    'Group each odd divisor with its doubles, quadruples and eightfold multiples.',
    '把每个奇数约数与它的2倍、4倍和8倍分在一组。'];

  function twoNumeralBases(step,t,locale){
    let art=mark('two-bases-expand-variable-digit',label(240,59,'3n² + 2n + d = 263',C.ink,24)+
      label(240,103,'0 ≤ d ≤ 5',C.blue,23));
    if(step>=2)art+=mark('two-bases-test-adjacent-values',
      [208,261,320].map((value,i)=>label(113+i*128,151,'n = '+(8+i),C.muted,17)+
        label(113+i*128,184,String(value),i===1?C.teal:C.blue,23)).join(''));
    if(step===3)art+=mark('two-bases-confirm-and-add',
      label(241,226,'324₉ = 1121₆ = 265',C.blue,22)+write(241,275,['9 + 2 = 11'],t,{size:23}));
    return art;
  }
  twoNumeralBases.prompt=['두 진법에서 각 자리의 값을 풀어 쓰고, 숫자 d의 범위를 적용하자.',
    'Expand the place values in both bases and use the allowed range for d.',
    '在两个进制中展开各个位值，再利用数字 d 的取值范围。'];

  function repeatedReciprocalSquares(step,t,locale){
    let art=mark('reciprocals-square-once',
      label(121,64,'x +',C.ink,23)+frac(191,57,'1','x',{color:C.blue,size:21})+label(274,64,'= √5',C.ink,23)+
      label(108,124,'x² +',C.ink,23)+frac(190,117,'1','x²',{color:C.blue,size:21})+label(309,124,'= 5 − 2 = 3',C.teal,22));
    if(step>=2)art+=mark('reciprocals-square-twice',
      label(108,187,'x⁴ +',C.ink,23)+frac(190,180,'1','x⁴',{color:C.blue,size:21})+label(309,187,'= 9 − 2 = 7',C.teal,22));
    if(step===3)art+=mark('reciprocals-zero-factor',write(240,265,['x⁷(7 − 7) = 0'],t,{size:25}));
    return art;
  }
  repeatedReciprocalSquares.prompt=['역수와의 합을 제곱할 때 생기는 가운데 항을 확인해 보자.',
    'Track the middle term when squaring a reciprocal sum.',
    '观察将一个数与其倒数之和平方时的中间项。'];

  function increasingMultiplesOfFifteen(step,t,locale){
    let art=mark('uphill-last-digit-five',
      note(153,62,locale,'끝자리 후보','Last-digit candidates','末位数字的候选')+
      label(341,63,'0, 5',C.gold,24)+segment([317,62],[330,62],C.gold,2.5)+
      label(340,101,'… 5',C.teal,23));
    if(step>=2)art+=mark('uphill-digit-sum-condition',
      label(156,139,'{1, 2, 3, 4}',C.blue,22)+label(349,139,'s ≡ 1 (mod 3)',C.ink,20));
    if(step>=3)art+=mark('uphill-valid-subsets',
      label(114,194,'{1}, {4}',C.blue,20)+label(344,194,'{1, 3}, {3, 4}',C.blue,20)+
      label(114,224,'{1, 2, 4}',C.teal,20)+label(344,224,'{1, 2, 3, 4}',C.teal,20));
    if(step===4)art+=mark('uphill-six-numbers',
      label(240,271,'15, 45, 135, 345, 1245, 12345',C.teal,21));
    return art;
  }
  increasingMultiplesOfFifteen.prompt=['끝자리를 5로 놓고, 앞자리 숫자 합이 만족해야 할 조건을 찾아보자.',
    'Fix the last digit at 5, then find the condition on the sum of the earlier digits.',
    '固定末位为5，再找出前面各位数字之和须满足的条件。'];

  function cardGameScores(step,t,locale){
    const cards=(x,y,ns,color)=>ns.map((n,i)=>rect(x+44*i,y,39,39,{fill:'#edf3f7',stroke:color})+
      label(x+44*i+20,y+26,String(n),color,22)).join('');
    let art=mark('cards-oscar-score-four',label(108,71,'Oscar: 4',C.blue,22)+cards(287,46,[1,3],C.blue));
    if(step>=2)art+=mark('cards-aditi-score-seven',label(108,137,'Aditi: 7',C.gold,22)+cards(287,112,[2,5],C.gold));
    if(step===3)art+=mark('cards-ravon-score-eleven',label(108,203,'Ravon: 11',C.teal,22)+
      cards(287,178,[4,7],C.teal)+note(261,263,locale,'Ravon은 4를 받았어요','Ravon received card 4','Ravon 拿到了数字4'));
    return art;
  }
  cardGameScores.prompt=['점수가 가장 작은 학생부터 가능한 두 카드를 정해 보자.',
    'Assign the possible card pair for the lowest score first.',
    '从得分最低的人开始确定可能的两张牌。'];

  function distinctEvenDieFaces(step,t,locale){
    const discs=(y,faces)=>faces.map((n,i)=>circle([77+i*47,y],15,n%2?C.gold:C.blue,n%2?'#f5e8d3':'#e4f0f8',1.7)+
      label(77+i*47,y+6,String(n),n%2?C.gold:C.blue,17)).join('');
    let art=mark('die-first-even-face',discs(60,[2,4,6,1,3,5])+frac(398,59,'3','6',{color:C.blue,size:20}));
    if(step>=2)art+=mark('die-ignore-one-even-repeat',discs(124,[4,6,1,3,5])+frac(398,123,'2','5',{color:C.blue,size:20}));
    if(step>=3)art+=mark('die-ignore-two-even-repeats',discs(187,[6,1,3,5])+frac(398,186,'1','4',{color:C.blue,size:20}));
    if(step===4)art+=mark('die-product-for-all-even-faces',
      frac(72,252,'3','6',{color:C.blue,size:19})+label(124,260,'×',C.muted,18)+
      frac(177,252,'2','5',{color:C.blue,size:19})+label(228,260,'×',C.muted,18)+
      frac(280,252,'1','4',{color:C.blue,size:19})+label(334,260,'=',C.muted,18)+
      write(396,251,[['1','20']],t,{size:23}));
    return art;
  }
  distinctEvenDieFaces.prompt=['이미 본 짝수를 제외하고, 아직 보지 못한 짝수가 홀수보다 먼저 나올 확률을 구하자.',
    'Ignore the even faces already seen and count when a new even face comes before an odd one.',
    '忽略已出现的偶数，求一个新偶数先于任一奇数出现的概率。'];

  function meanWithoutExtremes(step,t,locale){
    let art=mark('extremes-centre-sum',
      rect(162,52,160,54,{fill:'#e4f1f7',stroke:C.blue})+label(240,87,'35m',C.blue,25)+
      note(240,132,locale,'가운데 m개 수의 합','Sum of the middle m values','中间 m 个数之和'));
    if(step>=2)art+=mark('extremes-restore-one-at-a-time',
      label(93,84,'32 − 3m',C.gold,21)+label(388,84,'40 + 5m',C.teal,21));
    if(step>=3)art+=mark('extremes-use-the-range',label(240,184,'8 + 8m = 72',C.blue,23)+
      label(240,222,'m = 8',C.teal,22));
    if(step===4)art+=mark('extremes-overall-mean',
      frac(177,261,'35 × 8 + 8 + 80','10',{color:C.blue,size:18})+write(358,265,['= 36.8'],t,{size:23}));
    return art;
  }
  meanWithoutExtremes.prompt=['가운데 수들의 합에 최솟값과 최댓값을 한 번에 하나씩 더해 보자.',
    'Restore the smallest and largest values one at a time to the middle sum.',
    '将最小值和最大值分别加回中间各数的和。'];

  function threeColoursMatching(step,t,locale){
    const palette=['#ba615e','#517fa8','#c59c46','#f5f4f0','#4e947e'];
    const boxes=(y,order)=>order.map((index,i)=>rect(114+52*i,y,42,32,{fill:palette[index],stroke:C.line})).join('');
    let art=mark('boxes-fix-first-arrangement',
      label(61,62,'Ang',C.ink,18)+boxes(39,[0,1,2,3,4])+label(409,62,'5!²',C.blue,24));
    if(step>=2)art+=mark('boxes-k-matching-positions',
      rect(109,34,52,121,{fill:'none',stroke:C.gold,width:2})+
      label(61,102,'Ben',C.ink,17)+boxes(79,[0,4,2,1,3])+
      label(61,142,'Jasmin',C.ink,16)+boxes(119,[0,3,1,4,2])+
      label(408,118,'((5 − k)!)²',C.gold,20));
    if(step>=3)art+=mark('boxes-overlap-correction',
      label(241,195,'5 × 24² − 10 × 6² + 10 × 2² − 5 + 1',C.ink,18));
    if(step===4)art+=mark('boxes-exact-probability',
      frac(123,259,'2556','14400',{color:C.blue,size:17})+label(180,265,'=',C.muted,19)+
      frac(226,259,'71','400',{color:C.teal,size:18})+write(369,265,['71 + 400 = 471'],t,{size:18}));
    return art;
  }
  threeColoursMatching.prompt=['한 사람의 배치를 고정하고, 여러 상자에서 색이 일치하는 경우가 겹치는지 살펴보자.',
    'Fix one arrangement and correct for overlapping events across the boxes.',
    '固定一人的摆法，再修正多个盒子颜色相同所造成的重复计数。'];

  window.GFIELDProcessAMC10B2021=Object.freeze({
    1:integerDistanceFromZero,2:signsUnderSquareRoot,3:twoDebateTeams,4:shirtPairs,
    5:agesFromProducts,6:weightedClassAverages,7:tangentCircles,8:spiralRows,9:inverseTransforms,
    10:pouredVolume,11:brownieGrid,12:oddAndEvenDivisors,13:twoNumeralBases,14:parallelChords,
    15:repeatedReciprocalSquares,16:increasingMultiplesOfFifteen,17:cardGameScores,18:distinctEvenDieFaces,
    19:meanWithoutExtremes,20:pentagonTriangles,21:paperFold,22:threeColoursMatching,
    23:coinCentres,24:brickWalls,25:latticeSlopes
  });
})();
