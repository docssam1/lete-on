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
  function coneRises(step,t,locale){
    const cones=[{x:78,r:21,h:116,rim:1.34,color:C.blue,surface:'#c2d6e8',label:'3'},{x:222,r:42,h:29,rim:1.63,color:C.teal,surface:'#b9e2d9',label:'6'}];
    const bottom=242;
    const vessel=({x,r,h,rim,color,surface,label:radius})=>{
      const top=h*rim,topR=r*rim;
      const growth=step>=2?1+.18*(step===2?part(t,0,.8):1):1;
      const level=bottom-h*growth,wide=r*growth;
      const ellipse='<ellipse cx="'+x+'" cy="'+level+'" rx="'+wide+'" ry="'+wide*.22+'" fill="'+surface+'" stroke="'+color+'" stroke-width="1.5"/>';
      let art=poly([[x-wide,level],[x+wide,level],[x,bottom]],'none',surface)+ellipse+
        path([[x-topR,bottom-top],[x,bottom],[x+topR,bottom-top]],color,2)+
        '<ellipse cx="'+x+'" cy="'+(bottom-top)+'" rx="'+topR+'" ry="'+topR*.22+'" fill="none" stroke="'+color+'" stroke-width="1.5"/>'+
        segment([x,bottom-top-10],[x,bottom],C.muted,1,'4 4');
      const original=bottom-h;
      art+=segment([x-r,original],[x,original],color,1.6,step>=2?'3 3':null)+label(x-r/2,original-8,radius,color,16);
      if(step>=2){
        const ballY=bottom-7*Math.hypot(h,r)/r;
        art+=dot(x,ballY,7,{fill:'#fff4df',stroke:C.gold,width:1.4})+
         segment([x+r+12,original],[x+r+12,level],C.gold,2.1)+
         segment([x+r+8,original],[x+r+16,original],C.gold,1.5)+
         segment([x+r+8,level],[x+r+16,level],C.gold,1.5);
      }
      return art;
    };
    let art=mark('equal-cone-volumes',cones.map(vessel).join('')+
      note(382,96,locale,'처음 액체의 부피가 같아요','Equal starting volumes','初始体积相同')+
      label(382,131,'h₁ : h₂ = 4 : 1',C.blue,20));
    if(step>=2)art+=mark('same-cone-volume-scale',note(383,166,locale,'두 높이에 같은 배율 적용','Same height scale factor','高度乘相同的倍数')+
      note(150,276,locale,'달라진 수면을 확대해 표시했어요','Rise exaggerated for clarity','液面升幅已放大显示'));
    if(step===3)art+=mark('cone-rise-ratio',label(382,222,'Δh₁ : Δh₂ = 4 : 1',C.teal,22));
    return art;
  }
  coneRises.prompt=['처음 수면의 높이를 비교하고, 구슬을 넣은 뒤 같은 배율로 변하는지 살펴보자.',
    'Compare the initial liquid heights, then see how both change when the marbles are added.',
    '先比较初始液面高度，再观察放入小球后的变化。'];

  function tetrahedronVolume(step,t,locale){
    const a=[145,210],b=[77,161],c=[255,210],d=[145,59];
    let art=poly([a,c,d],C.blue,'#e9f0f8')+path([c,b,d],C.blue,1.7)+
      segment(a,b,C.gold,2)+[[a,'A',-5,18],[b,'B',-12,-4],[c,'C',12,6],[d,'D',0,-11]].map(([p,n,x,y])=>vertex(p,n,x,y)).join('');
    art+=mark('three-perpendicular-edges',path([[145,195],[159,195],[159,210]],C.teal,1.8)+
      label(102,196,'2',C.gold,17)+label(200,230,'3',C.blue,17)+label(135,134,'4',C.blue,17)+
      note(382,100,locale,'A에서 만나는 세 모서리','Three edges meeting at A','过 A 的三条棱')+
      label(383,132,'AB ⟂ AC, AD',C.teal,18));
    if(step>=2)art+=mark('right-triangle-base',poly([a,c,d],C.teal,'#dff0eb',1.5)+
      draw(a,b,step===2?part(t,0,.8):1,C.gold,3)+path([[145,195],[159,195],[159,210]],C.teal,1.8)+vertex(a,'A',-5,18)+vertex(c,'C',12,6)+vertex(d,'D',0,-11)+
      label(382,172,'3 × 4 ÷ 2 = 6',C.teal,20));
    if(step===3)art+=mark('tetrahedron-volume',write(384,233,['6 × 2 ÷ 3 = 4'],t,{size:20}));
    return art;
  }
  tetrahedronVolume.prompt=['세 변의 길이로 먼저 직각을 확인하고, 밑면 ACD와 높이 AB를 구분해 보자.',
    'Use the lengths to check the right angles, then identify base ACD and height AB.',
    '用棱长先验证直角，再找出底面 ACD 和高 AB。'];

  function parabolaPairs(step,t,locale){
    const at=([x,y])=>[145+39*x,245-21*y];
    const curve=(m,b,col)=>path(Array.from({length:41},(_,i)=>{const x=-2.7+.135*i;return at([x,m*x*x+b]);}),col,2.5);
    let art=segment(at([-2.9,0]),at([2.9,0]),C.line,1.4)+segment(at([0,-.3]),at([0,10]),C.line,1.4)+
      curve(1.28,1.05,C.teal)+curve(.45,3.6,C.blue)+
      vertex(at([0,1.05]),'B',13,6,C.teal)+vertex(at([0,3.6]),'D',13,4,C.blue);
    art+=mark('parabola-coefficient-equation',label(374,102,'(A − C)x² = D − B',C.blue,20)+
      note(374,133,locale,'두 식에 같은 x를 대입','Same x in both equations','两个方程代入同一个 x'));
    if(step>=2){
      const x=Math.sqrt(2.55/.83);
      art+=mark('two-parabola-intersections',[-x,x].map(value=>{
        const p=at([value,1.28*value*value+1.05]);
        return draw(at([value,0]),p,step===2?part(t,0,.8):1,C.gold,1.8)+dot(...p,4,{fill:C.gold});
      }).join('')+label(376,176,'A > C  ⇒  D > B',C.teal,20));
    }
    if(step===3)art+=mark('parabola-pair-count',write(381,233,['15 × 6 = 90'],t,{size:23}));
    return art;
  }
  parabolaPairs.prompt=['한 포물선의 폭과 꼭짓점 높이를 다른 포물선과 비교해 보자.',
    'Compare the width and vertex height of the two parabolas.',
    '比较两条抛物线的开口宽窄与顶点高度。'];

  function trapezoidSimilarity(step,t,locale){
    const x=86-66**2/86,y=Math.sqrt(66**2-(86-x)**2);
    const at=([u,v])=>[42+2.64*u,239-2.64*v];
    const [a,b,c,d,o,p]=[[0,0],[86,0],[x+43,y],[x,y],
      [x+(86-x)/3,2*y/3],[(x+86)/2,y/2]].map(at);
    const squareAt=(center,one,two)=>{
      const n=(from,to)=>blend(from,to,10/Math.hypot(to[0]-from[0],to[1]-from[1]));
      const j=n(center,one),k=n(center,two);
      return path([j,[j[0]+k[0]-center[0],j[1]+k[1]-center[1]],k],C.teal,1.4);
    };
    let art=poly([a,b,c,d],C.blue,'#f0f5fa')+segment(a,c,C.muted,1.5)+segment(b,d,C.muted,1.5);
    if(step>=2)art+=poly([d,b,a],C.blue,'#dbe7f5',1.4)+poly([p,b,c],C.teal,'#dceee9',1.4);
    if(step>=3)art+=segment(a,c,C.muted,1.5)+segment(o,p,C.gold,3.2);
    art+=mark('trapezoid-altitude-parallels',draw(p,c,step===1?part(t,0,.8):1,C.teal,2.2)+squareAt(p,c,b)+squareAt(d,a,b)+
      [[a,'A',-9,18],[b,'B',11,18],[c,'C',9,-9],[d,'D',-10,-9],[o,'O',-14,1],[p,'P',9,16]].map(([v,n,dx,dy])=>vertex(v,n,dx,dy)).join('')+
      label(381,102,'CP ∥ AD',C.teal,22));
    if(step>=2)art+=mark('trapezoid-two-right-triangles',label(381,139,'AD : CP = 2 : 1',C.blue,19)+label(382,165,'AB = 86',C.blue,19));
    if(step>=3)art+=mark('trapezoid-diagonal-ratio',label(383,198,'DO = 22, BD = 66',C.gold,19));
    if(step===4)art+=mark('trapezoid-side-length',label(382,242,'AD = 4√190',C.teal,23));
    return art;
  }
  trapezoidSimilarity.prompt=['BD의 중점 P에서 높이 CP를 그어 평행선과 닮은 삼각형을 찾아보자.',
    'Draw CP from midpoint P and find the parallel lines and similar triangles.',
    '从 BD 的中点 P 画出 CP，找出平行线和相似三角形。'];

  function fourSemicircles(step,t,locale){
    const center=[146,155],u=18,at=([x,y])=>[center[0]+u*x,center[1]-u*y];
    const os=[[3,0],[0,3],[-3,0],[0,-3]].map(at),r=3*u;
    let art=segment(at([-6.6,0]),at([6.6,0]),C.line,1.2)+segment(at([0,-6.6]),at([0,6.6]),C.line,1.2)+
      segment(at([-6,-6]),at([6,6]),C.muted,1.2,'4 5')+segment(at([-6,6]),at([6,-6]),C.muted,1.2,'4 5');
    art+=mark('absolute-value-first-sector',poly([center,at([5.6,-5.6]),at([5.6,5.6])],'none','#ebf2f9')+
      note(381,99,locale,'양의 x축을 포함한 부분','Positive x-axis sector','含 x 轴正半轴的区域')+
      label(379,132,'x² + y² = 6x',C.blue,20));
    if(step>=2)art+=mark('absolute-value-circle',arc(os[0],r,-90,-90+180*(step===2?part(t,0,.88):1),C.teal)+
      dot(...os[0],3.6,{fill:C.teal})+label(381,168,'(x − 3)² + y² = 9',C.teal,19));
    if(step>=3)art+=mark('four-reflected-semicircles',poly([[3,3],[-3,3],[-3,-3],[3,-3]].map(at),C.gold,'#f8ead7',1.9)+
      os.map((o,i)=>arc(o,r,90*i-90,90*i+90,C.teal)).join('')+
      label(381,203,'6² + 4 × (π × 3² ÷ 2)',C.gold,17));
    if(step===4)art+=mark('semicircle-region-area',label(381,248,'36 + 18π',C.blue,23));
    return art;
  }
  fourSemicircles.prompt=['절댓값의 부호가 같은 부분부터 원의 방정식으로 바꿔 보자.',
    'Start where the two expressions inside absolute values are both nonnegative.',
    '先从两个绝对值内的式子都非负的区域入手。'];

  function equiangularHexagon(step,t,locale){
    const k=Math.sqrt(3), at=([x,y])=>[146+6.35*x,154-6.35*y];
    const top=at([0,16]),left=at([-8*k,-8]),right=at([8*k,-8]);
    const leftDown=at([-18,6*k]),rightDown=at([18,6*k]),bottom=at([0,-12*k]);
    const skew=(16-12*k)/2;
    const a=at([(16-skew)/k,skew]),b=at([(16-6*k)/k,6*k]),c=at([(6*k-16)/k,6*k]),
      d=at([(skew-16)/k,skew]),e=at([(8-12*k)/k,-8]),f=at([(12*k-8)/k,-8]);
    let art=poly([a,b,c,d,e,f],C.blue,'#edf4fb')+
      [[a,'A',9,-2],[b,'B',9,-6],[c,'C',-9,-6],[d,'D',-9,-4],[e,'E',-8,16],[f,'F',8,16]].map(([v,n,x,y])=>vertex(v,n,x,y)).join('');
    art+=mark('equiangular-hexagon-interior',arc(a,17,120,240,C.blue)+
      segment(a,polar(a,31,300),C.gold,1.4)+arc(a,22,240,300,C.gold)+label(379,93,'120° → 60°',C.blue,22)+
      note(380,122,locale,'한 변 건너 세 변을 연장','Extend every other side','延长三条相间的边'));
    if(step>=2)art+=mark('equiangular-two-triangles',poly([top,left,right],C.teal,'none',1.8)+poly([leftDown,rightDown,bottom],C.gold,'none',1.8)+
      label(379,158,'y + 2x',C.teal,18)+label(379,185,'x + 2y',C.gold,18));
    if(step>=3)art+=mark('equiangular-triangle-sides',label(381,216,'16√3, 36',C.blue,21));
    if(step===4)art+=mark('equiangular-hexagon-perimeter',label(380,258,'x + y = 36 + 16√3',C.teal,21));
    return art;
  }
  equiangularHexagon.prompt=['육각형의 변을 하나씩 건너 연장해 두 정삼각형을 만들어 보자.',
    'Extend alternating sides of the hexagon to construct two equilateral triangles.',
    '延长六边形中相间的边，构造两个等边三角形。'];

  function frogGrid(step,t,locale){
    const at=([x,y])=>[69+73*x,87+69*y],center=at([1,1]),north=at([1,0]);
    let art='';
    for(let y=0;y<3;y++)for(let x=0;x<3;x++){
      const p=at([x,y]),corner=x!==1&&y!==1;
      art+=rect(p[0]-28,p[1]-26,56,52,{fill:corner?'#f8ead7':'#edf4fb',stroke:corner?C.gold:C.line,rx:5});
    }
    art+=mark('frog-first-edge-midpoint',draw(center,north,step===1?part(t,0,.75):1,C.teal)+
      dot(...center,6,{fill:C.teal})+dot(...north,5,{fill:C.teal})+
      note(380,83,locale,'변의 가운데 칸으로 첫 이동','First hop to an edge midpoint','第一跳到边的中间格'));
    if(step>=2)art+=mark('frog-two-hop-arrivals',draw(north,at([0,0]),step===2?part(t,0,.8):1,C.gold)+
      draw(north,at([2,0]),step===2?part(t,.1,.9):1,C.gold)+
      path([north,[169,47],[258,47],[258,272],[142,272],at([1,2])],C.muted,1.6)+
      label(368,126,'2',C.gold,18)+frac(427,120,'8','16',{color:C.blue,size:17}));
    if(step>=3)art+=mark('frog-three-hop-arrivals',label(368,172,'3',C.gold,18)+frac(427,166,'8','64',{color:C.blue,size:17}));
    if(step===4)art+=mark('frog-four-hop-total',label(368,217,'4',C.gold,18)+frac(427,211,'40','256',{color:C.blue,size:17})+
      label(385,265,'P =',C.teal,19)+frac(431,259,'25','32',{color:C.teal,size:19}));
    return art;
  }
  frogGrid.prompt=['처음 모서리에 도착하는 경로를 두 번째, 세 번째, 네 번째 이동으로 나누어 보자.',
    'Separate paths by whether they first reach a corner on hop two, three or four.',
    '按第二、第三或第四跳首次到达角格来分类。'];

  function perpendicularLinePairs(step,t,locale){
    const a=1.6,den=1+a*a,at=([x,y])=>[145+26*x,151-26*y];
    const point=(u,v)=>at([(u+a*v)/den,(a*u-v)/den]);
    const corners=[[2*a,a],[2*a,-a],[-2*a,-a],[-2*a,a]].map(([u,v])=>point(u,v));
    const first=[-2*a,2*a].map(u=>[point(u,-4.5),point(u,4.5)]);
    const second=[-a,a].map(v=>[point(-6,v),point(6,v)]);
    let art=segment(at([-4.5,0]),at([4.5,0]),C.line,1.4)+segment(at([0,-4]),at([0,4]),C.line,1.4);
    art+=mark('four-rectangle-bounding-lines',first.map(([p,q])=>draw(p,q,step===1?part(t,0,.8):1,C.blue,2)).join('')+
      second.map(([p,q])=>draw(p,q,step===1?part(t,.13,.92):1,C.teal,2)).join('')+
      label(380,90,'x + ay = ±2a',C.blue,19)+label(380,120,'ax − y = ±a',C.teal,19));
    if(step>=2)art+=mark('line-pairs-right-angle',poly(corners,C.gold,'#f6ead4',2)+
      label(346,159,'a ×',C.ink,19)+frac(393,153,'−1','a',{color:C.blue,size:17})+label(440,159,'= −1',C.teal,19));
    if(step>=3)art+=mark('rectangle-parallel-distances',frac(333,207,'4a','√(a² + 1)',{color:C.blue,size:14})+
      frac(441,207,'2a','√(a² + 1)',{color:C.teal,size:14}));
    if(step===4)art+=mark('perpendicular-lines-area',frac(389,257,'8a²','a² + 1',{color:C.gold,size:19}));
    return art;
  }
  perpendicularLinePairs.prompt=['제곱식을 네 직선으로 바꾸고, 평행선 사이의 거리를 구해 보자.',
    'Write the squared equations as four lines and find the separations of the parallel pairs.',
    '把平方方程化为四条直线，再求两组平行线的距离。'];

  function colouredChips(step,t,locale){
    const colors={R:'#ad3f3b',B:'#325e93',G:'#237957'};
    const board=(cx,codes,show)=>{
      let body='';
      for(let y=0;y<3;y++)for(let x=0;x<3;x++){
        const u=cx+(x-1)*39,v=153+(y-1)*39,ch=codes[3*y+x];
        body+=rect(u-19.5,v-19.5,39,39,{fill:'#f7f9fc',stroke:C.line,rx:2});
        if(ch==='R'||show)body+=dot(u,v,11,{fill:colors[ch]})+label(u,v+4,ch,C.paper,12);
      }
      return body;
    };
    let art=mark('centre-chip-corner-choices',board(105,'RGRBRBGBG',step>=2)+
      board(290,'RBGGRBBGR',step>=3)+
      note(105,70,locale,'같은 변','Same side','同一边')+note(290,70,locale,'대각선','Diagonal','对角线')+
      label(105,240,'4',C.blue,21)+label(290,240,'2',C.blue,21));
    if(step>=2)art+=mark('same-side-chip-completions',note(105,265,locale,'나머지 두 색은 교환 가능','Swap the other two colours','可互换另两色'));
    if(step>=3)art+=mark('diagonal-chip-completions',note(290,265,locale,'이 경우도 두 가지','Two completions here too','也有两种填法'));
    if(step===4)art+=mark('coloured-chip-total',label(409,150,'3 × (4 + 2)',C.teal,18)+write(410,183,['× 2 = 36'],t,{size:18}));
    return art;
  }
  colouredChips.prompt=['가운데와 같은 색이 들어가는 두 모서리를 먼저 정하자.',
    'First choose the two corners matching the colour in the centre.',
    '先选出与中心格同色的两个角格。'];

  window.GFIELDProcessAMC10A2021=Object.freeze({
    12:coneRises,13:tetrahedronVolume,15:parabolaPairs,17:trapezoidSimilarity,
    19:fourSemicircles,21:equiangularHexagon,23:frogGrid,
    24:perpendicularLinePairs,25:colouredChips
  });
})();
