(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const note=(x,y,locale,ko,en,zh)=>label(x,y,words(locale,ko,en,zh),C.muted,16);
  const circle=(p,r,color,fill="none",width=2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="'+color+'" fill="'+fill+'" stroke-width="'+width+'"/>';
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color,width=3)=>segment(a,blend(a,b,t),color,width);
  const active=(step,n,t)=>step===n?part(t,0,.85):1;
  const shape=(type,points,stroke,fill,width)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,stroke,fill='none',width=2)=>shape('polygon',points,stroke,fill,width);
  const path=(points,stroke,width=2)=>shape('polyline',points,stroke,'none',width);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,a,b)=>Array.from({length:29},(_,i)=>polar(o,r,mix(a,b,i/28)));
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);

  function rightTriangleLocations(step,t,locale){
    const at=([x,y])=>[44+24*x,148-24*y];
    const [p,q]=[[0,0],[8,0]].map(at);
    let art=segment(p,q,C.blue,2.5)+vertex(p,'P',-12,5)+vertex(q,'Q',13,5)+label(140,169,'8',C.blue,16);
    art+=mark('triangle-height-three',[-3,3].map(y=>draw(at([-.4,y]),at([8.4,y]),active(step,1,t),C.gold,1.7)+
      label(264,at([8.4,y])[1]+5,y>0?'3':'−3',C.gold,14)).join('')+
      label(383,89,'12 × 2 ÷ 8 = 3',C.gold,20));
    if(step>=2)art+=mark('right-at-p-or-q',[0,8].map(x=>segment(at([x,-3]),at([x,3]),C.blue,1.6,'4 4')+
      [-3,3].map(y=>dot(...at([x,y]),4.5,{fill:C.blue})).join('')).join('')+
      label(383,149,['P에서 2개, Q에서 2개','2 at P, 2 at Q','P、Q 各两个'][locale],C.blue,18));
    if(step===3)art+=mark('right-at-r-circle',path(arc(at([4,0]),96,0,360),C.teal,1.9)+
      [4-Math.sqrt(7),4+Math.sqrt(7)].flatMap(x=>[-3,3].map(y=>dot(...at([x,y]),4.6,{fill:C.teal}))).join('')+
      label(383,203,['R에서 4개','4 with right angle at R','直角在 R 时有四个'][locale],C.teal,17)+
      write(383,245,['2 + 2 + 4 = 8'],t,{size:22}));
    return art;
  }
  rightTriangleLocations.prompt=['높이가 3인 두 평행선에서 P, Q, R 중 어느 점이 직각인지에 따라 가능한 점을 표시해 보자.','On the two parallel lines at height 3, mark the points for a right angle at P, Q or R.','在距离 PQ 为3的两条平行线上，标出直角分别在 P、Q、R 时的点。'];

  function sectorCone(step,t){
    const u=[102,138],rad=67;
    const top=[332,119],feet=[251,191],mid=[332,191],far=[413,191];
    let art=mark('cone-sector-arc',poly([u,...arc(u,rad,90,360)],C.blue,'#ecf3fa')+
      path(arc(u,rad,90,90+270*active(step,1,t)),C.gold,3)+
      label(105,173,'270°',C.blue,18)+label(143,129,'4',C.blue,17)+
      frac(57,236,3,4,{color:C.gold,size:16})+label(140,241,'× 2π × 4 = 6π',C.gold,17)+label(444,193,'r = 3',C.gold,17));
    if(step>=2)art+=mark('cone-right-cross-section',poly([top,feet,far],C.blue,'#edf3f9')+
      '<ellipse cx="332" cy="191" rx="81" ry="15" fill="#e1eee9" stroke="'+C.teal+'" stroke-width="1.6"/>'+
      draw(top,mid,active(step,2,t),C.teal,2.3)+segment(mid,far,C.gold,2.4)+
      path([[332,180],[343,180],[343,191]],C.teal,1.6)+label(385,151,'4',C.blue,17)+
      label(315,161,'√7',C.teal,18));
    if(step===3)art+=mark('cone-volume',frac(255,247,1,3,{color:C.teal,size:17})+write(380,253,['× π × 3² × √7 = 3π√7'],t,{size:17}));
    return art;
  }
  sectorCone.prompt=['부채꼴의 호가 원뿔 밑면의 둘레가 되는 모습과 모선·높이·반지름을 확인해 보자.','Match the arc to the base circumference, then use the radius and slant height to find the cone’s height.','把扇形的弧与圆锥底面周长对应起来，再利用半径和母线求高。'];

  function antTurns(step,t){
    const at=([x,y])=>[140+38*x,155-38*y];
    const p=[[0,0],[1,0],[1,2],[-2,2],[-2,-2]].map(at);
    const moves=['1','2','3','4'],offsets=[[0,18],[12,2],[0,-10],[-13,3]];
    let art=segment(at([-2.6,0]),at([2.6,0]),C.line,1.3)+segment(at([0,-2.6]),at([0,2.6]),C.line,1.3);
    art+=mark('ant-east-and-west',draw(p[0],p[1],active(step,1,t),C.gold,3.3)+
      draw(p[2],p[3],active(step,1,t),C.gold,3.3)+label(375,92,'1 − 3 = −2',C.gold,20));
    if(step>=2)art+=mark('ant-north-and-south',draw(p[1],p[2],active(step,2,t),C.teal,3.3)+
      draw(p[3],p[4],active(step,2,t),C.teal,3.3)+label(375,145,'2 − 4 = −2',C.teal,20));
    else art+=segment(p[1],p[2],C.line,2,'4 4')+segment(p[3],p[4],C.line,2,'4 4');
    for(let i=0;i<4;i++){
      const v=blend(p[i],p[i+1],.5);
      art+=label(v[0]+offsets[i][0],v[1]+offsets[i][1],moves[i],i%2?C.teal:C.gold,16);
    }
    if(step===3)art+=mark('ant-final-coordinates',draw(p[0],p[4],active(step,3,t),C.blue,2.2)+
      label(375,198,'505 × (−2, −2)',C.blue,19)+write(375,246,['(−1030, −990)'],t,{size:21}));
    return art+vertex(p[0],'(−20, 20)',37,29)+dot(...p[4],4,{fill:C.teal});
  }
  antTurns.prompt=['처음 네 번의 이동에서 가로와 세로로 얼마나 움직였는지 각각 구해 보자.','Trace the first four moves and compare the net horizontal and vertical displacements.','描出前四步的路线，分别求横向与纵向的净变化。'];

  function hexagonOverlaps(step,t){
    const center=[145,151],R=106,r=R/2;
    const corners=Array.from({length:6},(_,i)=>polar(center,R,60*i));
    const centres=corners.map((p,i)=>blend(p,corners[(i+1)%6],.5));
    const semifans=centres.map((p,i)=>[p,...arc(p,r,60*i+120,60*i+300)]);
    const angle=(p,q)=>Math.atan2(q[1]-p[1],p[0]-q[0])*180/Math.PI;
    const lensArc=(c,p,q)=>{
      const a=angle(p,c),b=angle(q,c);
      const turn=((b-a+540)%360)-180;
      return arc(c,r,a,a+turn);
    };
    const lenses=corners.map((p,i)=>{
      const a=centres[(i+5)%6],b=centres[i],q=[a[0]+b[0]-p[0],a[1]+b[1]-p[1]];
      return {points:[...lensArc(a,p,q),...lensArc(b,q,p)],a,b,p,q};
    });
    let art=mark('hexagon-six-semicircles',poly(corners,C.blue,'#f4f8fb')+
      semifans.map(points=>poly(points,C.blue,'#e5edf7',1.3)).join('')+
      label(379,85,'6√3 − 3π',C.blue,21));
    if(step>=2){
      const {a,b,p,q}=lenses[0];
      art+=mark('hexagon-one-lens',poly(lenses[0].points,C.gold,'#f5dbbc',1.5)+
        path([a,p,b,q,a],C.gold,1.7)+draw(a,b,active(step,2,t),C.gold,1.4)+
        label(379,135,'60°',C.gold,17)+frac(324,171,'π',3,{color:C.gold,size:16})+
        label(352,177,'−',C.gold)+frac(380,171,'√3',2,{color:C.gold,size:16}));
    }
    if(step===3)art+=mark('hexagon-uncovered-area',lenses.slice(1).map(l=>poly(l.points,C.gold,'#f5dbbc',1.4)).join('')+
      write(379,239,['3√3 − π'],t,{size:25}));
    return art;
  }
  hexagonOverlaps.prompt=['이웃한 반원 두 개의 겹치는 부분을 한 쌍에서 먼저 찾고 같은 부분을 여섯 번 더해 보자.','Find the overlap for one adjacent pair, then restore the six equal overlaps.','先求一对相邻半圆的重叠面积，再把六块相等的重叠部分加回来。'];

  function symmetricMoves(step,t,locale){
    const y=142,left=42,right=251,mid=(left+right)/2,x=219,mirror=2*mid-x;
    let art=mark('game-first-midpoint',segment([left,y],[right,y],C.blue,2.5)+
      vertex([left,y],'0',0,24)+vertex([right,y],'n',0,24)+dot(mid,y,5,{fill:C.teal})+
      frac(mid,180,'n','2',{color:C.teal,size:16})+label(381,91,['첫 선택은 중점','Start at the midpoint','先选中点'][locale],C.teal,18));
    if(step>=2)art+=mark('game-reflected-position',vertex([x,y],'x',0,-16,C.gold)+
      draw([x,y-9],[mirror,y-9],active(step,2,t),C.gold,1.7)+vertex([mirror,y],'n − x',0,-16,C.gold)+
      label(381,137,'x  ↔  n − x',C.gold,21));
    if(step>=3)art+=mark('game-response-separation',segment([mirror,y+51],[x,y+51],C.teal,2.2)+
      label(mid,218,'|x − (n − x)| > 2',C.teal,17));
    if(step===4)art+=mark('game-first-player-wins',label(381,232,['벨라가 이겨요','Bela wins','贝拉获胜'][locale],C.teal,22));
    return art;
  }
  symmetricMoves.prompt=['수직선의 중점을 먼저 표시하고, 서로 대칭인 두 선택 사이의 거리를 확인해 보자.','Mark the midpoint first and check the distance between a move and its reflection.','先标出中点，再检查一次选择与它的对称点之间的距离。'];

  function squareAreaDifference(step,t){
    const root=Math.SQRT2,fi=Math.sqrt(8-4*root);
    const fy=root-2+fi*root;
    const toBoard=([x,y])=>[53+89*x,222-89*y];
    const [a,b,c,d,e,h,f,g,i,j,x]=[[0,0],[2,0],[2,2],[0,2],[root,0],[0,root],[2,fy],[fy,2],
      [2-fi/root,fy-fi/root],[fy-fi/root,2-fi/root],[2,root-2]].map(toBoard);
    let art=poly([a,b,c,d],C.blue,'#f4f8fb')+path([h,e],C.blue,1.6)+path([f,i,j,g],C.muted,1.5);
    art+=mark('equal-regions-square-side',poly([a,e,h],C.blue,'#e1ebf6')+
      label(378,73,'AB = 2, AE = √2',C.blue,20));
    if(step>=2)art+=mark('square-extend-diagonal',draw(e,x,active(step,2,t),C.gold,2.4)+segment(b,x,C.gold,1.8)+
      poly([x,b,e],C.gold,'#f5e5d3',1.4)+label(378,120,'XB = BE = 2 − √2',C.gold,19)+vertex(x,'X',13,4,C.gold));
    if(step>=3)art+=mark('square-two-isosceles-areas',poly([x,f,i],C.teal,'none',2.3)+
      frac(319,175,'FI²',2,{color:C.teal,size:16})+label(346,181,'−',C.teal,18)+
      frac(409,175,'(2 − √2)²',2,{color:C.gold,size:16})+label(472,181,'= 1',C.teal,16));
    if(step===4)art+=mark('square-fi-squared',write(378,242,['FI² = 8 − 4√2'],t,{size:22}));
    return art+[[a,'A',-12,12],[b,'B',14,5],[c,'C',13,-5],[d,'D',-13,-6],[e,'E',-4,17],
      [h,'H',-12,5],[f,'F',14,2],[g,'G',0,-12],[i,'I',7,16],[j,'J',-11,9]].map(([p,n,x,y])=>vertex(p,n,x,y)).join('');
  }
  squareAreaDifference.prompt=['EH를 연장하여 생기는 두 직각이등변삼각형을 표시하고 넓이의 차를 구해 보자.','Extend EH and compare the areas of the two isosceles right triangles.','延长 EH，标出两个等腰直角三角形，再求它们的面积差。'];

  function squareTransformationPairs(step,t,locale){
    const at=([x,y])=>[130+53*x,142-53*y];
    const corners=[[1,1],[-1,1],[-1,-1],[1,-1]].map(at);
    let art=poly(corners,C.blue,'#edf4fa')+segment(at([-1.5,0]),at([1.5,0]),C.line,1.4)+
      segment(at([0,-1.5]),at([0,1.5]),C.line,1.4)+corners.map((p,i)=>vertex(p,'ABCD'[i],i===0||i===3?13:-13,i<2?-9:17)).join('');
    art+=mark('square-single-transformation',draw(corners[0],corners[1],active(step,1,t),C.gold,2.7)+
      label(363,65,['한 번: 한 성분의 부호 변경','One move: one sign flips','一次变换：改变一个符号'][locale],C.gold,17));
    if(step>=2)art+=mark('square-pair-transformations',label(305,114,'(x, y)',C.blue,18)+label(426,114,'(−x, −y)',C.teal,18)+
      label(305,149,'(y, x)',C.blue,18)+label(426,149,'(−y, −x)',C.teal,18));
    if(step>=3)art+=mark('square-final-pair-inverse',path(arc(at([0,0]),29,0,330*active(step,3,t)),C.teal,2.5)+
      label(365,203,['마지막 두 번은 역변환','Last pair undoes the result','最后一组给出逆变换'][locale],C.teal,16));
    if(step===4)art+=mark('square-transformation-sequences',write(365,253,['4¹⁸ × 4 = 2³⁸'],t,{size:22}));
    return art;
  }
  squareTransformationPairs.prompt=['변환을 두 번씩 묶었을 때 나오는 네 결과를 확인하고, 마지막 묶음이 무엇을 하는지 보자.','List the four pair results, then choose what the final pair must do.','列出两次合成的四种结果，再确定最后一组需要实现的变换。'];

  function subtractNegativeTerms(step,t,locale){
    let art=mark('subtraction-rewrite-negative-terms',
      label(240,64,'1 − (−2) − 3 − (−4) − 5 − (−6)',C.ink,21)+
      label(240,128,'1 + 2 − 3 + 4 − 5 + 6',C.blue,24));
    if(step===2)art+=mark('subtraction-group-by-sign',
      label(240,191,'13 − 8',C.gold,25)+write(240,258,['= 5'],t,{size:27}));
    return art;
  }
  subtractNegativeTerms.prompt=['음수를 빼는 곳을 덧셈으로 고친 뒤 양수 항과 음수 항을 묶자.',
    'Turn subtraction of negatives into addition, then group by sign.',
    '先把减负数改为加正数，再按符号分组。'];

  function twoCubeVolumes(step,t,locale){
    const cube=(x,y,a,color)=>{
      const d=a*.43;
      const pts=[[x,y],[x+a,y],[x+a,y+a],[x,y+a]];
      const back=pts.map(([u,v])=>[u+d,v-d]);
      return poly(pts,color,'#e4eef7')+poly([pts[0],pts[1],back[1],back[0]],color,'#f0f6fa')+
        poly([pts[1],pts[2],back[2],back[1]],color,'#d9e9f5');
    };
    let art=mark('cube-volumes-one-unit',
      cube(86,106,41,C.blue)+label(111,168,'1',C.blue,20)+label(255,126,'5 × 1³ = 5',C.blue,24));
    if(step===2)art+=mark('cube-volumes-two-unit',
      cube(302,100,82,C.teal)+label(343,205,'2',C.teal,20)+label(158,211,'5 × 2³ = 40',C.teal,23)+
      write(246,269,['5 + 40 = 45'],t,{size:24}));
    return art;
  }
  twoCubeVolumes.prompt=['정육면체 한 개의 부피를 구하고 같은 크기의 개수를 곱하자.',
    'Find the volume of one cube, then multiply by the number of that size.',
    '求出一个正方体的体积，再乘以同样大小的个数。'];

  function matchSharedRatioTerms(step,t,locale){
    let art=mark('ratios-match-shared-values',
      label(118,67,'y : z = 3 : 2',C.blue,24)+label(350,67,'x = 6z = 12',C.teal,23));
    if(step===2)art+=mark('ratios-scale-to-shared-x',
      label(241,144,'w : x = 4 : 3 = 16 : 12',C.gold,22)+
      write(240,251,['w : y = 16 : 3'],t,{size:25}));
    return art;
  }
  matchSharedRatioTerms.prompt=['두 관계에 같은 문자가 나오면 그 값을 먼저 맞춰 보자.',
    'Match the value of the shared term between ratios.',
    '先把两个关系式中公共项的数值统一。'];

  function primeAcuteAnglePair(step,t,locale){
    const row=(y,items,color)=>items.map((n,i)=>label(104+i*92,y,String(n),color,24)).join('');
    let art=mark('prime-angles-sum-to-ninety',
      label(240,59,'a + b = 90°',C.blue,26));
    if(step>=2)art+=mark('prime-angles-test-small-primes',
      row(115,[2,3,5,7],C.muted)+
      label(104,176,'88',C.gold,23)+label(196,176,'87',C.gold,23)+label(288,176,'85',C.gold,23)+
      [104,196,288].map(x=>segment([x-16,171],[x+16,171],C.gold,2)).join(''));
    if(step===3)art+=mark('prime-angles-eighty-three',
      label(380,176,'83',C.teal,24)+write(240,256,['b = 7'],t,{size:26}));
    return art;
  }
  primeAcuteAnglePair.prompt=['작은 예각을 작은 소수부터 대입해 다른 예각도 소수인지 확인하자.',
    'Try the smaller primes for one acute angle and test the other angle.',
    '从较小的质数开始代入一个锐角，再检验另一个角是否为质数。'];

  function positionsOfColouredTiles(step,t,locale){
    const xs=[48,105,162,219,276,333,390];
    const tile=(i,ink,fill)=>rect(xs[i],85,51,47,{fill,stroke:ink});
    let art=mark('tiles-choose-three-yellow-positions',
      xs.map((_,i)=>tile(i,i<3?C.gold:C.line,i<3?'#f3e8c5':'#fafbfc')).join('')+
      label(123,163,'C(7, 3) = 35',C.gold,20));
    if(step>=2)art+=mark('tiles-choose-two-greens',
      tile(3,C.teal,'#d8eee2')+tile(4,C.teal,'#d8eee2')+tile(5,C.ink,'#dcd0bd')+tile(6,C.blue,'#e6dcf0')+
      label(301,163,'C(4, 2) = 6',C.teal,20)+label(241,209,'2! = 2',C.blue,21));
    if(step===3)art+=mark('tiles-product-of-position-choices',write(240,268,['35 × 6 × 2 = 420'],t,{size:23}));
    return art;
  }
  positionsOfColouredTiles.prompt=['같은 색 타일은 자리만 고르고, 서로 다른 두 타일의 순서를 따로 세자.',
    'Choose positions for each repeated colour, then order the two distinct tiles.',
    '先选出同色砖的位置，再给两个不同颜色的砖排序。'];

  function nextPalindromeSpeed(step,t,locale){
    let art=mark('palindrome-next-three-digit-prefix',
      label(125,63,'159 → 160',C.blue,22)+label(351,63,'160 → 16061',C.teal,23));
    if(step===2)art+=mark('palindrome-change-per-hour',
      label(240,147,'16061 − 15951 = 110',C.ink,25)+write(241,249,['110 ÷ 2 = 55'],t,{size:26}));
    return art;
  }
  nextPalindromeSpeed.prompt=['앞 세 자리를 한 칸 늘린 뒤 뒤쪽 두 자리를 대칭으로 채우자.',
    'Advance the three-digit prefix, then reflect to complete the palindrome.',
    '将前三位增加1，再镜像补齐后两位。'];

  function evenSquareMultiplesOfThree(step,t,locale){
    let art=mark('square-roots-must-be-multiples-of-six',
      label(241,59,'2 | n²,  3 | n² ⇒ 6 | n',C.blue,24));
    if(step>=2)art+=mark('square-roots-bound-by-forty-two',
      label(240,131,'42² < 2020 < 48²',C.gold,24)+label(240,179,'6, 12, 18, …, 42',C.teal,23));
    if(step===3)art+=mark('square-roots-seven-candidates',write(240,259,['42 ÷ 6 = 7'],t,{size:26}));
    return art;
  }
  evenSquareMultiplesOfThree.prompt=['제곱수가 2와 3의 배수이면 그 제곱근은 어떤 수의 배수인지 생각해 보자.',
    'Find what divides the square root if both 2 and 3 divide its square.',
    '若平方数同时被2和3整除，判断它的平方根能被什么数整除。'];

  function integerSolutionsOfTwoSquares(step,t,locale){
    let art=mark('integer-squares-nonnegative-sum',
      label(240,63,'x²⁰²⁰ + (y − 1)² = 1',C.blue,25)+label(240,115,'0 + 1   or   1 + 0',C.gold,24));
    if(step===2)art+=mark('integer-squares-four-pairs',
      label(241,184,'(0, 0), (0, 2), (−1, 1), (1, 1)',C.teal,23)+write(240,258,['4'],t,{size:29}));
    return art;
  }
  integerSolutionsOfTwoSquares.prompt=['음이 아닌 두 정수의 합이 1이 되는 경우를 모두 적어 보자.',
    'List all ways two nonnegative integers can sum to 1.',
    '列出两个非负整数之和为1的所有情况。'];

  function sharedBookTitles(step,t,locale){
    let art=mark('books-choose-two-matching-three-other',
      note(125,53,locale,'Harold가 고른 제목','Harold’s titles','Harold 选的书')+
      note(350,53,locale,'나머지 다섯 제목','The other five titles','其余五本书')+
      label(125,106,'C(5, 2)',C.blue,24)+label(351,106,'C(5, 3)',C.gold,24));
    if(step>=2)art+=mark('books-one-hundred-selections',label(240,174,'10 × 10 = 100',C.teal,25));
    if(step===3)art+=mark('books-probability',
      label(116,223,'C(10, 5) = 252',C.blue,19)+frac(287,250,'100','252',{color:C.blue,size:20})+
      label(336,257,'=',C.muted,20)+write(412,250,[['25','63']],t,{size:23}));
    return art;
  }
  sharedBookTitles.prompt=['두 사람의 책 목록이 정확히 두 권 겹치도록 나머지 세 권도 따로 고르자.',
    'Choose the two shared titles and the three other titles separately.',
    '分别选择两本相同的书和另外三本书。'];

  function reciprocalAsTerminatingDecimal(step,t,locale){
    let art=mark('fraction-to-denominator-ten-power',
      frac(124,78,'1','20²⁰',{color:C.blue,size:24})+
      label(240,83,'=',C.muted,24)+frac(354,78,'5²⁰','10⁴⁰',{color:C.teal,size:24}));
    if(step===2)art+=mark('decimal-leading-zero-count',
      label(240,163,'5²⁰ = 95367431640625',C.blue,23)+
      note(240,202,locale,'분자의 자릿수는 14개','The numerator has 14 digits','分子有14位')+
      write(240,266,['40 − 14 = 26'],t,{size:25}));
    return art;
  }
  reciprocalAsTerminatingDecimal.prompt=['분모를 10의 거듭제곱으로 바꿔 소수점과 첫 유효 숫자 사이의 자리를 세자.',
    'Use a power of ten as the denominator and count the places before the first nonzero digit.',
    '把分母写成10的幂，再数出第一个非零数位前的0。'];

  function undoPeriodicDeletions(step,t,locale){
    let art=mark('deletions-undo-survivor-position',
      label(241,46,'k + ⌊(k − 1) ÷ (m − 1)⌋',C.blue,20)+
      note(240,81,locale,'삭제 전 자리를 복원해요','Recover the position before deletion','还原删除前的位置'));
    if(step>=2)art+=mark('deletions-reverse-position-table',
      [['2019','2523','3363','5044'],['2020','2524','3365','5047'],['2021','2526','3367','5050']]
        .map((r,i)=>r.map((n,j)=>label(60+j*119,123+i*37,n,j===3?C.teal:C.blue,19)).join('')).join(''));
    if(step===3)art+=mark('deletions-add-restored-digits',write(240,270,['4 + 2 + 5 = 11'],t,{size:24}));
    return art;
  }
  undoPeriodicDeletions.prompt=['가장 마지막 삭제부터 되돌리며 몇 칸이 앞에서 빠졌는지 세자.',
    'Undo the last deletion first and count the missing positions before each survivor.',
    '从最后一次删除开始倒推，数每个保留位置之前被删去的位数。'];

  function circlePairsByOppositeGaps(step,t,locale){
    const o=[131,142],r=93,pts=Array.from({length:10},(_,i)=>polar(o,r,90-36*i));
    let art=mark('pairings-neighbours-on-circle',circle(o,r,C.line,'#eef5fa',1.5)+
      pts.map((p,i)=>dot(...p,4.6,{fill:i%2?C.blue:C.teal})).join('')+
      note(348,95,locale,'이웃끼리만 짝을 이룸','Neighbour pairs only','只配对相邻的人')+
      label(349,129,'2',C.teal,24));
    if(step>=2)art+=mark('pairings-mark-opposite-endpoints',
      [0,1,2].map(i=>segment(pts[i],pts[i+5],C.gold,2.3)).join('')+
      label(348,176,'1 + 1 + 3 = 5',C.gold,23));
    if(step>=3)art+=mark('pairings-count-by-opposite-pairs',
      label(348,217,'5, 5, 1',C.blue,24));
    if(step===4)art+=mark('pairings-circle-total',write(347,268,['2 + 5 + 5 + 1 = 13'],t,{size:20}));
    return art;
  }
  circlePairsByOppositeGaps.prompt=['마주 보는 짝을 정한 뒤 그 사이에 남은 사람을 이웃끼리 짝지어 보자.',
    'Choose opposite pairs, then match the remaining neighbours in each gap.',
    '先选出相对配对，再把每个空段内剩下的人相邻配对。'];

  function repeatedColourDraws(step,t,locale){
    let art=mark('urn-two-of-each-colour-needed',
      [C.gold,C.blue,C.gold,C.blue].map((c,i)=>circle([86+i*103,80],22,c,i%2?'#def0fb':'#f6e5d2',2)+
        label(86+i*103,87,words(locale,i%2?'파랑':'빨강',i%2?'Blue':'Red',i%2?'蓝':'红'),c,16)).join(''));
    if(step>=2)art+=mark('urn-any-specific-order',
      frac(213,167,'1 × 2 × 1 × 2','2 × 3 × 4 × 5',{color:C.blue,size:20})+
      label(333,172,'=',C.muted,21)+frac(400,167,'1','30',{color:C.teal,size:20}));
    if(step===3)art+=mark('urn-six-compatible-orders',
      label(81,264,'C(4, 2) = 6',C.gold,18)+
      label(182,264,'6 ×',C.ink,20)+frac(253,256,'1','30',{color:C.blue,size:19})+
      label(308,264,'=',C.muted,20)+write(403,257,[['1','5']],t,{size:22}));
    return art;
  }
  repeatedColourDraws.prompt=['네 번 중 같은 색을 두 번씩 뽑는 순서를 정해 각 확률을 비교해 보자.',
    'Choose an order with two draws of each colour and compare its probability with the others.',
    '选出一种两种颜色各抽两次的次序，并与其他次序的概率比较。'];

  function unorderedTenCardHands(step,t,locale){
    let art=mark('cards-ten-ways-to-add-last',
      label(130,68,'9 + 1 → 10',C.blue,24)+note(356,69,locale,'마지막 카드는 10가지','Ten choices for the last card','最后加入的牌有10种选择'));
    if(step>=2)art+=mark('cards-hand-recurrence',
      label(119,152,'Cₖ =',C.ink,23)+frac(267,145,'Cₖ₋₁ × (53 − k)','k',{color:C.blue,size:23}));
    if(step===3)art+=mark('cards-find-missing-digit',
      label(241,222,'C₁₀ = 15820024220',C.teal,24)+write(241,273,['A = 2'],t,{size:24}));
    return art;
  }
  unorderedTenCardHands.prompt=['한 장을 마지막에 추가할 때 같은 카드 묶음이 몇 번 세어지는지 따져 보자.',
    'Count how many times each hand is obtained by adding one card last.',
    '判断最后再加一张牌时，同一手牌会被算多少次。'];

  function roundedBoxVolumeTerms(step,t,locale){
    const a=[52,175],b=[175,175],c=[220,137],d=[97,137],up=([x,y])=>[x,y-70];
    let art=mark('box-offset-faces',
      poly([a,b,up(b),up(a)],C.blue,'#e1edf6')+poly([b,c,up(c),up(b)],C.teal,'#dceee8')+
      poly([up(a),up(b),up(c),up(d)],C.blue,'#f1f6fb')+
      label(108,201,'1 × 3 × 4',C.blue,19)+
      label(345,66,'d = 12',C.blue,23)+label(345,104,'c = 38',C.teal,23));
    if(step>=2)art+=mark('box-offset-quarter-cylinders',
      segment(up(a),up(b),C.gold,4.2)+segment(b,up(b),C.gold,4.2)+label(345,153,'b = 8π',C.gold,23));
    if(step>=3)art+=mark('box-offset-eighth-spheres',
      [a,b,up(a),up(b),up(c)].map(p=>dot(...p,5,{fill:C.teal})).join('')+
      label(294,201,'a =',C.teal,22)+frac(367,194,'4π','3',{color:C.teal,size:21}));
    if(step===4)art+=mark('box-offset-coefficient-ratio',
      frac(142,258,'bc','ad',{color:C.ink,size:21})+write(353,264,['= 19'],t,{size:25}));
    return art;
  }
  roundedBoxVolumeTerms.prompt=['면·모서리·꼭짓점 주위에 추가되는 부피를 따로 구하자.',
    'Find the added volumes along faces, edges and vertices separately.',
    '分别求出各面、各棱和各顶点周围增加的体积。'];

  function remainderFromDifferenceOfSquares(step,t,locale){
    let art=mark('large-remainder-conjugate-factors',
      label(240,61,'(2¹⁰¹ + 1 + 2⁵¹)(2¹⁰¹ + 1 − 2⁵¹)',C.ink,21));
    if(step>=2)art+=mark('large-remainder-square-difference',
      label(240,132,'(2¹⁰¹ + 1)² − (2⁵¹)²',C.blue,24)+label(240,179,'= 2²⁰² + 1',C.teal,25));
    if(step===3)art+=mark('large-remainder-last-201',
      write(240,263,['202 − 1 = 201'],t,{size:25}));
    return art;
  }
  remainderFromDifferenceOfSquares.prompt=['주어진 제수를 제곱의 차를 만드는 한 인수로 써 보자.',
    'Use the divisor as one factor of a difference of squares.',
    '把给定除数作为一个平方差的因数。'];

  function floorRootAllowedIntegers(step,t,locale){
    let art=mark('floor-root-two-bounds',label(240,58,'k² ≤ 70k − 1000 < (k + 1)²',C.ink,23));
    if(step>=2)art+=mark('floor-root-close-range',
      label(240,109,'(k − 35)² ≤ 225',C.blue,23)+label(240,145,'20 ≤ k ≤ 50',C.blue,21));
    if(step>=3)art+=mark('floor-root-exclude-centre',
      label(240,193,'(k − 34)² > 155',C.gold,23)+label(240,226,'k ≤ 21   or   k ≥ 47',C.gold,21));
    if(step===4)art+=mark('floor-root-six-values',label(240,275,'20, 21, 47, 48, 49, 50',C.teal,24));
    return art;
  }
  floorRootAllowedIntegers.prompt=['제곱근의 정수 부분이 k라는 조건을 두 부등식으로 나타내자.',
    'Express the floor of the square root using two inequalities.',
    '用两个不等式表示平方根的整数部分。'];

  function orderedFactorsOfNinetySix(step,t,locale){
    let art=mark('factors-choose-where-three-goes',
      label(240,57,'96 = 3 × 2⁵',C.blue,25)+
      note(240,90,locale,'3이 들어갈 자리부터 결정','Choose the factor containing 3','先选出含质因数3的因数'));
    if(step>=2)art+=mark('factors-assign-one-two-to-others',
      note(240,144,locale,'나머지 각 자리에는 2를 하나씩','Give each other factor a 2','给其余每个因数分一个2')+
      label(240,180,'5 − (k − 1) = 6 − k',C.gold,22));
    if(step>=3)art+=mark('factors-distribute-remaining-twos',label(240,222,'k × C(5, k − 1)',C.teal,23));
    if(step===4)art+=mark('factors-sum-all-order-lengths',write(240,271,['1 + 10 + 30 + 40 + 25 + 6 = 112'],t,{size:19}));
    return art;
  }
  orderedFactorsOfNinetySix.prompt=['먼저 3이 들어갈 인수를 정하고, 남은 2를 각 인수에 나누어 주자.',
    'Choose the factor containing 3, then distribute the copies of 2.',
    '先确定含质因数3的因数，再分配各个质因数2。'];

  window.GFIELDProcessAMC10B2020=Object.freeze({
    1:subtractNegativeTerms,2:twoCubeVolumes,3:matchSharedRatioTerms,4:primeAcuteAnglePair,
    5:positionsOfColouredTiles,6:nextPalindromeSpeed,7:evenSquareMultiplesOfThree,8:rightTriangleLocations,
    9:integerSolutionsOfTwoSquares,10:sectorCone,11:sharedBookTitles,12:reciprocalAsTerminatingDecimal,
    13:antTurns,14:hexagonOverlaps,15:undoPeriodicDeletions,16:symmetricMoves,17:circlePairsByOppositeGaps,
    18:repeatedColourDraws,19:unorderedTenCardHands,20:roundedBoxVolumeTerms,21:squareAreaDifference,
    22:remainderFromDifferenceOfSquares,23:squareTransformationPairs,24:floorRootAllowedIntegers,25:orderedFactorsOfNinetySix
  });
})();
