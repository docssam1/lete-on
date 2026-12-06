(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const interpolate=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color,width=3)=>segment(a,interpolate(a,b,t),color,width);
  const active=(step,n,t)=>step===n?part(t,0,.8):1;
  const shape=(type,points,stroke,fill,width)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,stroke,fill='none',width=2)=>shape('polygon',points,stroke,fill,width);
  const path=(points,stroke,width=2)=>shape('polyline',points,stroke,'none',width);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,a,b)=>Array.from({length:25},(_,i)=>polar(o,r,mix(a,b,i/24)));
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);

  function absoluteQuadratic(step,t){
    const at=([x,y])=>[143+36*(x-6),184-17*y];
    let art=segment(at([2.8,0]),at([9.2,0]),C.muted,1.3)+
      segment(at([6,-3]),at([6,7]),C.line,1.3,'4 4')+
      path(Array.from({length:65},(_,i)=>{
        const x=3+i/32*3;
        return at([x,(x-6)**2-2]);
      }),C.blue,2.8);
    art+=mark('quadratic-vertex',vertex(at([6,-2]),'(6, −2)',34,24,C.blue)+label(384,91,'y = (x − 6)² − 2',C.blue,21));
    if(step>=2)art+=mark('quadratic-levels',[2,-2].map(y=>draw(at([3,y]),at([9,y]),active(step,2,t),C.gold,1.7)+label(265,at([9,y])[1]+5,String(y).replace('-','−'),C.gold,15)).join('')+
      [4,6,8].map(x=>{const y=(x-6)**2-2;return dot(...at([x,y]),4,{fill:C.teal})+label(at([x,0])[0],208,String(x),C.teal,16);}).join('')+
      label(384,157,'y = 2  ·  y = −2',C.gold,20));
    if(step===3)art+=mark('quadratic-root-sum',write(384,229,['4 + 6 + 8 = 18'],t,{size:23}));
    return art;
  }
  absoluteQuadratic.prompt=['완전제곱식으로 바꾸고, 포물선과 두 가로선의 교점을 찾아보자.','Complete the square, then find the intersections with the two horizontal lines.','先配方，再找抛物线与两条水平线的交点。'];

  function stackedCubes(step,t){
    const base=258,unit=7.4,mid=144;
    let y=base,art='';
    for(let side=7;side>=1;side--){
      const size=unit*side;
      y-=size;
      art+=rect(mid-size/2,y,size,size,{fill:side%2?'#eaf0f7':'#d9e7f4',stroke:C.blue});
      art+=label(mid,y+size/2+4,String(side),C.blue,Math.min(15,size*.65));
      if(step>=2){
        const next=unit*(side-1);
        const amount=active(step,2,t);
        art+=draw([mid-size/2,y],[mid-next/2,y],amount,C.gold,3)+draw([mid+size/2,y],[mid+next/2,y],amount,C.gold,3);
      }
    }
    const sideSum=mark('cube-side-areas',label(355,94,'4 × (1² + ⋯ + 7²) = 560',C.blue,19));
    const horizontal=step>=2?mark('cube-horizontal-areas',art+segment([mid-7*unit/2,base],[mid+7*unit/2,base],C.teal,3)+
      label(355,149,'(7² − 6²) + ⋯ + 1²',C.gold,18)+label(355,183,'7² + 7² = 98',C.teal,21)):art;
    return sideSum+horizontal+(step===3?mark('cube-surface-total',write(355,243,['560 + 98 = 658'],t,{size:22})):'');
  }
  stackedCubes.prompt=['옆면의 넓이를 먼저 구하고, 위와 아래에서 보이는 부분을 따로 더해 보자.','Count the side faces, then add the exposed areas seen from above and below.','先算侧面面积，再分别加上从顶部和底部看见的面积。'];

  function medianLengths(step,t){
    const [a,m,c,p,d,e,f]=[[145,39],[76,246],[214,246],[145,177],[179.5,142.5],[110.5,142.5],[145,246]];
    let art=poly([a,m,c],C.blue,'#edf3f9')+segment(m,d,C.muted,1.6)+segment(c,e,C.muted,1.6);
    if(step>=2)art+=mark('centroid-right-triangle',poly([m,p,c],C.teal,'#d9eee9')+
      path([[135,187],[145,197],[155,187]],C.teal,1.9)+label(377,153,'8 × 8 ÷ 2 = 32',C.teal,21));
    art+=mark('centroid-two-median-parts',draw(m,p,active(step,1,t),C.gold,3)+draw(c,p,active(step,1,t),C.gold,3)+
      label(377,91,'MP = CP = 8',C.gold,21));
    if(step===3)art+=mark('centroid-height-ratio',draw(a,f,active(step,3,t),C.blue,2.5)+
      label(377,198,'AP : PF = 2 : 1',C.blue,19)+write(377,242,['3 × 32 = 96'],t,{size:22})+vertex(f,'F',0,19));
    return art+vertex(a,'A',0,-12)+vertex(m,'M',-13,19)+vertex(c,'C',14,19)+vertex(p,'P',13,-5,C.teal);
  }
  medianLengths.prompt=['두 중선 위의 무게중심 P를 표시한 뒤 삼각형 MPC와 AMC의 높이를 비교해 보자.','Mark centroid P on the medians, then compare the heights of MPC and AMC.','在两条中线上标出重心 P，再比较三角形 MPC 与 AMC 的高。'];

  function frogJumps(step,t,locale){
    const at=([x,y])=>[47+x*49,250-y*49];
    const start=at([1,2]),points=[[0,2],[2,2],[1,1],[1,3]].map(at);
    let art=rect(47,54,196,196,{fill:'#f6f9fb',stroke:C.blue,width:2});
    for(let i=1;i<4;i++)art+=segment(at([i,0]),at([i,4]),C.line,1)+segment(at([0,i]),at([4,i]),C.line,1);
    art+=mark('frog-square-diagonals',draw(at([0,0]),at([4,4]),active(step,1,t),C.blue,1.9)+
      draw(at([0,4]),at([4,0]),active(step,1,t),C.blue,1.9)+
      label(374,77,['대각선 위에서 출발','Start on a diagonal','从对角线出发'][locale],C.blue,17)+frac(374,120,1,2,{color:C.blue}));
    if(step>=2)art+=mark('frog-four-first-moves',points.map((p,i)=>draw(start,p,active(step,2,t),i?C.teal:C.gold,3)+
      dot(...p,5,{fill:i?C.teal:C.gold})).join('')+label(374,167,['왼쪽은 곧바로 세로변','Left reaches a vertical side','向左立即到达竖边'][locale],C.gold,16));
    if(step===3)art+=mark('frog-weighted-probability',frac(300,233,1,4,{color:C.teal,size:17})+label(327,239,'+',C.teal)+
      frac(354,233,3,4,{color:C.teal,size:17})+label(382,239,'×',C.teal)+
      frac(409,233,1,2,{color:C.teal,size:17})+label(436,239,'=',C.teal)+
      frac(463,233,5,8,{color:C.teal,size:17}));
    return art+vertex(start,'(1, 2)',3,-12,C.ink);
  }
  frogJumps.prompt=['대각선 위에서 출발할 때와 왼쪽으로 바로 세로변에 닿을 때를 나누어 보자.','Compare a start on a diagonal with the first jump directly to a vertical side.','区分从对角线出发的情况和第一跳直接到达竖边的情况。'];

  function quarterCircles(step,t){
    const corners=[[61,66],[225,66],[225,230],[61,230]];
    const r=164*(step===3?mix(.5,1/Math.sqrt(2*Math.PI),active(step,3,t)):.5);
    let art=mark('lattice-unit-cell',rect(61,66,164,164,{fill:'#f2f6fa',stroke:C.blue,width:2})+
      label(143,252,'1',C.blue,16)+label(42,156,'1',C.blue,16)+label(376,91,'1 × 1',C.blue,21));
    if(step>=2)art+=mark('lattice-four-sectors',corners.map((p,i)=>poly([p,...arc(p,r,270-i*90,270-i*90+90)],C.teal,'#d9eee9',1.6)).join('')+
      label(379,157,'4 × ¼πd² = πd²',C.teal,21));
    if(step===3)art+=mark('lattice-half-area',label(379,213,'πd² = ½',C.gold,19)+label(379,250,'d ≈ 0.399',C.gold,21));
    return art+corners.map(p=>dot(...p,4,{fill:C.blue})).join('');
  }
  quarterCircles.prompt=['한 칸에서 네 꼭짓점까지 같은 거리 안에 있는 부분을 찾아보자.','In one cell, mark the regions within the same distance of the four corners.','在一个方格内标出距四个顶点不超过同一距离的区域。'];

  function facesAndRings(step,t,locale){
    const ring=(y)=>Array.from({length:5},(_,i)=>[48+48*i,y]);
    const upper=ring(109),lower=ring(200);
    const cycle=(r,offset)=>path(r,C.blue,2)+path([r[0],[r[0][0],r[0][1]+offset],[r[4][0],r[4][1]+offset],r[4]],C.blue,1.6);
    let art=mark('dodecahedron-five-entry-faces',cycle(upper,-25)+cycle(lower,25)+
      label(144,48,['위쪽 고리','Upper ring','上环'][locale],C.blue,17)+label(144,261,['아래쪽 고리','Lower ring','下环'][locale],C.blue,17)+label(379,83,['첫 면 5가지','5 entry faces','5 个入口面'][locale],C.blue,19));
    if(step>=2)art+=mark('dodecahedron-ring-path',path(upper.slice(0,3),C.teal,4)+
      label(379,133,'1 + 2 × 4 = 9',C.teal,20));
    if(step>=3)art+=mark('dodecahedron-two-downlinks',[1,2].map(i=>draw(upper[2],lower[i],active(step,3,t),C.gold,2.8)).join('')+
      label(379,179,['아래층 진입 2가지','2 downward choices','2 个向下的选择'][locale],C.gold,18));
    if(step===4)art+=mark('dodecahedron-path-count',write(379,237,['5 × 9 × 2 × 9 = 810'],t,{size:19}));
    return art+[...upper,...lower].map(p=>dot(...p,4.8,{fill:C.blue})).join('');
  }
  facesAndRings.prompt=['오각형 면 하나를 점 하나로 나타내고, 고리 안의 이동과 아래층으로 내려가는 이동을 나누어 보자.','Use one point for each face and separate movement around a ring from the move down.','每个点表示一个面，把沿环移动和向下换环分开数。'];

  function rightAngleCircle(step,t){
    const at=([x,y])=>[82+6*x,230-6*y];
    const [a,b,c,d,e,other]=[[0,0],[2,-6],[20,0],[20,30],[5,0],[10,10]].map(at);
    let art=mark('quad-coordinate-model',poly([a,b,c,d],C.blue,'#edf3f9')+segment(a,c,C.muted,1.5)+
      draw(b,d,active(step,1,t),C.gold,2.2)+label(372,80,'BD: y = 2(x − 5)',C.gold,20));
    if(step>=2){
      const along=(vertex)=>interpolate(b,vertex,10/Math.hypot(vertex[0]-b[0],vertex[1]-b[1]));
      const u=along(a),v=along(c);
      art+=mark('quad-right-angle-circle',path(arc(at([10,0]),60,0,180).concat(arc(at([10,0]),60,180,360)),C.teal,1.8)+
        path([u,[u[0]+v[0]-b[0],u[1]+v[1]-b[1]],v],C.teal,1.5)+
        vertex(other,'(10, 10)',34,-7,C.muted)+label(372,134,'(x − 10)² + y² = 100',C.teal,18));
    }
    if(step>=3)art+=mark('quad-valid-intersection',dot(...b,6,{fill:'#d9eeea',stroke:C.teal,width:2})+label(372,177,'B = (2, −6)',C.teal,21));
    if(step===4)art+=mark('quad-two-areas',segment(c,d,C.teal,3)+draw(b,at([2,0]),active(step,4,t),C.teal,2.4)+
      write(372,232,['20 × 36 ÷ 2 = 360'],t,{size:20}));
    return art+vertex(a,'A',-12,-6)+vertex(b,'B',-10,13)+vertex(c,'C',10,5)+vertex(d,'D',10,-5)+vertex(e,'E',0,-11);
  }
  rightAngleCircle.prompt=['직각 ABC가 만드는 원을 그리고, 직선 BD와 만나는 두 점 중 알맞은 점을 고르자.','Draw the circle determined by right angle ABC and choose the valid intersection with BD.','画出由直角 ABC 确定的圆，再从它与 BD 的两个交点中选出符合条件的一点。'];

  function transformations(step,t,locale){
    const o=[142,153],triangle=[o,[238,153],[142,81]];
    const reflected=(p)=>[2*o[0]-p[0],p[1]];
    const halfTurn=(p)=>[2*o[0]-p[0],2*o[1]-p[1]];
    let art=segment([33,o[1]],[255,o[1]],C.muted,1.25)+segment([o[0],30],[o[0],272],C.muted,1.25)+
      mark('transformation-scalene-triangle',poly(triangle,C.blue,'#dfebf6')+vertex(triangle[0],'A',11,12,C.blue)+
      label(381,78,['세 꼭짓점이 제자리로','All three vertices return','三个顶点各自回到原位'][locale],C.blue,18));
    if(step>=2)art+=mark('transformation-three-rotations',poly(triangle.map(halfTurn),C.teal,'#d9eeea')+
      label(381,128,'90° + 90° + 180°',C.teal,20)+label(381,154,'3 × 3 − 3 = 6',C.teal,17));
    if(step>=3)art+=mark('transformation-two-reflections',poly(triangle.map(reflected),C.gold,'#f6e7d7')+dot(...o,4,{fill:C.gold})+
      label(381,194,['두 축의 대칭 → 180°','Two reflections → 180°','两次轴反射 → 180°'][locale],C.gold,18));
    if(step===4)art+=mark('transformation-count',write(381,251,['6 + 2 × 3 = 12'],t,{size:21}));
    return art;
  }
  transformations.prompt=['세 번 모두 회전하는 경우와 두 축에 대하여 한 번씩 대칭이동하는 경우를 비교해 보자.','Compare three rotations with one reflection in each of the two axes.','比较三次旋转与分别沿两条轴各反射一次的情况。'];

  function diceRerolls(step,t,locale){
    const heading=(y,texts)=>label(126,y,texts[locale],C.ink,17);
    const options=[
      ['한 개 다시 굴리기','Roll one again','重掷一颗'],
      ['두 개 다시 굴리기','Roll two again','重掷两颗'],
      ['세 개 다시 굴리기','Roll all three again','重掷三颗']
    ];
    let art=mark('dice-one-versus-two',options.slice(0,2).map((texts,i)=>rect(31,59+i*55,230,48,{fill:'#f2f6fa',stroke:C.line,rx:6})+
      heading(89+i*55,texts)+(i?label(204,143,'≤',C.blue,15)+frac(230,138,5,36,{color:C.blue,size:13}):frac(230,83,1,6,{color:C.blue,size:13}))).join(''));
    if(step>=2)art+=mark('dice-three-reroll-baseline',rect(31,169,230,48,{fill:'#f2f6fa',stroke:C.line,rx:6})+heading(199,options[2])+frac(230,193,15,216,{color:C.blue,size:13})+
      label(377,89,['남기는 눈','Die kept','保留的点数'][locale],C.teal,17)+label(377,122,'u = 1, 2, 3',C.teal,20));
    if(step>=3)art+=mark('dice-initial-roll-counts',label(377,161,'3 + 12 + 27 = 42',C.gold,20));
    if(step===4)art+=mark('dice-reroll-result',frac(343,232,42,216,{color:C.teal})+label(380,238,'=',C.teal,19)+frac(420,232,7,36,{color:C.teal}));
    return art;
  }
  diceRerolls.prompt=['한 개를 다시 굴려 이길 수 있는 경우를 먼저 찾고, 나머지는 두 개와 세 개의 성공 확률을 비교해 보자.','Check when rolling one die again can win, then compare rolling two and three again.','先找出重掷一颗骰子就能获胜的情况，再比较重掷两颗和三颗的成功概率。'];

  window.GFIELDProcessAMC10A2020=Object.freeze({
    5:absoluteQuadratic,10:stackedCubes,12:medianLengths,13:frogJumps,16:quarterCircles,
    19:facesAndRings,20:rightAngleCircle,23:transformations,25:diceRerolls
  });
})();
