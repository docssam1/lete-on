(() => {
  'use strict';
  const {C,text,line,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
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

  window.GFIELDProcessAMC10B2020=Object.freeze({
    8:rightTriangleLocations,10:sectorCone,13:antTurns,14:hexagonOverlaps,
    16:symmetricMoves,21:squareAreaDifference,23:squareTransformationPairs
  });
})();
