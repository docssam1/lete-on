(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const common=window.GFIELDProcessAMC10B2019;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const note=(x,y,locale,ko,en,zh)=>label(x,y,[ko,en,zh][locale],C.muted,16);
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const shape=(tag,points,color,fill,width)=>'<'+tag+' points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const poly=(points,color,fill='none',width=2)=>shape('polygon',points,color,fill,width);
  const path=(points,color,width=2)=>shape('polyline',points,color,'none',width);
  const point=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,15);
  const polar=([x,y],r,a)=>[x+r*Math.cos(a*Math.PI/180),y-r*Math.sin(a*Math.PI/180)];
  const arc=(o,r,a,b)=>Array.from({length:25},(_,i)=>polar(o,r,mix(a,b,i/24)));

  function halfTurn(step,t){
    const at=([x,y])=>[154+23*x,148-23*y],o=at([0,0]),a=[-2,1],b=[-1,4];
    const [ap,bp]=[a,b].map(([x,y])=>[-x,-y]);
    let art=seg(at([-5,0]),at([5,0]),C.line,1.5)+seg(at([0,-5]),at([0,5]),C.line,1.5);
    art+=mark('rotation-opposite-coordinates',seg(at(a),at(b),C.blue,3)+seg(at(ap),at(bp),C.gold,3)+
      point(at(a),'A',-12,8,C.blue)+point(at(b),'B',-9,-10,C.blue)+point(at(ap),'A′',14,-1,C.gold)+point(at(bp),'B′',12,8,C.gold)+
      label(370,110,'(x, y) → (−x, −y)',C.blue,20));
    if(step===2)art+=mark('rotation-clockwise-half-turn',path(arc(o,48,153,153-180*progress(step,2,t)),C.teal,2.8)+
      point(o,'O',-11,14,C.teal)+write(375,191,['180°'],t,{size:25}));
    return art;
  }
  halfTurn.prompt=['원점을 중심으로 선분을 반 바퀴 돌려 두 끝점이 어디로 가는지 보자.','Turn the segment halfway around the origin and follow both endpoints.','把线段绕原点旋转半周，观察两个端点的像。'];

  function roadRoutes(step,t,locale){
    const city='ABCDEFGHIJKL',p=Array.from(city,(_,i)=>[55+i%4*80,61+Math.floor(i/4)*80]);
    const at=s=>p[city.indexOf(s)];
    const all=['AB','BC','CD','EF','FG','GH','IJ','JK','KL','AE','EI','BF','FJ','CG','GK','DH','HL'];
    const removed=['AE','HL','BC','JK'];
    const routes=['ABFGKL','FEIJF','GCDHG'];
    const sample='ABFEIJFGCDHGKL';
    const edge=(edge,c,w,dash)=>seg(at(edge[0]),at(edge[1]),c,w,dash);
    const odd=new Set('ABCEHJKL');
    let art=all.map(e=>edge(e,C.line,2)).join('');
    art+=mark('road-route-degree-parity',[...'AL'].map(n=>dot(...at(n),13,{fill:'#d7ecea',stroke:C.teal})).join('')+
      label(403,63,['출발·도착은 홀수','Odd at A and L','A、L 的度数为奇数'][locale],C.teal,15));
    if(step>=2)art+=mark('road-route-eight-endpoints',[...odd].filter(n=>n!=='A'&&n!=='L').map(n=>dot(...at(n),11,{fill:'#f3e1cf',stroke:C.gold})).join('')+
      label(402,110,['빠지는 도로의 끝점 8개','8 road endpoints','停用道路的端点有 8 个'][locale],C.gold,15));
    if(step>=3)art+=mark('road-route-four-omissions',removed.map(e=>edge(e,C.gold,3,'6 4')).join('')+
      label(403,158,'AE, HL, BC, JK',C.gold,17));
    if(step===4){
      const colours=[C.blue,'#785090',C.teal];
      const groups=routes.map((route,i)=>path([...route].map(at),colours[i],4)).join('');
      const covered=progress(step,4,t)*(sample.length-1),edgeNo=Math.min(sample.length-2,Math.floor(covered));
      const [u,v]=[at(sample[edgeNo]),at(sample[edgeNo+1])];
      art+=mark('road-route-two-loop-directions',groups+
        dot(mix(u[0],v[0],covered-edgeNo),mix(u[1],v[1],covered-edgeNo),6,{fill:C.gold,stroke:C.paper,width:1.5})+
        write(398,221,['2 × 2 = 4'],t,{size:21}));
    }
    return art+p.map((pos,i)=>point(pos,city[i],0,-15,C.ink)).join('');
  }
  roadRoutes.prompt=['사용하지 않는 네 도로를 표시한 다음, 주 경로에 붙은 두 순환을 찾아보자.','Mark the four omitted roads, then find the two loops attached to the main path.','标出四条停用的道路，再找出接在主路径上的两个回路。'];

  function cubePairs(step,t,locale){
    const vertices=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
    const at=([x,y,z])=>[57+133*x+51*y,238-32*y-120*z];
    const edges=vertices.flatMap((v,i)=>[1,2,4].filter(bit=>(i&bit)===0).map(bit=>[v,vertices[i+bit],bit]));
    const colour={1:C.blue,2:C.gold,4:C.teal};
    let art=edges.map(([a,b,n])=>seg(at(a),at(b),step>=3?colour[n]:C.line,step>=3?3:2)).join('');
    art+=mark('cube-coplanar-edge-types',label(382,80,['만나거나 평행','Intersecting or parallel','相交或平行'][locale],C.blue,19));
    if(step>=2)art+=mark('cube-intersecting-edge-pairs',edges.filter(([a])=>a.every(x=>x===0)).map(([a,b])=>
      draw(at(a),at(b),progress(step,2,t),C.ink,3.1)).join('')+dot(...at(vertices[0]),5,{fill:C.ink})+
      label(382,133,'8 × 3 = 24',C.ink,21));
    if(step===3)art+=mark('cube-parallel-edge-pairs',label(382,180,'3 × 6 = 18',C.gold,21)+write(382,233,['24 + 18 = 42'],t,{size:21}));
    return art;
  }
  cubePairs.prompt=['한 꼭짓점에서 만나는 모서리 쌍을 센 다음, 방향별로 평행한 모서리를 묶어 보자.','Count pairs meeting at a vertex, then group parallel edges by direction.','先数同一顶点处相交的棱对，再按方向把平行棱分组。'];

  function adjacentTriangles(step,t){
    const at=([x,y])=>[156+112*x,238-112*y];
    const [a,b,c,d]=[[0,0],[-1,0],[-1,1],[-1+Math.SQRT1_2/2,1+Math.SQRT1_2/2]].map(at);
    let art=poly([a,b,c],C.blue,'#f2f6fa')+poly([a,c,d],C.gold,'#f8f0e6')+
      point(a,'A',11,12)+point(b,'B',-10,12)+point(c,'C',-11,1)+point(d,'D',8,-11);
    const rightAtB=path([[b[0],b[1]-10],[b[0]+10,b[1]-10],[b[0]+10,b[1]]],C.blue,1.2);
    const rightAtC=path([[c[0]+7,c[1]-7],[c[0]+14,c[1]],[c[0]+7,c[1]+7]],C.gold,1.2);
    art+=rightAtB+rightAtC;
    art+=mark('equal-perimeters-common-side',draw(a,c,progress(step,1,t),C.teal,3.2)+
      label(356,77,'AC = √2',C.teal,19)+label(356,105,'AD + CD = 2',C.teal,19));
    if(step>=2)art+=mark('equal-perimeters-hypotenuse',label(354,144,'AD² − CD² = 2',C.gold,20)+
      frac(328,176,3,2,{color:C.gold,size:15})+frac(400,176,1,2,{color:C.gold,size:15})+
      label(285,180,'AD',C.gold,15)+label(373,180,'CD',C.gold,15));
    if(step>=3)art+=mark('equal-perimeters-angle-split',path(arc(a,35,135-Math.asin(1/3)*180/Math.PI,135),C.gold,2.5)+
      path(arc(a,47,135,180),C.blue,2.5)+label(a[0]-19,a[1]-41,'θ',C.gold,15)+label(a[0]-53,a[1]-20,'45°',C.blue,15)+
      label(341,219,'sin θ =',C.blue,20)+frac(409,214,1,3,{color:C.blue,size:15}));
    if(step===4)art+=mark('equal-perimeters-double-angle',label(328,260,'cos 2θ =',C.teal,21)+frac(410,254,7,9,{color:C.teal}));
    return art;
  }
  adjacentTriangles.prompt=['공통인 빗변을 기준으로 두 삼각형의 둘레를 비교하고, ∠BAD를 두 각으로 나눠 보자.','Compare the two perimeters across the shared side, then split ∠BAD into two angles.','利用公共边比较两个周长，再把 ∠BAD 分成两个角。'];

  function lilyPads(step,t,locale){
    const p=Array.from({length:12},(_,n)=>[46+n%6*80,68+Math.floor(n/6)*138]);
    const predator=new Set([3,6]);
    const values={1:[1,2],2:[3,4],4:[3,8],5:[3,16],7:[3,32],8:[3,64],9:[9,128],10:[15,256]};
    let art=p.map(([x,y],n)=>rect(x-18,y-12,36,24,{fill:n===10?'#d9eeea':C.paper,stroke:n===10?C.teal:C.line,rx:7})+
      label(x,y+5,n,n===10?C.teal:C.ink,15)).join('');
    art+=mark('lily-pad-predator-states',[...predator].map(n=>{
      const [x,y]=p[n];
      return seg([x-14,y-9],[x+14,y+9],C.gold,1.8)+seg([x+14,y-9],[x-14,y+9],C.gold,1.8)+label(x,y+39,'0',C.gold,16);
    }).join('')+label(p[0][0],105,'1',C.blue,16));
    const incoming=(from,to,rise,offset,color,strokeProgress)=>{
      const x1=p[from][0]+8,x2=p[to][0]+offset,y=p[to][1]-17;
      const curve='<path d="M '+x1+' '+y+' Q '+((x1+x2)/2)+' '+(y-rise)+' '+x2+' '+y+
        '" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round" pathLength="100" '+
        'stroke-dasharray="100" stroke-dashoffset="'+(100*(1-strokeProgress))+'"/>';
      const head=strokeProgress>=.94?path([[x2-8,y-2],[x2,y],[x2-3,y-8]],color,2):'';
      return group(curve+head,'data-jump-from="'+from+'" data-jump-to="'+to+'"');
    };
    const number=(n,c)=>frac(p[n][0],p[n][1]+30,...values[n],{color:c,size:15});
    if(step>=2)art+=mark('lily-pad-two-incoming-jumps',
      incoming(0,2,56,-10,C.gold,progress(step,2,t))+
      incoming(1,2,26,9,C.blue,progress(step,2,t))+
      [1,2,4,5].map(n=>number(n,n===2?C.teal:C.blue)).join('')+
      label(145,135,'p₂ =',C.teal,18)+frac(178,130,1,2,{color:C.gold,size:15})+
      label(215,135,'· p₀ +',C.gold,17)+frac(253,130,1,2,{color:C.blue,size:15})+
      label(290,135,'· p₁ =',C.blue,17)+frac(328,130,3,4,{color:C.teal,size:15})+
      label(248,165,['0번에서 두 칸, 1번에서 한 칸','Two pads from 0, or one pad from 1','从第 0 片跳两片，或从第 1 片跳一片'][locale],C.ink,15));
    if(step===3)art+=mark('lily-pad-target-probability',
      incoming(8,10,30,-10,C.gold,progress(step,3,t))+
      incoming(9,10,15,9,C.blue,progress(step,3,t))+
      [7,8,9,10].map(n=>number(n,n===10?C.teal:C.blue)).join(''));
    return art;
  }
  lilyPads.prompt=['포식자가 있는 연잎의 확률을 0으로 두고, 앞 두 연잎에서 오는 확률을 더해 보자.','Set the predator pads’ probabilities to zero and add the two possible incoming jumps.','把有捕食者的荷叶的概率设为零，再合并两种跳入的概率。'];

  function complexRoots(step,t){
    const o=[142,147],r=99;
    let art=seg([25,147],[261,147],C.line,1.6)+seg([142,29],[142,265],C.line,1.6);
    art+=mark('complex-unit-circle',dot(...o,r,{fill:'none',stroke:C.blue})+label(376,84,'|z| = 1',C.blue,23));
    if(step>=2)art+=mark('complex-square-arguments',[60,-60].map(a=>draw(o,polar(o,r,a),progress(step,2,t),C.gold,2.4)).join('')+
      label(375,145,'arg(z²) = ±60°',C.gold,22));
    if(step===3)art+=mark('complex-four-square-roots',[30,210,-30,150].map(a=>draw(o,polar(o,r,a),progress(step,3,t),C.teal,2.6)+
      dot(...polar(o,r,a),4.6,{fill:C.teal})).join('')+write(375,211,['2 × 2 = 4'],t,{size:24}));
    return art;
  }
  complexRoots.prompt=['먼저 z²의 방향 두 개를 표시한 뒤, 각 방향에서 z의 가능한 방향을 찾아보자.','Mark the two arguments of z², then find the two arguments of z for each one.','先标出 z² 的两个辐角，再分别找出 z 的两个辐角。'];

  function pyramidSection(step,t){
    const at=([x,y,z])=>[102+37*x-20*y,241-14*x-10*y-31*z];
    const [a,b,c,d,e,p,q,r,m]=[[0,0,0],[3,0,0],[3,3,0],[0,3,0],[0,0,6],[2,0,2],[0,2,2],[1,1,4],[1,1,2]].map(at);
    let art=poly([a,b,c,d],C.line,'#f2f6fa')+seg(e,b,C.blue)+seg(e,c,C.blue)+seg(e,d,C.blue)+
      [a,b,c,d,e].map((p,i)=>point(p,'ABCDE'[i],i===3?-12:10,i===4?-8:12)).join('');
    art+=mark('pyramid-base-and-altitude',draw(a,e,progress(step,1,t),C.gold,2.4)+
      label(370,65,'AB = AD = 3',C.blue,19)+label(370,99,'AE = 6',C.gold,19));
    if(step>=2)art+=mark('pyramid-three-section-points',poly([p,q,r],C.teal,'#d9eeea')+point(p,'P',14,5)+point(q,'Q',-12,5)+point(r,'R',12,-5)+
      label(377,142,'(2, 0, 2)   (0, 2, 2)',C.teal,17)+label(377,169,'(1, 1, 4)',C.teal,17));
    if(step===3)art+=mark('pyramid-section-perpendicular',draw(m,r,progress(step,3,t),C.gold,2.8)+dot(...m,4,{fill:C.gold})+
      label(374,205,'PQ = 2√2',C.blue,19)+write(373,250,['2√2 × 2 ÷ 2 = 2√2'],t,{size:17}));
    return art;
  }
  pyramidSection.prompt=['세 모서리 위에 P, Q, R을 찍고, R에서 PQ의 중점까지 수선을 표시해 보자.','Locate P, Q and R on their edges, then mark the perpendicular from R to the midpoint of PQ.','在相应棱上标出 P、Q、R，再标出 R 到 PQ 中点的垂线。'];

  function projectedCube(step,t,locale){
    const o=[143,145],r=96,c=[0,60,120,180,240,300].map(a=>polar(o,r,a));
    let art=seg([30,145],[258,145],C.line)+seg([143,29],[143,264],C.line);
    art+=mark('projection-linear-three-directions',[0,2,4].map(i=>draw(o,c[i],progress(step,1,t),C.blue,2.5)).join('')+
      label(373,85,'a + bω + cω²',C.blue,22));
    if(step>=2)art+=mark('projection-six-unit-images',poly(c,C.teal,step===3?'#d9eeea':'none')+
      c.map((p,i)=>point(p,['1','−ω²','ω','−1','ω²','−ω'][i],i<2||i===5?13:-14,i<3?-7:14,C.teal)).join('')+
      label(374,149,['정육각형','Regular hexagon','正六边形'][locale],C.teal,21));
    if(step===3)art+=mark('projection-six-equilateral-triangles',c.map(p=>seg(o,p,C.teal,1.1)).join('')+
      label(334,217,'6 ×',C.blue,21)+frac(386,210,'√3',4,{color:C.blue})+label(423,217,'=',C.blue)+frac(468,210,'3√3',2,{color:C.teal,size:16}));
    return art;
  }
  projectedCube.prompt=['정육면체의 여덟 꼭짓점이 어디로 옮겨지는지 복소평면에 표시해 보자.','Plot the images of the eight cube vertices in the complex plane.','在复平面上标出正方体八个顶点的像。'];

  function centroidAreas(step,t){
    const v=Math.sqrt(3),b=[2,0],c=[0,0],d=[-3*v,3];
    const apex=[(b[0]+d[0])/2+v*(d[1]-b[1])/2,(b[1]+d[1])/2-v*(d[0]-b[0])/2];
    const at=([x,y])=>[178+28*x,262-28*y];
    const [pa,pb,pc,pd]=[apex,b,c,d].map(at);
    const centroid=(...points)=>[0,1].map(i=>points.reduce((s,p)=>s+p[i],0)/3);
    const centres=[centroid(pa,pb,pc),centroid(pb,pc,pd),centroid(pa,pc,pd)];
    let art=poly([pa,pb,pc,pd],C.blue,'#f3f7fa')+point(pa,'A',9,-9)+point(pb,'B',11,9)+point(pc,'C',0,17)+point(pd,'D',-10,9);
    art+=mark('centroid-equilateral-pair',poly(centres,C.gold)+poly([pa,pb,pd],C.teal)+
      label(379,71,'△ABD',C.teal,21));
    if(step>=2)art+=mark('centroid-cosine-diagonal',draw(pb,pd,progress(step,2,t),C.blue,2.6)+
      path(arc(pc,24,0,150),C.gold,1.8)+label(159,229,'θ',C.gold,17)+label(205,279,'2',C.blue,16)+
      label(89,222,'6',C.blue,16)+label(377,128,'BD² = 40 − 24 cos θ',C.blue,18));
    if(step>=3)art+=mark('centroid-area-sum',poly([pa,pb,pd],C.teal,'#d9eeea')+poly([pb,pc,pd],C.gold,'#f3e1cf')+
      poly(centres,C.gold)+label(378,183,'10√3 + 12 sin(θ − 60°)',C.gold,17));
    if(step===4)art+=mark('centroid-maximum-area',label(378,224,'θ = 150°',C.teal,19)+write(378,265,['12 + 10√3'],t,{size:23}));
    return art;
  }
  centroidAreas.prompt=['세 무게중심이 만든 삼각형과 ABD의 변을 비교한 뒤, 대각선 BD 양쪽 넓이를 더해 보자.','Compare the sides of the centroid triangle with those of ABD, then add the areas across BD.','比较重心三角形与 ABD 的边，再把 BD 两侧的面积相加。'];

  function alternatingSymmetricTerms(step,t,locale){
    let art=mark('alternating-terms-equal-at-reflection',
      label(240,52,'f(1 − x) = f(x)',C.blue,26)+
      frac(126,113,'k','2019',{color:C.blue,size:21})+label(240,120,'↔',C.muted,24)+
      frac(354,113,'2019 − k','2019',{color:C.teal,size:21}));
    if(step>=2)art+=mark('alternating-terms-opposite-parity',
      note(240,185,locale,'2019가 홀수라 두 항의 부호가 달라요','2019 is odd, so the signs are opposite','2019 是奇数，所以两项的符号相反')+
      label(240,222,'f(x) − f(1 − x)',C.gold,23));
    if(step===3)art+=mark('alternating-terms-all-cancel',write(240,273,['0'],t,{size:30}));
    return art;
  }
  alternatingSymmetricTerms.prompt=['합의 앞과 뒤에서 값은 같고 부호가 반대인 항을 찾아 짝지어 보자.',
    'Pair equal values with opposite signs from the two ends of the sum.',
    '从和式两端把数值相同、符号相反的项配对。'];

  function logSideLengthTriangle(step,t,locale){
    const a=[58,154],b=[199,154],c=[102,54];
    let art=mark('log-triangle-side-lengths',
      poly([a,b,c],C.blue,'#e2eef8')+label(127,177,'3',C.ink,19)+
      label(65,104,'t ÷ 2',C.blue,18)+label(173,100,'t',C.teal,21)+
      label(351,79,'t = log₂ x',C.blue,24));
    if(step>=2)art+=mark('log-triangle-inequalities',
      label(350,145,'2 < t < 6',C.teal,23));
    if(step===3)art+=mark('log-triangle-count-integers',
      label(349,199,'4 < x < 64',C.blue,24)+write(350,267,['63 − 5 + 1 = 59'],t,{size:19}));
    return art;
  }
  logSideLengthTriangle.prompt=['두 로그를 같은 밑으로 바꾼 뒤 삼각형이 되기 위한 범위를 찾자.',
    'Put the logarithms in one base and apply the triangle inequalities.',
    '统一两个对数的底数，再应用三角形的三边关系。'];

  function rootsEqualCoefficientSet(step,t,locale){
    let art=mark('coefficient-set-two-distinct-values',
      label(240,48,'{a, b, c} = {r, s}',C.ink,25)+
      note(240,82,locale,'서로 다른 두 값','Two distinct values','两个不同的值'));
    if(step>=2)art+=mark('coefficient-set-case-a-equals-b',
      label(92,135,'a = b',C.blue,22)+label(323,135,'(a, c) = (−1, 0), (1, −2)',C.blue,20));
    if(step>=3)art+=mark('coefficient-set-case-a-equals-c',
      label(92,183,'a = c',C.gold,22)+label(323,183,'a³ + a + 1 = 0',C.gold,22));
    if(step>=4)art+=mark('coefficient-set-case-b-equals-c',
      label(92,229,'b = c',C.teal,22)+label(323,229,'a = 1,  b = c = −1 ÷ 2',C.teal,19));
    if(step===5)art+=mark('coefficient-set-four-solutions',write(240,275,['2 + 1 + 1 = 4'],t,{size:23}));
    return art;
  }
  rootsEqualCoefficientSet.prompt=['어느 두 계수가 같은지 세 경우로 나누고 근의 합과 곱을 이용하자.',
    'Split by which coefficients agree, then use the sum and product of the roots.',
    '根据哪两个系数相等分情况，再用根的和与积。'];

  window.GFIELDProcessAMC12B2019=Object.freeze({
    1:common[1],2:common[2],3:halfTurn,4:common[6],5:common[7],6:common[10],7:common[13],
    8:alternatingSymmetricTerms,9:logSideLengthTriangle,10:roadRoutes,11:cubePairs,12:adjacentTriangles,
    13:common[17],14:common[19],15:common[20],16:lilyPads,17:complexRoots,18:pyramidSection,
    19:common[22],20:common[23],21:rootsEqualCoefficientSet,22:common[24],23:common[25],
    24:projectedCube,25:centroidAreas
  });
})();
