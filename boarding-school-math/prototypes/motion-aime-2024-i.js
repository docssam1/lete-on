(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const label=(x,y,value)=>text(x,y,value,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=22)=>write(x,y,parts,t,{size,color:C.teal});
  const segment=(a,b,color=C.line,width=1.5)=>line(...a,...b,{color,width});
  const pen=(a,b,color,t)=>segment(a,a.map((value,i)=>mix(value,b[i],t)),color,3);
  const box=(x,y,w,h,s,active=false)=>rect(x,y,w,h,{fill:active?C.light:C.paper,stroke:C.line})+
    text(x+w/2,y+h/2+5,s,{size:16,color:active?C.teal:C.ink});
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const polygon=(points,color=C.ink)=>points.map((p,i)=>segment(p,points[(i+1)%points.length],color,1.7)).join('');
  const highlight=(points,color=C.teal)=>'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+color+'" fill-opacity=".22"/>';

  const paceLabels=[
    ['걷는 시간과 쉬는 시간','같은 쉬는 시간을 빼기','속력과 쉬는 시간 구하기','새 속력으로 걸린 시간'],
    ['Walking and stopping time','Cancel the identical stop','Find the speed and stop time','Time at the new speed'],
    ['步行用时与停留用时','消去相同的停留时间','求走路速度和停留用时','新速度下的总用时']
  ];
  const walkLegend=[['걷기','휴식'],['Walk','Stop'],['步行','停留']];
  function paceTimeline(t,locale){
    const [walk,rest]=walkLegend[locale];
    return [216,120,180].map((minutes,i)=>{
      const y=80+i*49,left=100,unit=1.21;
      return text(83,y+15,['s','s + 2','s + ½'][i],{size:15,anchor:'end'})+
        rect(left,y,minutes*unit*part(t,0,.69),25,{fill:C.light,stroke:C.teal,width:1.1})+
        rect(left+minutes*unit,y,24*unit*part(t,.47,1),25,{fill:C.gold,stroke:'none'})+
        text(left+(minutes+24)*unit+12,y+17,String(minutes+24),{anchor:'start',size:15});
    }).join('')+text(174,241,walk,{size:15,color:C.teal})+text(315,241,rest,{size:15,color:C.gold});
  }
  function pace(step,t,locale){
    const title=label(250,35,paceLabels[locale][step-1]);
    if(step===1)return mark('walk-same-stop-equations',title+
      formula(250,92,[['9','s'],' + ',['t','60'],' = 4'],part(t,0,.60),25)+
      formula(250,190,[['9','s + 2'],' + ',['t','60'],' = ',['12','5']],part(t,.49,1),24));
    if(step===2)return mark('walk-subtract-shared-stop',title+
      formula(250,94,[['9','s'],' − ',['9','s + 2'],' = ',['8','5']],part(t,0,.62),24)+
      formula(250,186,['s(s+2) = ',['45','4']],part(t,.49,1),24));
    if(step===3)return mark('walk-speed-and-stop',title+
      formula(250,97,['s = ',['5','2']],part(t,0,.53),27)+
      formula(250,184,['4 − ',['18','5'],' = ',['2','5'],' h = 24 min'],part(t,.43,1),22));
    return mark('walk-new-time',title+paceTimeline(t,locale)+formula(389,203,['180 + 24'],part(t,.58,.87),17)+
      formula(388,238,['= 204'],part(t,.78,1),19));
  }

  const reciprocalLabels=[
    ['로그의 지수를 앞으로','두 로그는 서로 역수','두 식을 곱하기'],
    ['Bring down the powers','Two reciprocal logarithms','Multiply the equations'],
    ['把对数中的指数移到前面','两个对数互为倒数','把两式相乘']
  ];
  function reciprocalLogs(step,t,locale){
    const title=label(250,36,reciprocalLabels[locale][step-1]);
    if(step===1)return mark('reciprocal-logs-powers',title+
      formula(250,109,['x logₓ y = 10'],part(t,0,.56),24)+
      formula(250,192,['4y logᵧ x = 10'],part(t,.46,1),24));
    if(step===2)return mark('reciprocal-logs-inverse',title+
      formula(250,110,[['log y','log x'],' × ',['log x','log y']],part(t,0,.63),25)+
      formula(250,205,['= 1'],part(t,.53,1),28));
    return mark('reciprocal-logs-product',title+
      formula(250,99,['4xy × 1 = 10×10'],part(t,0,.58),26)+
      formula(250,186,['xy = 25'],part(t,.48,1),28));
  }

  const gameLabels=[
    ['차례인 사람이 지는 상태 찾기','5로 나눈 나머지의 반복','밥이 이기는 시작 수'],
    ['Find losing positions','The pattern repeats modulo 5','Count Bob’s winning starts'],
    ['寻找当前玩家必输的状态','模 5 的重复规律','数出鲍勃必胜的起点']
  ];
  function tokens(step,t,locale){
    const title=label(250,35,gameLabels[locale][step-1]);
    if(step===1){
      const pattern=['×','✓','×','✓','✓'];
      return mark('counter-game-small-positions',title+
        Array.from({length:10},(_,i)=>box(40+i*42,68,42,45,String(i),false)+
          box(40+i*42,113,42,45,pattern[i%5],pattern[i%5]==='×')).join('')+
        formula(250,218,['n − 1,   n − 4'],t,22));
    }
    if(step===2){
      const residues=['0','1','2','3','4'];
      return mark('counter-game-modulo-pattern',title+residues.map((n,i)=>box(47+i*81,68,81,50,n,i===0||i===2)).join('')+
        formula(250,167,['1→0,   3→2,   4→0'],part(t,0,.58),23)+
        formula(250,227,['0, 2  ⇒  ×'],part(t,.48,1),23));
    }
    return mark('counter-game-count-winning-starts',title+
      formula(250,91,['5,10,…,2020  →  404'],part(t,0,.45),22)+
      formula(250,148,['2,7,…,2022  →  405'],part(t,.32,.74),22)+
      formula(250,213,['404 + 405 = 809'],part(t,.64,1),26));
  }

  const drawLabels=[
    ['내 번호 네 개와 나머지 여섯 개','두 개 이상 맞는 경우','당첨 가운데 전부 맞을 확률'],
    ['Four chosen numbers and six others','At least two matches','Grand prize among prize draws'],
    ['选中的四个号码与其余六个号码','至少猜中两个号码','在中奖中抽中头奖的概率']
  ];
  function lotteryGrid(hit){
    const chosen=[1,2,3,4],other=[5,6,7,8,9,10];
    return [chosen,other].map((row,i)=>row.map((n,j)=>box((500-row.length*62)/2+j*62,65+i*51,62,42,String(n),
      i===0?j<hit:j<4-hit)).join('')).join('');
  }
  function drawPrizes(step,t,locale){
    const title=label(250,37,drawLabels[locale][step-1]);
    if(step===1)return mark('lottery-pick-two-groups',title+lotteryGrid(2)+
      formula(250,211,['C(4,2) × C(6,2) = 90'],t,22));
    if(step===2){
      const cases=[['k','2','3','4'],['N','90','24','1']];
      return mark('lottery-prize-draws',title+cases.map((r,i)=>r.map((n,j)=>
        box(64+j*93,66+i*44,93,44,n,j===3)).join('')).join('')+
        formula(250,217,['90 + 24 + 1 = 115'],t,24));
    }
    return mark('lottery-conditional-probability',title+
      formula(250,109,[['1','115']],part(t,0,.58),31)+formula(250,198,['1 + 115 = 116'],part(t,.49,1),27));
  }

  const rectangleLabels=[
    ['두 직사각형을 좌표평면에 놓기','두 수직이등분선의 교점','두 점까지 거리가 같은 조건','CE의 길이'],
    ['Put the rectangles on an axis','Intersection of the two bisectors','Equal radii from the centre','Length of CE'],
    ['把两个长方形放在坐标平面上','两条垂直平分线的交点','到两点距离相等的条件','CE 的长度']
  ];
  const xy=([x,y])=>[40+.99*x,143-.99*y];
  const locD=[0,0],locE=[3,0],locC=[107,0],locF=[187,0],locA=[0,-16],locB=[107,-16],locH=[3,17],locG=[187,17],locO=[95,-8];
  function twoRectangles(step,t){
    const [d,e,c,f,a,b,h,g,o]=[locD,locE,locC,locF,locA,locB,locH,locG,locO].map(xy);
    const circle=step>1&&step<4?dot(...o,Math.sqrt(9089)*.99,{fill:'none',stroke:C.line,width:1.35}):'';
    const outline=polygon([d,a,b,c])+polygon([e,f,g,h]);
    const coordinates=[[a,'A',-11,15],[b,'B',9,15],[c,'C',-2,-8],[d,'D',-11,-7],[e,'E',9,17],
      [f,'F',12,10],[g,'G',10,-8],[h,'H',-9,-10]];
    const bisectors=step===2?line(...xy([-7,-8]),...xy([189,-8]),{color:C.teal,dash:'4 4',width:2})+
      line(...xy([95,-72]),...xy([95,65]),{color:C.blue,dash:'4 4',width:2}):'';
    const radii=step===3?pen(o,d,C.teal,part(t,0,.67))+pen(o,h,C.blue,part(t,.31,1)):'';
    const middle=step===2||step===3?text(o[0]+8,o[1]+15,'O',{size:15})+dot(...o,3,{fill:C.ink}):'';
    return circle+outline+bisectors+radii+middle+(step===4?pen(e,c,C.teal,t):'')+
      coordinates.map(([p,n,dx,dy])=>dot(...p,2.3,{fill:C.ink})+text(p[0]+dx,p[1]+dy,n,{size:14})).join('');
  }
  function cyclicRectangles(step,t,locale){
    const title=label(369,31,rectangleLabels[locale][step-1]),diagram=twoRectangles(step,t);
    if(step===1)return mark('rectangles-original-axis',title+diagram+
      formula(369,92,['D=(0,0),  A=(0,−16)'],part(t,0,.58),18)+
      formula(369,186,['E=(e,0),  H=(e,17)'],part(t,.46,1),18));
    if(step===2)return mark('rectangles-two-bisectors',title+diagram+
      formula(369,98,['y = −8'],part(t,0,.44),25)+formula(369,156,['x = e+92'],part(t,.32,.75),24)+
      formula(369,216,['O = (e+92, −8)'],part(t,.63,1),20));
    if(step===3)return mark('rectangles-equal-radii',title+diagram+
      formula(371,95,['(e+92)²+8² = 92²+25²'],part(t,0,.58),18)+
      formula(371,201,['e+92=95  ⇒  e=3'],part(t,.46,1),21));
    return mark('rectangles-shared-line-answer',title+diagram+
      formula(371,96,['CE = DC − DE'],part(t,0,.58),23)+
      formula(371,189,['107 − 3 = 104'],part(t,.49,1),24));
  }

  const pathLabels=[
    ['네 번 꺾이면 곧은 구간은 다섯 개','가로 여덟 칸과 세로 여덟 칸 나누기','첫 방향이 두 가지'],
    ['Four turns make five straight runs','Split the eight steps in each direction','Two possible starting directions'],
    ['转弯四次便有五段直行','分别划分横向和竖向的八步','两种起步方向']
  ];
  const pathPoints=[[0,0],[1,0],[1,2],[4,2],[4,8],[8,8]];
  function lattice(x,y,size,mirrored,t){
    const span=8*size,to=([u,v])=>[x+(mirrored?v:u)*size,y+span-(mirrored?u:v)*size];
    const grid=Array.from({length:9},(_,i)=>
      segment([x+i*size,y],[x+i*size,y+span])+segment([x,y+i*size],[x+span,y+i*size])).join('');
    const draw=pathPoints.slice(0,-1).map((p,i)=>
      pen(to(p),to(pathPoints[i+1]),i%2?C.blue:C.teal,part(t,i*.15,.36+i*.15))).join('');
    return grid+draw;
  }
  function fourTurns(step,t,locale){
    const title=label(250,32,pathLabels[locale][step-1]);
    if(step===1)return mark('path-five-straight-runs',title+lattice(57,63,18,false,t)+
      formula(360,101,['R, U, R, U, R'],part(t,0,.63),24)+formula(360,191,['4 + 1 = 5'],part(t,.53,1),24));
    if(step===2){
      const rows=[[1,4],[2]];
      return mark('path-count-run-compositions',title+rows.map((row,j)=>
        Array.from({length:8},(_,i)=>box(66+46*i,52+j*61,46,37,String(i+1),false)).join('')+
        row.map(n=>segment([66+46*n,48+j*61],[66+46*n,93+j*61],C.teal,3)).join('')).join('')+
        formula(250,213,['C(7,2) × C(7,1) = 147'],t,24));
    }
    return mark('path-two-starting-directions',title+lattice(73,66,13,false,t)+lattice(324,66,13,true,t)+
      formula(250,223,['147 + 147 = 294'],t,26));
  }

  const complexPartLabels=[
    ['절댓값이 4인 z와 그 역수','각 항의 실수부분','두 실수부분을 더하기','방향을 맞추면 최댓값'],
    ['z has modulus 4','Real part of each term','Add the two real parts','Maximum when the directions align'],
    ['z 的模是 4','分别取每项的实部','把两个实部相加','方向相同时达到最大值']
  ];
  function projectionPicture(step,t){
    const p=[127,116],r=66,end=[p[0]+.6*r,p[1]+.8*r],a=[p[0]+.6*r,p[1]],q=[p[0]+.6*r,p[1]-.8*r];
    return segment([45,116],[210,116])+segment([127,33],[127,209])+
      dot(...p,r,{fill:'none',stroke:C.line,width:1.5})+pen(p,end,C.teal,t)+dot(...end,3.3,{fill:C.teal})+
      (step===4?segment(p,a,C.blue,2)+segment(a,end,C.blue,2)+text(a[0]-22,a[1]-8,'3',{size:15})+
        text(a[0]+13,a[1]+27,'−4',{size:15})+text(end[0]+15,end[1]+8,'5',{size:15}):
        segment(p,q,C.blue,2)+dot(...q,3,{fill:C.blue})+text(q[0]+12,q[1]-8,'z̄',{size:15})+
        text(end[0]+11,end[1]+9,'z',{size:15}));
  }
  function realPartMaximum(step,t,locale){
    const title=label(250,29,complexPartLabels[locale][step-1]);
    if(step===1)return mark('real-part-modulus-four',title+projectionPicture(1,t)+
      formula(365,82,['z = 4(cos θ+i sin θ)'],part(t,0,.59),19)+
      formula(365,181,[['1','z'],' = ',['z̄','16']],part(t,.47,1),25));
    if(step===2)return mark('real-part-two-terms',title+
      formula(250,101,['300 cos θ − 468 sin θ'],part(t,0,.60),23)+
      formula(250,195,['24 cos θ + 36 sin θ'],part(t,.49,1),23));
    if(step===3)return mark('real-part-combine-coefficients',title+
      formula(250,105,['324 cos θ − 432 sin θ'],part(t,0,.60),24)+
      formula(250,198,['= 108(3 cos θ − 4 sin θ)'],part(t,.47,1),23));
    return mark('real-part-vector-maximum',title+projectionPicture(4,t)+
      formula(365,79,['√(3²+4²) = 5'],part(t,0,.54),22)+formula(365,183,['108 × 5 = 540'],part(t,.47,1),24));
  }

  const chainLabels=[
    ['이웃한 원의 중심 사이 거리','밑변 양 끝에서 첫 중심까지','두 원 배열의 밑변 길이는 같아요','내접원의 반지름'],
    ['Distance between neighbouring centres','From the base ends to the centres','Both chains have the same base','Radius of the incircle'],
    ['相邻圆心之间的距离','底边两端到相邻圆心','两种圆链共用同一底边','内切圆的半径']
  ];
  const chainNames=['원의 배열 구조','Chain structure','圆链的结构'];
  const chainB=[46,196],chainC=[454,196],chainCentres=Array.from({length:8},(_,i)=>[116+38*i,177]);
  const tangentSlope=d=>2*d*19/(d*d-19*19);
  const mb=tangentSlope(chainCentres[0][0]-chainB[0]),mc=tangentSlope(chainC[0]-chainCentres[7][0]);
  const ax=(mb*chainB[0]+mc*chainC[0])/(mb+mc),chainA=[ax,chainB[1]-mb*(ax-chainB[0])];
  function chainArt(t,showEnds){
    const disks=chainCentres.map((z,i)=>dot(...z,19,{fill:'none',stroke:i===0||i===7?C.blue:C.line,width:1.6})+dot(...z,2.8,{fill:C.ink})).join('');
    const b=chainCentres[0],c=chainCentres[7];
    const extensions=showEnds?pen(chainB,b,C.teal,t)+pen(chainC,c,C.teal,t)+segment([b[0],196],b,C.blue)+segment([c[0],196],c,C.blue):
      pen(chainCentres[3],chainCentres[4],C.teal,t);
    return polygon([chainA,chainB,chainC])+disks+extensions+
      [[chainA,'A',0,-8],[chainB,'B',-12,14],[chainC,'C',12,14]].map(([p,n,dx,dy])=>
        text(p[0]+dx,p[1]+dy,n,{size:15})).join('');
  }
  function tangentChain(step,t,locale){
    const title=label(250,33,chainLabels[locale][step-1]);
    if(step===1)return mark('chain-centres-at-equal-height',title+chainArt(t,false)+
      label(83,60,chainNames[locale])+formula(250,238,['2ρ'],t,24));
    if(step===2)return mark('chain-two-end-bisectors',title+chainArt(t,true)+
      formula(150,237,['ρ cot(',['B','2'],')'],part(t,0,.60),20)+formula(358,237,['ρ cot(',['C','2'],')'],part(t,.43,1),20));
    if(step===3)return mark('chain-equal-base-lengths',title+
      formula(250,82,['BC = ρk + 2ρ(n−1)'],part(t,0,.44),24)+
      formula(250,147,['34k+476 = k+4046'],part(t,.33,.75),23)+
      formula(250,219,['k = ',['1190','11']],part(t,.66,1),24));
    return mark('chain-incircle-as-one-circle',title+
      formula(250,84,['BC = rk = k+4046'],part(t,0,.46),24)+
      formula(250,150,['r = ',['192','5']],part(t,.31,.76),25)+
      formula(250,222,['192 + 5 = 197'],part(t,.63,1),26));
  }

  const hyperLabels=[
    ['원점을 지나 서로 수직인 두 대각선','두 직선 모두 쌍곡선과 만나야 해요','기울기에 따른 대각선의 길이','도달하지 않는 경계값'],
    ['Two perpendicular diagonals through O','Both lines must meet the hyperbola','Diagonal length from the slope','The bound is approached, never reached'],
    ['两条过原点且垂直的对角线','两条直线都要与双曲线相交','由斜率表示对角线长度','可以接近但取不到的下界']
  ];
  const hyperStep=(x,y)=>[140+x*7,135-y*7];
  function hyperPicture(t,asymptotes){
    const m=.98;
    const bs=Math.sqrt(120/(6-5*m*m)),as=Math.sqrt(120/(6-5/(m*m)));
    const points=[[as,-as/m],[bs,bs*m],[-as,as/m],[-bs,-bs*m]].map(([x,y])=>hyperStep(x,y));
    const axes=segment(hyperStep(-17,0),hyperStep(17,0))+segment(hyperStep(0,-15),hyperStep(0,15));
    const branches=[-1,1].map(sign=>Array.from({length:46},(_,i)=>{
      const v=j=>{const y=-15+j*30/46;return hyperStep(sign*Math.sqrt(20*(1+y*y/24)),y);};
      return segment(v(i),v(i+1),C.blue,1.65);
    }).join('')).join('');
    const asym=asymptotes?[-1,1].map(sign=>
      line(...hyperStep(-13,sign*13*Math.sqrt(1.2)),...hyperStep(13,-sign*13*Math.sqrt(1.2)),{color:C.muted,dash:'4 4'})).join(''):'';
    return axes+asym+branches+polygon(points)+pen(points[0],points[2],C.blue,t)+pen(points[1],points[3],C.teal,t)+
      points.map((p,i)=>dot(...p,3,{fill:C.ink})+text(p[0]+(p[0]>140?10:-10),p[1]+(p[1]>135?11:-7),'ABCD'[i],{size:15})).join('');
  }
  function hyperbolaDiagonals(step,t,locale){
    const title=label(250,29,hyperLabels[locale][step-1]);
    if(step===1)return mark('hyperbola-perpendicular-diagonals',title+hyperPicture(t,false)+
      formula(375,85,['y = mx'],part(t,0,.51),24)+formula(375,180,['y = −', ['1','m'],' x'],part(t,.45,1),23));
    if(step===2)return mark('hyperbola-both-lines-intersect',title+hyperPicture(1,true)+
      formula(375,71,['m² < ',['6','5']],part(t,0,.42),23)+formula(375,132,[['1','m²'],' < ',['6','5']],part(t,.31,.75),22)+
      formula(375,210,[['5','6'],' < m² < ',['6','5']],part(t,.62,1),22));
    if(step===3)return mark('hyperbola-squared-diagonal-formula',title+
      formula(250,98,['x² = ',['120','6−5m²']],part(t,0,.52),25)+
      formula(250,198,['BD² = ',['480(1+m²)','6−5m²']],part(t,.44,1),25));
    return mark('hyperbola-strict-lower-bound',title+
      formula(250,85,['BD²−480 = ',['480(6m²−5)','6−5m²'],' > 0'],part(t,0,.60),21)+
      formula(250,191,['m² → ',['5','6'],'  ⇒  BD² → 480'],part(t,.49,1),23));
  }

  const tangentLabels=[
    ['외접원과 두 접선','접선과 현이 만드는 닮음','삼각형 BPC의 코사인 법칙','톨레미 정리로 AP 구하기'],
    ['Circumcircle and tangent lines','Similarity from tangent and chord','The cosine rule in triangle BPC','Use Ptolemy to find AP'],
    ['外接圆与两条切线','由弦切角得到相似','在三角形 BPC 中用余弦定理','用托勒密定理求 AP']
  ];
  const cb=[0,0],cc=[9,0],ca=[1/3,4*Math.sqrt(14)/3],co=[4.5,11/ca[1]],cd=[4.5,-20.25/co[1]];
  const dp=cd.map((x,i)=>x-ca[i]),offset=ca.map((x,i)=>x-co[i]);
  const factor=-2*(offset[0]*dp[0]+offset[1]*dp[1])/(dp[0]*dp[0]+dp[1]*dp[1]);
  const cp=ca.map((x,i)=>x+dp[i]*factor);
  const circleXY=([x,y])=>[69+13.4*x,105-13.4*y];
  function tangentTrianglesArt(step,t){
    const [a,b,c,d,o,p]=[ca,cb,cc,cd,co,cp].map(circleXY);
    const frame=dot(...o,13.4*Math.hypot(...co),{fill:'none',stroke:C.line,width:1.5})+polygon([a,b,c])+segment(a,d,C.muted)+
      segment(b,d,C.blue,1.7)+segment(c,d,C.blue,1.7);
    const move=step===2?highlight([d,b,p])+highlight([d,c,p],C.blue)+segment(p,b,C.teal)+segment(p,c,C.blue):
      step===3?highlight([b,p,c])+segment(p,b,C.teal)+segment(p,c,C.teal):step===4?pen(a,p,C.teal,t):pen(d,p,C.teal,t);
    return frame+move+[[a,'A',-10,-8],[b,'B',-12,5],[c,'C',12,5],[d,'D',11,8],[p,'P',-11,1],[o,'O',-8,-8]].map(([pt,n,dx,dy])=>
      dot(...pt,2.6,{fill:C.ink})+text(pt[0]+dx,pt[1]+dy,n,{size:15})).join('');
  }
  function tangentTriangles(step,t,locale){
    const title=label(250,27,tangentLabels[locale][step-1]),art=tangentTrianglesArt(step,t);
    if(step===1)return mark('tangents-circle-setup',title+art+
      formula(366,87,['DB = DC'],part(t,0,.53),25)+formula(366,186,['cos A = ',['11','25']],part(t,.47,1),23));
    if(step===2)return mark('tangents-similar-triangle-ratio',title+art+
      formula(366,92,[['BP','AB'],' = ',['CP','AC']],part(t,0,.59),23)+formula(366,181,['BP : CP = 1 : 2'],part(t,.46,1),22));
    if(step===3)return mark('tangents-cosine-rule',title+art+
      formula(369,88,['81 = ',['169','25'],' t²'],part(t,0,.58),21)+
      formula(369,178,['t = ',['45','13']],part(t,.48,1),23));
    return mark('tangents-ptolemy-answer',title+art+
      formula(368,74,['9·AP = 20t'],part(t,0,.40),23)+formula(368,137,['AP = ',['100','13']],part(t,.32,.76),23)+
      formula(368,211,['100 + 13 = 113'],part(t,.62,1),22));
  }

  const rotationLabels=[
    ['파란 꼭짓점을 빨간 자리로','파란 꼭짓점이 세 개 이하인 경우','홀수 칸과 두 칸 회전','네 칸 돌리는 경우','가능한 색칠의 수'],
    ['Rotate blue vertices to red positions','At most three blue vertices','Odd and two-step rotations','A four-step rotation','Count the successful colourings'],
    ['把蓝色顶点转到红色位置','蓝色顶点不超过三个','转动奇数格或两格','转动四格','数出符合条件的涂色方式']
  ];
  function octagon(cx,cy,r,blue,k,t){
    const vertex=(i,radius)=>[cx+radius*Math.sin(i*Math.PI/4),cy-radius*Math.cos(i*Math.PI/4)];
    const pts=Array.from({length:8},(_,i)=>vertex(i,r));
    const shifts=blue.map(i=>{
      const j=(i+k)%8,a=pts[i],b=pts[j];
      return pen(a,b,C.teal,t)+dot(...b,7,{fill:C.paper,stroke:C.teal,width:2});
    });
    return polygon(pts,C.line)+shifts.join('')+pts.map((pt,i)=>{
      const tag=vertex(i,r+15);
      return dot(...pt,4,{fill:blue.includes(i)?C.blue:C.gold})+text(tag[0],tag[1]+4,i,{size:12});
    }).join('');
  }
  function octagonRotation(step,t,locale){
    const title=label(250,30,rotationLabels[locale][step-1]);
    if(step===1)return mark('octagon-blue-to-red',title+octagon(136,139,73,[0,2,4,6],1,t)+
      formula(365,86,['B ∩ (B + k) = ∅'],part(t,0,.62),23)+
      formula(365,180,['b ≤ 8 − b  ⇒  b ≤ 4'],part(t,.50,1),20));
    if(step===2){
      const rows=[['k','1','2','3','4','5','6','7'],['Nₖ','2','1','0','0','0','1','2']];
      return mark('octagon-count-overlaps',title+rows.map((row,i)=>row.map((v,j)=>
        box(46+j*51,74+i*42,51,42,v,i===1&&j>0&&v==='0')).join('')).join('')+
        text(250,60,'B = {0, 1, 2}',{size:14,color:C.muted})+
        formula(250,194,['b(b − 1) ≤ 6 < 7'],part(t,0,.53),25)+
        formula(250,237,['1 + 8 + 28 + 56 = 93'],part(t,.46,1),23));
    }
    if(step===3)return mark('octagon-odd-and-two-rotations',title+octagon(130,125,60,[0,2,4,6],1,t)+
      octagon(370,125,60,[0,1,4,5],2,t)+
      formula(130,230,['k = 1  →  2'],t,22)+formula(370,230,['k = 2  →  4'],t,22));
    if(step===4)return mark('octagon-opposite-pairs',title+octagon(135,140,72,[0,1,2,3],4,t)+
      formula(365,87,['k = 4'],part(t,0,.40),25)+
      formula(365,158,['2⁴ = 16'],part(t,.30,.75),26)+
      formula(365,223,['2 + 4 + 16 = 22'],part(t,.63,1),22));
    return mark('octagon-probability-total',title+
      formula(250,79,['93 + 22 = 115'],part(t,0,.41),25)+
      formula(250,148,[['115','256']],part(t,.28,.74),23)+
      formula(250,226,['115 + 256 = 371'],part(t,.62,1),27));
  }

  const fourthPowerLabels=[
    ['가능한 소수의 조건','17로 나눈 나머지','17²에서 가능한 나머지','가장 작은 양의 해'],
    ['Conditions on the prime','Roots modulo 17','Lift the roots modulo 17²','Least positive solution'],
    ['素数必须满足的条件','模 17 的根','求出模 17² 的根','最小的正整数解']
  ];
  function fourthPower(step,t,locale){
    const title=label(250,29,fourthPowerLabels[locale][step-1]);
    if(step===1)return mark('fourth-power-order-eight',title+
      formula(250,83,['n⁴ ≡ −1  (mod p)'],part(t,0,.46),24)+
      formula(250,143,['n⁸ ≡ 1  (mod p)'],part(t,.34,.75),23)+
      formula(250,219,['8 | p − 1  ⇒  p ≥ 17'],part(t,.63,1),24));
    if(step===2)return mark('fourth-power-four-roots',title+
      ['−8','−2','2','8'].map((n,i)=>box(50+i*100,67,100,49,n,n==='2'||n==='8')).join('')+
      formula(250,165,['2⁴ ≡ −1  (mod 17)'],part(t,0,.59),24)+
      formula(250,221,['8² ≡ −4  ⇒  8⁴ ≡ −1'],part(t,.48,1),23));
    if(step===3)return mark('fourth-power-binomial-lift',title+
      formula(250,75,['(a + 17t)⁴ + 1'],part(t,0,.37),23)+
      formula(250,116,['≡ a⁴ + 1 + 68a³t  (mod 289)'],part(t,.25,.64),21)+
      formula(250,198,[['a⁴ + 1','17'],' + 4a³t ≡ 0  (mod 17)'],part(t,.58,1),22));
    const rows=[['a','2','8','−2','−8'],['t','9','6','8','11'],['a + 17t','155','110','134','179']];
    return mark('fourth-power-least-residue',title+rows.map((row,i)=>row.map((value,j)=>
      box(43+j*83,54+i*41,83,41,value,j===2)).join('')).join('')+
      formula(250,225,['min = 110'],t,29));
  }

  const solidLabels=[
    ['직육면체의 대각선과 사면체','네 면에서 같은 거리에 있는 점','면 BCD에 내린 수선','점 I에서 면까지의 거리'],
    ['Face diagonals of a rectangular box','Point equidistant from the four faces','Drop a perpendicular to face BCD','Distance from I to a face'],
    ['长方体的面对角线与四面体','到四个面距离相同的点','作面 BCD 的垂线','点 I 到一个面的距离']
  ];
  const boxProjection=([x,y,z])=>[51+17*x+15*y,201+6*x-4*y-15*z];
  function boxEdges(a,b,c,project){
    const vertices=[0,a].flatMap(x=>[0,b].flatMap(y=>[0,c].map(z=>[x,y,z])));
    return vertices.flatMap((v,i)=>vertices.slice(i+1)
      .filter(w=>v.filter((coordinate,j)=>coordinate!==w[j]).length===1)
      .map(w=>segment(project(v),project(w),C.line,1.6))).join('');
  }
  function tetrahedron(step,t){
    const [a,b,c,d,i,f]=[[0,0,0],[4,5,0],[4,0,8],[0,5,8],[2,2.5,4],
      [2+200/189,2.5+160/189,4+100/189]].map(boxProjection);
    const mesh=segment(a,b,C.teal,2.6)+segment(c,d,C.teal,2.6)+segment(a,c,C.blue,2.6)+
      segment(b,d,C.blue,2.6)+segment(b,c,C.gold,2.6)+segment(a,d,C.gold,2.6);
    const cornerLabels=[[a,'A',-11,13],[b,'B',12,10],[c,'C',-13,0],[d,'D',10,-12]];
    return boxEdges(4,5,8,boxProjection)+(step>=3?highlight([b,c,d],C.blue):'')+mesh+
      cornerLabels.map(([point,name,dx,dy])=>dot(...point,3,{fill:C.ink})+
        text(point[0]+dx,point[1]+dy,name,{size:15})).join('')+
      (step>=2?dot(...i,4,{fill:C.teal})+text(i[0]-14,i[1]+10,'I',{size:16,color:C.teal}):'')+
      (step>=3?pen(i,f,C.teal,t)+dot(...f,3.5,{fill:C.teal})+
        text(f[0]+11,f[1]+15,'F',{size:15,color:C.teal}):'');
  }
  function solidDistance(step,t,locale){
    const title=label(250,29,solidLabels[locale][step-1]),art=tetrahedron(step,t);
    if(step===1)return mark('solid-box-face-diagonals',title+art+
      formula(356,77,['a² + b² = 41'],part(t,0,.45),21)+
      formula(356,128,['a² + c² = 80'],part(t,.30,.70),21)+
      formula(356,181,['b² + c² = 89'],part(t,.57,1),21));
    if(step===2)return mark('solid-centre-symmetry',title+art+
      formula(352,93,['(a,b,c) = (4,5,8)'],part(t,0,.58),21)+
      formula(351,186,['I = (2, ',['5','2'],', 4)'],part(t,.47,1),23));
    if(step===3)return mark('solid-perpendicular-to-face',title+art+
      formula(357,87,['10x + 8y + 5z = 80'],part(t,0,.59),20)+
      formula(356,172,['IF ∥ (10,8,5)'],part(t,.45,1),21));
    return mark('solid-inradius-value',title+art+
      formula(355,93,['IF = ',['20','√189'],' = ',['20√21','63']],part(t,0,.59),22)+
      formula(355,191,['20 + 21 + 63 = 104'],part(t,.51,1),21));
  }

  const sphereLabels=[
    ['공간대각선이 구의 지름','변 길이에 하한과 상한이 있어요','세 변 길이의 합을 최대화','두 변의 길이가 같은 직육면체','두 경우의 변 길이 합 비교','가장 작은 구의 반지름'],
    ['A space diagonal is the diameter','The side lengths are bounded','Maximise the sum of the three lengths','Two side lengths coincide','Compare the two sums','Radius of the smallest sphere'],
    ['体对角线是球的直径','棱长有下界和上界','让三条棱长之和最大','两条棱长度相等','比较两种棱长之和','最小球的半径']
  ];
  function prismInSphere([a,b,c],cx,cy,s,t,withSphere){
    const project=([x,y,z])=>[cx+s*(x-a/2+.57*(y-b/2)),cy+s*(.25*(x-a/2)-.42*(y-b/2)-.94*(z-c/2))];
    const p=project([0,0,c]),q=project([a,b,0]),r=Math.hypot(p[0]-cx,p[1]-cy);
    const sphere=withSphere?dot(cx,cy,r,{fill:C.light,stroke:C.blue,width:1.7}):'';
    return sphere+boxEdges(a,b,c,project)+
      (withSphere?pen(p,q,C.teal,t)+dot(...p,3,{fill:C.teal})+dot(...q,3,{fill:C.teal})+
        dot(cx,cy,3,{fill:C.ink})+text(cx-13,cy+18,'O',{size:14}):'');
  }
  function sphereForBoxes(step,t,locale){
    const title=label(250,29,sphereLabels[locale][step-1]);
    const small=2*Math.sqrt(6)-1,first=[23/4,2,2],second=[23/(small*small),small,small];
    if(step===1)return mark('box-sphere-space-diagonal',title+prismInSphere(first,135,140,24,t,true)+
      formula(361,77,['ab + bc + ca = 27'],part(t,0,.42),21)+
      formula(361,133,['abc = 23'],part(t,.29,.75),22)+
      formula(361,209,['D² = a² + b² + c²'],part(t,.62,1),22));
    if(step===2)return mark('box-sphere-side-bounds',title+
      formula(250,80,['bc ≤ 27  ⇒  a ≥ ',['23','27']],part(t,0,.42),22)+
      formula(250,147,['27 ≥ a(b + c) ≥ 2√(23a)'],part(t,.30,.75),22)+
      formula(250,219,['a ≤ ',['729','92']],part(t,.61,1),24));
    if(step===3)return mark('box-sphere-maximise-sum',title+
      formula(250,92,['s = a + b + c'],part(t,0,.43),25)+
      formula(250,150,['D² = s² − 54'],part(t,.31,.76),24)+
      formula(250,217,['t³ − st² + 27t − 23 = 0'],part(t,.63,1),23));
    if(step===4)return mark('box-sphere-two-equal-sides',title+
      formula(250,75,['b = c  ⇒  ab² = 23'],part(t,0,.42),24)+
      formula(250,135,['b³ − 27b + 46 = 0'],part(t,.31,.74),24)+
      formula(250,214,['(b − 2)(b² + 2b − 23) = 0'],part(t,.61,1),23));
    if(step===5)return mark('box-sphere-compare-candidates',title+prismInSphere(first,130,114,22,t,false)+
      prismInSphere(second,373,114,22,t,false)+
      formula(130,185,['b = 2'],part(t,0,.40),20)+formula(372,185,['b = 2√6 − 1'],part(t,0,.40),20)+
      formula(130,235,['s = ',['39','4']],part(t,.42,1),20)+
      formula(372,235,['s < ',['143','15']],part(t,.42,1),20));
    return mark('box-sphere-radius',title+prismInSphere(first,135,140,24,t,true)+
      formula(362,85,['D² = ',['657','16']],part(t,0,.43),23)+
      formula(362,152,['r² = ',['657','64']],part(t,.32,.74),23)+
      formula(362,224,['657 + 64 = 721'],part(t,.65,1),22));
  }

  const curveLabels=[
    ['절댓값 함수의 네 구간','세로·가로 구간을 짝짓기','한 구간에서 사인의 변화량','두 교점이 있다고 가정','마지막 칸 밖에서는 한 점','오른쪽 위 모서리 확대','두 함수의 비가 증가','모서리 칸의 두 교점','교점의 총개수'],
    ['Four intervals of the absolute value','Pair the vertical and horizontal strips','Sine changes along one branch','Suppose there are two intersections','One point outside the last cell','Zoom into the top-right corner','The ratio of the curves increases','Two intersections in the corner','Count all intersections'],
    ['绝对值函数的四个区间','把横条与竖条配对','单调区间内正弦的变化量','假设有两个交点','最后一格以外每格一个交点','放大右上角','两个函数的比值递增','角落格中的两个交点','交点总数']
  ];
  const fold=w=>4*Math.abs(Math.abs(w-.5)-.25);
  const waveX=x=>fold(Math.abs(Math.sin(2*Math.PI*x))),waveY=y=>fold(Math.abs(Math.cos(3*Math.PI*y)));
  function curveTrace(sample,color,divisions,t){
    const points=Array.from({length:Math.max(2,Math.ceil(divisions*t)+1)},(_,i)=>sample(Math.min(i/divisions,t)));
    return '<polyline points="'+points.map(p=>p.map(x=>x.toFixed(2)).join(',')).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="1.55"/>';
  }
  function wavePlot(t,corner=false){
    const left=40,bottom=220,side=166,project=([x,y])=>[left+side*x,bottom-side*y];
    const frame=polygon([[0,0],[1,0],[1,1],[0,1]].map(project),C.line);
    const xLabel=text(216,224,corner?'v':'x',{size:15}),yLabel=text(39,47,corner?'u':'y',{size:15});
    if(corner){
      const scaleV=.00044,scaleU=.000036,U=v=>Math.asin(v/4)/(2*Math.PI),W=v=>8*Math.sin(3*Math.PI*v/2)**2;
      const cross=.0002239690724;
      return frame+xLabel+yLabel+curveTrace(v=>project([v,U(v*scaleV)/scaleU]),C.blue,140,t)+
        curveTrace(v=>project([v,W(v*scaleV)/scaleU]),C.teal,140,t)+
        text(188,131,'U',{size:15,color:C.blue})+text(181,69,'W',{size:15,color:C.teal})+
        dot(...project([0,0]),4,{fill:C.gold})+
        dot(...project([cross/scaleV,U(cross)/scaleU]),4,{fill:C.gold})+
        text(129,241,'v ≤ 0.00044',{size:14,color:C.muted});
    }
    return frame+xLabel+yLabel+curveTrace(x=>project([x,waveX(x)]),C.blue,640,t)+
      curveTrace(y=>project([waveY(y),y]),C.teal,960,t)+dot(...project([1,1]),4,{fill:C.gold});
  }
  function foldedWaves(step,t,locale){
    const title=label(250,28,curveLabels[locale][step-1]);
    if(step===1){
      const p=[[0,1],[.25,0],[.5,1],[.75,0],[1,1]].map(([x,y])=>[67+363*x,192-108*y]);
      return mark('waves-absolute-value-fold',title+p.slice(1).map((b,i)=>pen(p[i],b,C.teal,part(t,i/4,(i+1)/4))).join('')+
        p.map(([x,y],i)=>dot(x,y,4)+text(x,222,['0','¼','½','¾','1'][i],{size:17})).join('')+
        text(53,88,'1',{size:15})+formula(250,50,['φ(w) = 4||w − ½| − ¼|'],t,19));
    }
    if(step===2)return mark('waves-paired-strips',title+wavePlot(t)+
      formula(355,79,['4 × 4 = 16'],part(t,0,.47),26)+
      formula(355,137,['6 × 4 = 24'],part(t,.33,.76),26)+
      formula(353,218,['16×24 − 1 = 383'],part(t,.63,1),22));
    if(step===3)return mark('waves-sine-difference-bound',title+
      formula(250,68,['0 ≤ p < q ≤ π/2'],part(t,0,.36),22)+
      formula(250,131,['sin q − sin p ≥ ',['2√2','π'],' (q − p) cos q'],part(t,.25,.77),20)+
      formula(250,219,['1 − w² ≥ ',['1 − φ(w)','4']],part(t,.64,1),22));
    if(step===4)return mark('waves-compare-two-crossings',title+
      formula(250,74,['|Δy| ≥ 8√(2v) |Δx|'],part(t,0,.43),24)+
      formula(250,132,['|Δx| ≥ 12√(2u) |Δy|'],part(t,.30,.74),24)+
      formula(250,217,['192√(uv) ≤ 1'],part(t,.62,1),26));
    if(step===5)return mark('waves-exclude-other-pairs',title+
      formula(250,73,['v ≤ 8πu,   u ≤ 12πv'],part(t,0,.43),23)+
      formula(250,133,['u > ',['1','8π'],'   or   v > ',['1','6π']],part(t,.31,.74),22)+
      formula(250,219,['192√(uv) > 1'],part(t,.61,1),25));
    if(step===6)return mark('waves-corner-equations',title+
      formula(250,63,['u = 1 − x,   v = 1 − y'],part(t,0,.43),21)+
      formula(250,99,['v ≤ ',['arccos(¾)','3π']],part(t,.16,.53),17)+
      formula(250,151,['U(v) = ',['arcsin(v/4)','2π']],part(t,.30,.75),23)+
      formula(250,219,['W(v) = 8 sin²(3πv/2)'],part(t,.62,1),23));
    if(step===7)return mark('waves-ratio-growth',title+
      formula(250,55,['δ = ',['v₂−v₁','v₁']],part(t,0,.27),16)+
      formula(250,104,[['W(v₂)','W(v₁)'],' ≥ (1 + ',['3','4'],'δ)²'],part(t,.20,.54),22)+
      formula(250,157,[['U(v₂)','U(v₁)'],' ≤ 1 + ',['4','3'],'δ'],part(t,.42,.79),22)+
      formula(250,224,['(1 + ',['3','4'],'δ)² > 1 + ',['4','3'],'δ'],part(t,.63,1),23));
    if(step===8)return mark('waves-corner-two-crossings',title+wavePlot(t,true)+
      formula(355,76,['W(0) = U(0) = 0'],part(t,0,.43),20)+
      formula(355,138,[['W(v)','U(v)'],' → 0'],part(t,.31,.78),23)+
      formula(350,216,['W = 1 > U'],part(t,.65,1),24));
    return mark('waves-total-crossings',title+wavePlot(t)+
      formula(358,83,['16×24 − 1'],part(t,0,.42),23)+
      formula(358,145,['383 + 2'],part(t,.29,.74),28)+
      formula(358,219,['= 385'],part(t,.62,1),30));
  }

  const scenes={1:pace,2:reciprocalLogs,3:tokens,4:drawPrizes,5:cyclicRectangles,6:fourTurns,7:realPartMaximum,
    8:tangentChain,9:hyperbolaDiagonals,10:tangentTriangles,11:octagonRotation,12:foldedWaves,13:fourthPower,14:solidDistance,15:sphereForBoxes};
  for(const [n,count] of [[1,4],[2,3],[3,3],[4,3],[5,4],[6,3],[7,4],[8,4],[9,4],[10,4],[11,5],[12,9],[13,4],[14,4],[15,6]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  cyclicRectangles.base=()=>twoRectangles(0,1);
  window.GFIELDProcessAIMEI2024=Object.freeze(scenes);
})();
