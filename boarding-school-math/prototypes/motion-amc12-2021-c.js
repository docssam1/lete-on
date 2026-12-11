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

  function concentricChord(step,t,locale){
    const u=6.1,o=[155,149],a=4*Math.sqrt(6),d=Math.sqrt(19*19-a*a),pos=([x,y])=>[o[0]+u*x,o[1]-u*y];
    const mid=pos([0,d]),outer=pos([a,d]),inner=pos([a/2,d]);
    let art=circle(o,19*u,C.blue,'#eff5fa',2)+circle(o,17*u,C.muted,'#e1edf7',1.65)+
      vertex(o,'O',-12,19)+segment(pos([-a,d]),outer,C.blue,2.6)+segment(pos([-a/2,d]),inner,C.teal,3)+
      segment(o,mid,C.muted,1.7,'4 4')+dot(...mid,3.3,{fill:C.ink});
    art+=mark('concentric-common-midpoint',label(105,39,'u',C.blue,16)+frac(170,38,'u','2',{color:C.teal,size:15})+
      note(374,102,locale,'같은 수선의 발','Common midpoint','共同的垂足'));
    if(step>=2)art+=mark('concentric-two-right-triangles',draw(o,outer,step===2?part(t,0,.77):1,C.blue)+
      draw(o,inner,step===2?part(t,0,.77):1,C.teal)+label(207,94,'19',C.blue,17)+label(142,94,'17',C.teal,16)+
      label(373,147,'u² + d² = 19²',C.blue,20)+label(374,182,'(u ÷ 2)² + d² = 17²',C.teal,18));
    if(step===3)art+=mark('outer-concentric-chord',write(374,236,['2 × 4√6 = 8√6'],t,{size:21}));
    return art;
  }
  concentricChord.prompt=['공통 중심에서 현에 수선을 내려 두 직각삼각형을 만들어 보자.',
    'Drop the common perpendicular to form two right triangles.',
    '从共同圆心向弦作垂线，得到两个直角三角形。'];

  function slopeBisector(step,t,locale){
    const o=[68,246],u=163,at=([x,y])=>[o[0]+u*x,o[1]-u*y];
    const p=at([1/Math.sqrt(2),1/Math.sqrt(2)]),q=at([1/Math.sqrt(10),3/Math.sqrt(10)]),m=blend(p,q,.5);
    let art=segment(o,[278,o[1]],C.line,1.4)+segment(o,[o[0],37],C.line,1.4)+
      segment(o,at([1.1,1.1]),C.blue,2.3)+segment(o,at([.423,1.269]),C.gold,2.3)+
      vertex(o,'O',-12,20)+vertex(p,'P',13,-6,C.blue)+vertex(q,'Q',-13,-3,C.gold)+
      label(231,107,'y = x',C.blue,17)+label(117,49,'y = 3x',C.gold,17);
    art+=mark('unit-points-on-rays',arc(o,u,45,71.56505118,C.muted)+
      note(379,111,locale,'OP와 OQ의 길이가 같아요','OP and OQ are equal','OP 和 OQ 等长'));
    if(step>=2)art+=mark('angle-bisector-midpoint',segment(p,q,C.line,1.7,'4 4')+vertex(m,'M',13,9,C.teal)+
      draw(o,m,step===2?part(t,0,.84):1,C.teal)+note(376,157,locale,'PQ의 중점을 지나가요','Passes through the midpoint','经过 PQ 的中点'));
    if(step===3)art+=mark('angle-bisector-slope',label(319,214,'k =',C.teal,22)+frac(392,205,'1 + √5','2',{color:C.teal,size:22}));
    return art;
  }
  slopeBisector.prompt=['원점에서 같은 거리의 점을 잡고, 중점을 지나도록 각을 나누어 보자.',
    'Choose equally distant points and use their midpoint to bisect the angle.',
    '选取到原点等距的点，再用中点平分这个角。'];

  function concaveHexagon(step,t,locale){
    const o=[151,157],s=113,tip=s*(Math.cos(Math.PI/12)+Math.sin(Math.PI/12)/Math.sqrt(3));
    const inner=2*s*Math.sin(Math.PI/12)/Math.sqrt(3);
    const points=Array.from({length:6},(_,i)=>polar(o,i%2?inner:tip,90+i*60));
    let art=poly(points,C.blue,'#e9f2fa');
    const outer=[0,2,4].map(i=>[points[i],points[(i+1)%6],points[(i+5)%6]]);
    art+=mark('three-isosceles-pieces',outer.map((p,i)=>group(poly(p,C.gold,'#f3e5cf'),
      'opacity="'+(step===1?part(t,.12*i,.46+.19*i):1)+'"')).join('')+
      arc(points[0],34,255,285,C.gold)+label(153,79,'30°',C.gold,16)+
      note(372,101,locale,'바깥 이등변삼각형 세 개','Three outer isosceles triangles','三个外侧等腰三角形')+
      frac(371,132,'s²','4',{color:C.gold,size:17}));
    points.forEach((p,i)=>{art+=vertex(p,'ABCDEF'[i],(p[0]-o[0])*.125,(p[1]-o[1])*.12+(i===0?-1:7));});
    if(step>=2)art+=mark('inner-equilateral-hexagon-piece',poly([points[1],points[3],points[5]],C.teal,'#d9eee8')+
      label(368,175,'a² = (2 − √3)s²',C.teal,20));
    if(step>=3)art+=mark('concave-hexagon-area',frac(347,214,'√3s²','2',{color:C.teal,size:20})+
      label(416,221,'= 6√3',C.teal,20));
    if(step===4)art+=mark('concave-hexagon-perimeter',write(378,263,['6 × 2√3 = 12√3'],t,{size:19}));
    return art;
  }
  concaveHexagon.prompt=['오목한 세 꼭짓점을 이어 안쪽과 바깥쪽 조각으로 나누어 보자.',
    'Join the three inward vertices to separate the inner and outer triangles.',
    '连接三个凹顶点，把图形分成内外几个三角形。'];

  function trapezoidHeights(step,t,locale){
    const h=Math.sqrt(63/5),at=([x,y])=>[263-33*x,143+33*y];
    const A=at([0,0]),X=at([3,0]),Y=at([4,0]),C1=at([6,0]),D=at([3,h]),B=at([4,-2*h/3]);
    const rightAngles=path([X,[X[0]+9,X[1]],[X[0]+9,X[1]+9],[X[0],X[1]+9]],C.gold,1.35)+
      path([Y,[Y[0]-9,Y[1]],[Y[0]-9,Y[1]-9],[Y[0],Y[1]-9]],C.teal,1.35);
    let art=poly([A,B,C1,D],C.blue,'#e9f2fa')+
      [[A,'A',13,5],[B,'B',1,-12],[C1,'C',-14,4],[D,'D',1,20],[X,'X',8,-12],[Y,'Y',-8,22]].map(([p,letter,dx,dy])=>vertex(p,letter,dx,dy)).join('');
    art+=mark('trapezoid-diagonal-axis',segment(A,C1,C.ink,1.75)+draw(X,D,step===1?part(t,0,.78):1,C.gold)+
      draw(Y,B,step===1?part(t,0,.78):1,C.teal)+rightAngles+label(208,166,'3',C.muted,15)+label(148,133,'1',C.muted,15)+
      label(95,166,'2',C.muted,15)+label(383,91,'D(3, d), B(4, b)',C.ink,19));
    if(step>=2)art+=mark('trapezoid-parallel-slopes',label(383,136,'3b = −2d',C.gold,21)+
      note(381,163,locale,'평행한 두 변의 기울기','Slopes of the parallel sides','两条平行边的斜率'));
    if(step>=3)art+=mark('trapezoid-leg-equality',label(381,200,'16 + b² = 9 + d²',C.blue,19));
    if(step===4)art+=mark('trapezoid-area-heights',poly([A,B,C1],C.teal,'#d9eee8')+poly([A,C1,D],C.gold,'#f5e6d0')+
      [[A,'A',13,5],[B,'B',1,-12],[C1,'C',-14,4],[D,'D',1,20],[X,'X',8,-12],[Y,'Y',-8,22]].map(([p,letter,dx,dy])=>vertex(p,letter,dx,dy)).join('')+
      segment(X,D,C.gold,2,'4 4')+segment(Y,B,C.teal,2,'4 4')+rightAngles+
      label(346,246,'5|d| =',C.ink,20)+write(417,241,['3√35'],t,{size:19}));
    return art;
  }
  trapezoidHeights.prompt=['AC를 기준으로 위아래 높이를 구해 사다리꼴의 넓이를 더해 보자.',
    'Find the heights on both sides of AC, then add the triangle areas.',
    '以 AC 为共同底边，分别求上下两个三角形的高和面积。'];

  function ticTacToeCount(step,t,locale){
    const x=71,y=54,u=56,at=(cell)=>[x+u*(cell%3),y+u*Math.floor(cell/3)];
    const os=step>=3&&t>.56?[0,4,8]:[0,1,2];
    const invalid=step===2?[3,4,5]:[];
    let art='';
    for(let i=0;i<9;i++){
      const o=os.includes(i),bad=invalid.includes(i),[a,b]=at(i);
      art+=rect(a,b,u,u,{fill:o?'#d9eee8':bad?'#f5e6d0':'#f7f9fb',stroke:C.line,width:1.5});
      if(o)art+=circle([a+u/2,b+u/2],13,C.teal,'none',3);
      if(bad)art+=segment([a+19,b+19],[a+37,b+37],C.gold,2.5)+segment([a+19,b+37],[a+37,b+19],C.gold,2.5);
    }
    if(step===1)art+=mark('tic-tac-toe-eight-winning-lines',note(368,127,locale,'O가 완성할 수 있는 줄','Winning lines for O','O 的八条获胜线')+label(371,168,'3 + 3 + 2 = 8',C.teal,23));
    if(step===2)art+=mark('tic-tac-toe-exclude-earlier-x',note(369,125,locale,'X가 먼저 줄을 완성하면 제외','Exclude an earlier X win','排除 X 先获胜')+
      label(368,169,'20',C.blue,23));
    if(step>=3)art+=mark('tic-tac-toe-disjoint-lines',note(369,118,locale,'겹치지 않는 X의 줄','Disjoint lines for X','X 可选的不相交直线')+
      label(369,161,words(locale,'가로·세로 O → 2','O row or column → 2','O 在行或列 → 2'),C.teal,18)+
      label(369,195,words(locale,'대각선 O → 0','O diagonal → 0','O 在对角线 → 0'),C.gold,18));
    if(step===4)art+=mark('tic-tac-toe-board-total',write(283,259,['6 × 18 + 2 × 20 = 148'],t,{size:22}));
    return art;
  }
  ticTacToeCount.prompt=['O가 이긴 줄을 하나 고르고 X가 먼저 이긴 배열을 찾아 빼 보자.',
    'Choose a winning O line and remove the boards where X won earlier.',
    '先选出 O 的获胜线，再排除 X 先获胜的布局。'];

  function arithmeticTrapezoid(step,t,locale){
    const at=([x,y])=>[65+11.8*x,232-11.8*y];
    const sides=step>=4&&t>.56?[8,3,13]:[16,12,14];
    const [m,n]=sides,a=at([0,0]),b=at([18,0]),d=at([m/2,m*Math.sqrt(3)/2]),c=at([m/2+n,m*Math.sqrt(3)/2]);
    let art=poly([a,b,c,d],C.blue,'#e9f2fa')+vertex(a,'A',-11,20)+vertex(b,'B',11,18)+
      vertex(c,'C',10,-10)+vertex(d,'D',-10,-10)+label(170,252,'18',C.blue,18)+
      arc(a,27,0,60,C.gold)+label(104,225,'60°',C.gold,16);
    if(step>=1)art+=mark('progression-side-roles',label((a[0]+d[0])/2-13,(a[1]+d[1])/2,'m',C.teal,18)+
      label((c[0]+d[0])/2,(c[1]+d[1])/2-10,'n',C.gold,18)+label((b[0]+c[0])/2+13,(b[1]+c[1])/2,'ℓ',C.blue,18)+
      label(394,104,'18 − d, 18 − 2d, 18 − 3d',C.ink,16));
    if(step>=2)art+=mark('coordinate-trapezoid-equation',segment(d,at([m/2,0]),C.muted,1.6,'4 4')+
      label(390,152,'ℓ² = m² + (18 − n)²',C.blue,17)+label(397,178,'− m(18 − n)',C.blue,17));
    if(step>=3)art+=mark('trapezoid-possible-differences',note(386,212,locale,'양수인 변 길이의 조건','All side lengths positive','各边长都为正')+
      label(384,242,'d = 0, 2, 5',C.teal,20));
    if(step===4)art+=mark('arithmetic-trapezoid-total',write(390,271,['84'],t,{size:22}));
    return art;
  }
  arithmeticTrapezoid.prompt=['세 변의 위치를 바꿔 보면서 길이가 모두 양수인 경우를 찾자.',
    'Try the placements of the three shorter sides and retain positive lengths.',
    '尝试把三条较短的边放在不同位置，再保留边长全为正的情形。'];

  function residueTranslation(step,t,locale){
    const x=68,y=83,u=51,drawRow=(vals,offset,color)=>vals.map((v,i)=>
      rect(x+i*u,y+offset,42,40,{rx:5,fill:color===C.gold?'#f5e6d0':'#e1edf8',stroke:color,width:1.4})+
      label(x+i*u+21,y+offset+27,v,color,21)).join('');
    let art=mark('residue-shift-all-entries',label(161,60,words(locale,'예: m = 5','Example: m = 5','例：m = 5'),C.muted,17)+
      drawRow([0,1,2,3],0,C.blue)+drawRow([1,2,3,4],77,C.gold)+label(161,147,'+1',C.gold,20)+
      note(376,112,locale,'네 수에 각각 1을 더해요','Add one to each entry','四项分别加1'));
    if(step>=2){
      const centre=[377,211],seq=[1,0,4,3,2];
      const current=step===2?Math.min(4,Math.floor(t*5)):4;
      art+=mark('residue-sum-cycle',seq.map((s,i)=>{
        const p=polar(centre,45,90-72*i);
        return (i===current?circle(p,12,C.teal,'#d9eee8',1.3):'')+label(p[0],p[1]+6,s,i===current?C.teal:C.muted,16);
      }).join('')+label(376,216,'+4',C.teal,19)+
        note(158,236,locale,'합의 나머지가 모두 나와요','Every sum residue occurs','和的余数全部出现'));
    }
    if(step>=3)art+=mark('residue-classes-equal',label(241,282,'D(m) = (m − 1)(m − 2)(m − 3)',C.blue,19));
    if(step===4)art+=mark('residue-linear-coefficient',write(162,213,['2 + 3 + 6 = 11'],t,{size:19}));
    return art;
  }
  residueTranslation.prompt=['네 수를 함께 1씩 옮기며 합의 나머지가 어떻게 바뀌는지 보자.',
    'Shift the four entries together and follow the sum residue.',
    '将四项同时加1，观察总和的余数怎样变化。'];

  function extendingLcm(step,t,locale){
    let art=mark('lcm-current-maximum-powers',
      note(240,46,locale,'10부터 30 사이에서 필요한 소인수','Prime powers already required','原有最小公倍数的质因数')+
      label(130,104,'16 = 2⁴',C.blue,25)+label(350,104,'27 = 3³',C.blue,25));
    if(step>=2)art+=mark('lcm-new-prime-power',
      note(240,155,locale,'32부터 40까지 더 넣기','Include 32 through 40','再加入32至40')+
      label(125,200,'32 = 2⁵',C.gold,25)+label(350,200,'37',C.gold,24));
    if(step===3)art+=mark('lcm-factors-ratio',write(240,267,['N ÷ M = 2 × 37 = 74'],t,{size:23}));
    return art;
  }
  extendingLcm.prompt=['기존 최소공배수에 곱해야 할 소인수만 찾아보자.',
    'Look for the prime factors that must be added to the existing lcm.',
    '只找出需要乘到原最小公倍数的质因数。'];

  function logarithmicBox(step,t,locale){
    const a=[46,118],b=[151,118],c=[197,83],d=[92,83];
    const lift=([x,y])=>[x,y-55];
    let art=mark('box-surface-divides-by-volume',
      poly([a,b,c,d],C.blue,'#eef4f9')+poly([a,b,lift(b),lift(a)],C.blue,'#e2eef7')+
      poly([b,c,lift(c),lift(b)],C.teal,'#deefe9')+
      poly([lift(a),lift(b),lift(c),lift(d)],C.blue,'#f0f6fa')+
      label(102,139,'a',C.blue,19)+label(179,115,'b',C.teal,19)+label(32,94,'c',C.gold,19)+
      label(329,54,'2(ab + bc + ca) = abc',C.ink,18)+
      label(327,105,'2(1 ÷ a + 1 ÷ b + 1 ÷ c) = 1',C.blue,17));
    if(step>=2)art+=mark('box-change-logarithm-base',
      label(241,184,'logₓ 2 + logₓ 3 + logₓ 4 = logₓ 24',C.blue,20)+
      label(179,225,'logₓ 24 =',C.ink,19)+frac(250,219,'1','2',{color:C.teal,size:18}));
    if(step===3)art+=mark('box-square-root-of-base',write(250,281,['√x = 24, x = 576'],t,{size:22}));
    return art;
  }
  logarithmicBox.prompt=['겉넓이와 부피를 같게 놓고 길이의 역수를 로그로 나타내 보자.',
    'Equate surface area and volume, then express the reciprocals as logarithms.',
    '令表面积等于体积，再用对数表示各边长的倒数。'];

  function rationalExpansionTerms(step,t,locale){
    let art=mark('binomial-radical-exponents',
      label(104,53,words(locale,'인수','Factor','因数'),C.muted,16)+
      label(255,53,'2',C.blue,24)+label(386,53,'3',C.gold,24)+
      label(105,113,words(locale,'원래 지수','Exponent','原指数'),C.muted,16)+
      frac(254,105,'k','3',{color:C.blue,size:20})+
      frac(386,105,'1000 − k','2',{color:C.gold,size:20}));
    if(step>=2)art+=mark('binomial-sixth-power-integer',
      label(104,173,words(locale,'6제곱의 지수','Sixth power','六次方的指数'),C.muted,16)+
      label(255,173,'2k',C.blue,24)+label(386,173,'3(1000 − k)',C.gold,21)+
      note(243,219,locale,'두 지수가 모두 6의 배수','Both exponents divisible by 6','两个指数都必须是6的倍数'));
    if(step===3)art+=mark('binomial-count-multiples-of-six',write(239,273,['0, 6, …, 996: 167'],t,{size:22}));
    return art;
  }
  rationalExpansionTerms.prompt=['6제곱한 뒤 각 소인수의 지수가 6의 배수인지 확인하자.',
    'Raise the radical factor to the sixth power and check each prime exponent.',
    '将根式部分取六次方，再检查各质因数的指数。'];

  function conjugateRootProducts(step,t,locale){
    let art=mark('quartic-vieta-products',
      label(117,53,'P',C.muted,20)+
      note(240,53,locale,'두 근씩 곱한 값의 합','Sum of pair products','两根乘积之和')+
      note(392,53,locale,'네 근의 곱','Product of four roots','四根的乘积')+
      label(240,103,'3',C.blue,26)+label(394,103,'1',C.gold,26)+
      segment([61,128],[456,128],C.line,1.5));
    if(step>=2)art+=mark('quartic-scale-pairs',
      label(117,179,'Q',C.muted,20)+label(240,179,'(4i)² × 3',C.blue,24)+
      label(240,214,'= −48',C.blue,22));
    if(step===3)art+=mark('quartic-scale-four-roots',label(394,179,'(4i)⁴ × 1',C.gold,24)+
      label(394,214,'= 256',C.gold,22)+write(241,275,['−48 + 256 = 208'],t,{size:22}));
    return art;
  }
  conjugateRootProducts.prompt=['근의 개수에 맞춰 4i를 몇 번 곱할지 정해 보자.',
    'Count how many factors of 4i occur in each product of roots.',
    '数出每个根的乘积中有多少个因数 4i。'];

  function disconnectedComputerNetwork(step,t,locale){
    const x0=44,y0=58,u=8;
    const rows=Array.from({length:20},(_,i)=>Math.floor(i/10));
    const cells=missing=>rows.map((_,row)=>
      Array.from({length:10},(_,col)=>rect(x0+u*col,y0+u*row,6,6,
        {fill:missing(row,col)?'#f1dbbd':step===3?'#edf3f7':'#d7e9f4',stroke:'none'})).join('')
    ).join('');
    let art=mark('network-possible-cables',cells((row,col)=>step===2&&row===19||step===3&&col===(row<10?9:0)||step===4&&row===19&&col!==0)+
      label(80,42,'10 B',C.blue,19)+label(79,239,'20 A',C.blue,19)+
      label(305,75,'20 × 10 = 200',C.ink,26));
    if(step===2)art+=mark('network-one-a-outside',
      note(305,130,locale,'A 컴퓨터 한 대가 연결되지 않아요','One A computer is outside the group','一台 A 型电脑在连通组之外')+
      label(305,182,'200 − 10 = 190',C.gold,24));
    if(step===3)art+=mark('network-b-split',
      note(305,130,locale,'A마다 빠진 연결이 하나 이상','At least one missing cable per A','每台 A 型电脑至少缺一条线')+
      label(305,182,'200 − 20 = 180',C.gold,24));
    if(step===4)art+=mark('network-last-connection',
      rect(x0,y0+u*19,6,6,{fill:C.teal,stroke:'none'})+
      write(305,177,['190 + 1 = 191'],t,{size:23}));
    return art;
  }
  disconnectedComputerNetwork.prompt=['마지막 케이블을 꽂기 직전에 빠져 있어야 하는 연결을 세어 보자.',
    'Count the missing cables just before the last connection.',
    '数一数接上最后一条线前缺少多少条线。'];

  function equalSineAngles(step,t,locale){
    const x0=70,x1=410,y=200;
    let art=mark('sine-angle-conditions',label(240,49,'sin(x²°) = sin(x°)',C.ink,24)+
      label(240,93,'x² − x = 360k',C.blue,22)+label(240,136,'x² + x = 180 + 360k',C.gold,22));
    if(step>=2)art+=mark('sine-sum-crossing',
      segment([x0,y],[x1,y],C.line,2)+
      [156,180,182].map((b,i)=>{
        const x=mix(x0,x1,(b-156)/(182-156));
        return dot(x,y,4,{fill:i===1?C.teal:C.gold})+label(x+(i===1?-10:0),y-14-(i===1?12:0),String(b),C.ink,17);
      }).join('')+label(x0,y+25,'x = 12',C.gold,17)+label(x1,y+25,'x = 13',C.gold,17));
    if(step===3)art+=mark('sine-round-up',label(126,272,'x =',C.ink,21)+frac(211,263,'√721 − 1','2',{color:C.blue,size:19})+
      write(364,274,['⌈x⌉ = 13'],t,{size:22}));
    return art;
  }
  equalSineAngles.prompt=['두 각의 차와 합 중 어느 쪽이 먼저 조건을 만족하는지 살펴보자.',
    'Compare when the difference and the sum first meet their conditions.',
    '比较两角的差与和，哪一个先满足条件。'];

  const prior=window.GFIELDProcessAMC10C2021;
  window.GFIELDProcessAMC12C2021=Object.freeze({
    1:prior[1],2:prior[2],3:prior[4],4:prior[5],5:prior[6],6:prior[7],7:prior[10],
    8:extendingLcm,9:logarithmicBox,10:prior[12],11:concentricChord,12:rationalExpansionTerms,
    13:slopeBisector,14:concaveHexagon,15:conjugateRootProducts,16:disconnectedComputerNetwork,
    17:prior[20],18:prior[21],19:equalSineAngles,20:prior[23],21:trapezoidHeights,
    22:ticTacToeCount,23:prior[25],24:arithmeticTrapezoid,25:residueTranslation
  });
})();
