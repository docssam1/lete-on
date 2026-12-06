(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,group,mix,part}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const poly=(p,c,f='none',w=2)=>'<polygon points="'+p.map(q=>q.join(',')).join(' ')+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  const point=(p,n,x,y)=>dot(...p,3)+label(p[0]+x,p[1]+y,n,C.ink,14);
  const hex=(o,r)=>Array.from({length:6},(_,i)=>[o[0]+r*Math.cos(i*Math.PI/3),o[1]+r*Math.sin(i*Math.PI/3)]);

  function squareHeight(step,t){
    const a=[65,46],b=[65,244],c=[263,244],d=[263,46],e=[164,244],f=[131,178];
    let art=poly([a,b,c,d],C.ink)+seg(a,e,C.line)+seg(b,d,C.line);
    art+=mark('square-parallel-bases',draw(b,e,progress(step,1,t),C.blue)+draw(a,d,progress(step,1,t),C.teal)+
      label(113,267,'12',C.blue,16)+label(164,32,'24',C.teal,16));
    if(step>=2)art+=mark('square-similar-altitudes',poly([b,e,f],C.blue,'#dbe8f5')+poly([a,d,f],C.teal,C.light)+
      seg([f[0],a[1]],[f[0],b[1]],C.gold,1.4,'5 4')+label(146,216,'8',C.gold,14)+label(147,114,'16',C.gold,14)+
      label(379,113,'12 : 24 = 1 : 2',C.gold,19)+label(379,146,'8 + 16 = 24',C.teal,19));
    if(step===3)art+=mark('square-area-result',write(379,218,['12 × 8 ÷ 2 = 48'],t,{size:19}));
    return art+[[a,'A',-10,-8],[b,'B',-12,16],[c,'C',11,16],[d,'D',11,-8],[e,'E',8,16],[f,'F',15,0]].map(([p,n,x,y])=>point(p,n,x,y)).join('');
  }
  squareHeight.prompt=['정사각형 안에서 두 닮은 삼각형의 높이를 비교해 보자.','Compare the heights of the two similar triangles inside the square.','比较正方形内两个相似三角形的高。'];

  function triangleDisk(step,t){
    const a=[44,146],b=[252,146],p=[44+208*16**2/34**2,146-208*16*30/34**2],o=[148,146];
    let art=dot(...o,104,{fill:'#edf3f9',stroke:C.ink,width:2});
    art+=mark('disk-hypotenuse',poly([a,b,p],C.teal,C.light)+draw(a,b,progress(step,1,t),C.blue,2)+
      label(79,111,'16',C.teal,14)+label(174,116,'30',C.teal,14)+label(151,167,'34',C.blue,14)+
      label(366,91,'16² + 30² = 34²',C.blue,19));
    if(step>=2)art+=mark('disk-semicircle-area','<path d="M44 146 A104 104 0 0 0 252 146 Z" fill="#fff" stroke="#325e93" stroke-width="1.5"/>'+
      dot(...o,3,{fill:C.ink})+label(149,205,'C',C.blue,16)+seg([41,95],[65,106],C.blue,1.05)+label(35,97,'A',C.blue,14)+label(177,83,'B',C.blue,14)+
      label(362,149,'C = π × 17² ÷ 2',C.blue,17));
    if(step===3)art+=mark('disk-remove-triangle',label(375,202,'A + B = C − 240',C.teal,18)+frac(361,238,'289π',2,{size:18})+write(433,238,['− 240'],t,{size:16}));
    return art;
  }
  triangleDisk.prompt=['빗변이 지름이 되면 어느 반원에서 삼각형의 넓이를 빼야 할까?','Once the hypotenuse is a diameter, identify the semicircle from which to subtract the triangle.','斜边成为直径后，找出需要减去三角形面积的半圆。'];

  function fractionTree(step,t){
    const values=[[20,27],[7,20],[7,13],[6,7],[1,6],[1,5],[1,4],[1,3],[1,2]];
    const visible=step===1?1:step===2?2:9;
    let art=mark('tree-coprime-start',frac(360,83,'p','q',{color:C.blue,size:20})+label(360,134,'gcd(p, q) = 1',C.blue,16));
    if(step>=2)art+=mark('tree-parent-rule',label(360,170,'{p, q − p}',C.teal,18));
    art+=mark('tree-backward-chain',values.slice(0,visible).map(([n,d],i)=>{
      const x=50+51*(i<5?i:8-i),y=i<5?91:194;
      return frac(x,y,n,d,{size:16,color:i===0||i===8?C.gold:C.blue})+
        (i===4||i===8||i===visible-1?'':label(x+(i<5?25:-25),y+4,i<5?'→':'←',C.teal,15));
    }).join('')+(step===3?label(229,144,'↙',C.teal,23):''));
    if(step===3)art+=mark('tree-level-eight',write(360,222,['8'],t,{size:25}));
    return art;
  }
  fractionTree.prompt=['두 아랫단계 분수 중 하나를 알 때, 윗단계의 분자와 분모를 어떻게 되찾을까?','Recover the parent numerator and denominator from a child fraction.','根据下一层的一个分数，找出上一层的分子和分母。'];

  function intersectingSquares(step,t){
    const o=[143,150],r=112,p=hex(o,r),scale=(2-Math.sqrt(3))/Math.sqrt(3);
    const square=i=>{
      const a=p[i],b=p[(i+1)%6],v=[a[1]-b[1],b[0]-a[0]];
      return [a,b,[b[0]+v[0],b[1]+v[1]],[a[0]+v[0],a[1]+v[1]]];
    };
    let art=poly(p,C.ink);
    art+=mark('hexagon-opposite-squares',poly(square(0),C.blue,'#e5eff8')+poly(square(3),C.teal)+label(386,81,'h = 1 − √3 ÷ 2',C.blue,18));
    if(step>=2)art+=mark('hexagon-three-strips',p.map((_,i)=>poly(square(i),C.muted,'none',.85)).join('')+
      poly(hex(o,r*scale),C.teal,C.light)+dot(...o,2)+label(386,144,'(2 − √3) ÷ √3',C.teal,19));
    if(step>=3)art+=mark('hexagon-lateral-bounds',dot(...o,r/2,{fill:'none',stroke:C.gold,width:1.2})+
      label(382,194,'(2 − √3) ÷ √3 < ½',C.gold,17));
    if(step===4)art+=mark('hexagon-overlap-area',label(367,240,'7√3 ÷ 2 − 6',C.teal,20)+write(454,245,['18'],t,{size:23}));
    return art;
  }
  intersectingSquares.prompt=['마주 보는 정사각형 두 개씩에서 겹치는 부분을 찾아보자.','Find the overlap formed by each pair of opposite squares.','找出每对相对的正方形重叠的部分。'];

  function dome(step,t){
    const u=40,at=([x,y])=>[150+u*x,153-u*y];
    const q=[[-2,2],[2,2],[2,0],[1,0],[1,-2],[-1,-2],[-1,0],[-2,0]].map(at);
    const o=at([0,3/8]),r=Math.sqrt(425)/8*u;
    let art=mark('dome-top-projection',poly(q,C.ink,'#f0f4f7')+seg(at([-2,0]),at([2,0]),C.line)+seg(at([0,0]),at([0,2]),C.line)+
      label(389,69,'R² = r² + 2²',C.blue,20));
    if(step>=2)art+=mark('dome-axis-symmetry',seg(at([0,2.5]),at([0,-2.5]),C.blue,1.2,'5 4')+
      [q[0],q[1],q[4],q[5]].map(p=>dot(...p,3.3,{fill:C.gold})).join(''));
    if(step>=3)art+=mark('dome-equalised-distances',dot(...o,r,{fill:'none',stroke:C.teal,width:1.8})+
      draw(o,q[1],progress(step,3,t),C.blue,2)+draw(o,q[4],progress(step,3,t),C.gold,2)+point(o,'(0, ⅜)',27,-8)+
      label(374,138,'4 + (2 − k)²',C.blue,18)+label(375,166,'1 + (k + 2)²',C.gold,18));
    if(step===4)art+=mark('dome-radius-result',label(335,225,'R =',C.teal,20)+frac(392,224,'√681','8',{color:C.teal,size:22}));
    return art;
  }
  dome.prompt=['윗면 높이에서 본 단면이 정육면체의 어느 모서리까지 닿아야 할까?','Find the corners that determine the cross-section at the height of the cube tops.','找出决定正方体顶面高度处截面的几个角点。'];

  function triples(step){
    const values=['X','O','X','X','X','O','O','O','O'],fills=['#e1eaf5','#d9eeea','#f5e6d6'];
    const wins=[
      [[0,1,2],[3,4,5],[6,7,8]],[[0,1,3],[2,4,5],[6,7,8]],
      [[0,1,2],[3,4,6],[5,7,8]],[[0,3,6],[1,2,4],[5,7,8]]
    ];
    const grid=(x,y,cell,areas=[])=>values.map((value,i)=>{
      const left=x+cell*(i%3),top=y+cell*Math.floor(i/3),area=areas.findIndex(piece=>piece.includes(i));
      return rect(left,top,cell,cell,{fill:fills[area]||C.paper,stroke:C.muted,width:1})+
        label(left+cell/2,top+cell*.67,value,value==='X'?C.blue:C.muted,cell>=42?18:13);
    }).join('');
    let art=mark('triples-corner-constraint',grid(27,66,49,step>=3?[wins[0][2]]:[])+
      (step<3?[[0,0],[2,0],[0,2],[2,2]].map(([x,y])=>dot(37+x*49,76+y*49,3,{fill:C.gold})).join(''):''));
    if(step>=2)art+=mark('triples-total-count',label(331,37,'4 × 3 − 2 = 10',C.blue,19));
    if(step===3)art+=mark('triples-all-o',grid(252,78,34,[wins[0][2]])+grid(373,78,34,[wins[2][2]]));
    if(step===4)art+=mark('triples-four-winning-partitions',wins.map((areas,i)=>grid(219+i%2*103,55+Math.floor(i/2)*102,29,areas)).join('')+
      frac(448,136,4,10,{color:C.blue,size:18})+label(448,178,'=',C.muted,15)+frac(448,203,2,5,{color:C.teal,size:19}));
    return art;
  }
  triples.prompt=['X가 네 개일 때 두 점을 얻으려면 세 조각을 어떻게 나누어야 할까?','Work out how four Xs must be distributed to earn two points.','只有四个 X 时，要得两分，三个区域应怎样分配？'];

  function turbine(step,t){
    const a=Math.sqrt(27)/2,p=step===2?progress(step,2,t):step>2?1:0,u=18;
    const yScale=mix(1,2/a,p),at=([x,y])=>[143+u*x,151-u*y*yScale];
    const centres=[[-2,4.5,'B'],[2,4.5,'A'],[-4,0,'C'],[0,0,'O'],[4,0,'F'],[-2,-4.5,'D'],[2,-4.5,'E']];
    let art=mark('turbine-affine-scale',centres.map(([x,y,n])=>{
      const q=at([x,y]),highlight=n==='A'||n==='O';
      return '<ellipse cx="'+q[0]+'" cy="'+q[1]+'" rx="'+2*u+'" ry="'+(a*yScale*u)+'" fill="'+(highlight?C.light:C.paper)+'" stroke="'+(highlight?C.teal:C.line)+'" stroke-width="1.5"/>'+point(q,n,-10,14);
    }).join('')+label(377,75,step===1?'2 × s':'2 × 2',C.blue,22));
    const o=at([0,0]),top=at([2,4.5]),corner=[top[0],o[1]];
    if(step>=2)art+=mark('turbine-scaled-circle',seg([o[0]-2*u,o[1]],[o[0]+2*u,o[1]],C.teal,1.3)+label(379,108,'r = 2',C.teal,17));
    if(step>=3)art+=mark('turbine-centre-right-triangle',seg(o,corner,C.blue,1.7,'4 3')+seg(corner,top,C.gold,1.7,'4 3')+
      seg(o,top,C.teal,1.8)+label(380,145,'2² + (9 ÷ s)² = 4²',C.teal,18));
    if(step===4)art+=mark('turbine-major-axis',label(349,201,'2s = 3√3',C.blue,20)+write(435,207,['6'],t,{size:24}));
    return art;
  }
  turbine.prompt=['세로 길이를 같은 비율로 줄이면 접점과 중심 사이의 관계가 어떻게 보일까?','Scale only the vertical distances and follow the centres and tangencies.','只缩放竖直距离，观察中心及切点之间的关系。'];

  window.GFIELDProcessAMC10A2026=Object.freeze({3:squareHeight,6:triangleDisk,15:fractionTree,17:intersectingSquares,19:dome,21:triples,22:turbine});
})();
