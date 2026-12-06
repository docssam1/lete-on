(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,group,mix,part}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.86):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const points=p=>p.map(q=>q.join(',')).join(' ');
  const poly=(p,c,f='none',w=2)=>'<polygon points="'+points(p)+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  const chain=(p,c,w=2)=>'<polyline points="'+points(p)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const point=(p,n,x,y)=>dot(...p,3)+label(p[0]+x,p[1]+y,n,C.ink,14);
  const polar=(o,r,deg)=>[o[0]+r*Math.cos(deg*Math.PI/180),o[1]-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,start,end)=>Array.from({length:31},(_,i)=>polar(o,r,mix(start,end,i/30)));

  function chordRegions(step,t){
    const o=[144,151],r=103,p=Array.from({length:10},(_,i)=>polar(o,r,36*i));
    let art=mark('circle-skipped-point-chord',dot(...o,r,{fill:'#f4f7fa',stroke:C.line})+
      p.map(q=>dot(...q,3,{fill:C.ink})).join('')+draw(p[0],p[2],progress(step,1,t),C.blue)+
      dot(...p[1],5,{fill:C.gold})+label(372,75,'i → i + 2',C.blue,20));
    if(step>=2)art+=mark('circle-two-crossing-chords',p.map((q,i)=>seg(q,p[(i+2)%10],C.line,1.1)).join('')+
      dot(...o,r*Math.cos(Math.PI/5),{fill:'none',stroke:C.gold,width:1.3})+
      seg(p[0],p[2],C.blue,2.7)+seg(p[1],p[3],C.teal,2.7)+seg(p[1],p[9],C.teal,2.7)+label(372,134,'2 × 2026 ÷ 2',C.teal,20));
    if(step===3)art+=mark('circle-region-total',write(375,227,['1 + 2026 + 2026','4053'],t,{size:21}));
    return art;
  }
  chordRegions.prompt=['현 하나를 고르고 그것과 교차하는 두 현을 찾아보자.','Choose one chord and find both chords that cross it.','选一条弦，找出与它相交的两条弦。'];

  function rotatedLines(step,t){
    const at=([x,y])=>[155+23*x,154-23*y],range=[-4,5];
    const sum=(c,x)=>at([x,c-x]),dif=(c,x)=>at([x,x-c]);
    const q=[[-2,-2],[0,-4],[4,0],[2,2]].map(at);
    let art=mark('strips-rewrite-inequalities',seg(at([-5,0]),at([5,0]),C.line,1.2)+seg(at([0,-5]),at([0,5]),C.line,1.2)+
      label(372,83,'−4 ≤ x + y ≤ 4',C.blue,18)+label(372,117,'0 ≤ x − y ≤ 4',C.teal,18));
    if(step>=2)art+=mark('strips-rectangle-intersection',poly(q,C.ink,'#d9eeea',1.2)+
      [-4,4].map(c=>{const low=Math.max(-4,c-5),high=Math.min(5,c+5);return draw(sum(c,low),sum(c,high),progress(step,2,t),C.blue,1.5);}).join('')+
      [0,4].map(c=>draw(dif(c,range[0]+c/2),dif(c,range[1]),progress(step,2,t),C.teal,1.7)).join('')+
      label(369,155,'1 · (−1) = −1',C.gold,18));
    if(step===3)art+=mark('strips-rectangle-area',q.map(p=>dot(...p,4,{fill:C.gold})).join('')+
      label(199,130,'4√2',C.blue,15)+label(214,196,'2√2',C.teal,15)+
      label(364,206,'(4√2)(2√2)',C.teal,20)+write(367,246,['16'],t,{size:23}));
    return art;
  }
  rotatedLines.prompt=['두 부등식의 경계를 그리고 공통 부분을 확인해 보자.','Draw the boundaries and inspect the region that satisfies both inequalities.','画出两个不等式的边界，找出它们的公共区域。'];

  function cornerTriangles(step,t){
    const a=[59,243],b=[265,239],c=[150,45];
    const between=(p,q,f)=>p.map((x,i)=>mix(x,q[i],f));
    const d=between(a,b,1/3),f=between(b,c,1/4),e=between(c,a,1/5);
    let art=mark('triangle-a-corner',poly([a,b,c],C.ink,'#f5f7f9')+poly([a,d,e],C.blue,'#dce9f5')+
      label(374,80,'1 ÷ 3 × 4 ÷ 5',C.blue,18)+frac(374,121,4,15,{color:C.blue,size:17}));
    if(step>=2)art+=mark('triangle-b-c-corners',poly([b,f,d],C.gold,'#f4e7d7')+poly([c,e,f],C.teal,C.light)+
      frac(348,164,1,6,{color:C.gold,size:17})+frac(396,164,3,20,{color:C.teal,size:17}));
    if(step===3)art+=mark('triangle-inner-area',poly([d,f,e],C.teal,'#c0ddd9')+frac(375,231,5,12,{color:C.teal,size:24}));
    return art+[[a,'A',-10,14],[b,'B',11,13],[c,'C',0,-10],[d,'D',0,15],[f,'F',10,-4],[e,'E',-12,-5]].map(([p,n,x,y])=>point(p,n,x,y)).join('');
  }
  cornerTriangles.prompt=['큰 삼각형의 세 모서리에서 작은 삼각형들을 빼 보자.','Remove the three triangles at the corners of the large triangle.','从大三角形中减去三个角上的小三角形。'];

  function coinLead(step,t){
    const counts=[[1],[1],[1,1],[2,1],[2,3,1],[5,4,1]];
    const at=(n,d)=>[41+43*d,44+37*(n-1)];
    const lines=[],nodes=[];
    const target=[1,4,6,6][step-1];
    for(let n=1;n<=target;n++){
      counts[n-1].forEach((count,i)=>{
        const d=(n%2?1:2)+2*i,p=at(n,d);
        if(n<target)for(const next of [d-1,d+1])if(next>0)lines.push(seg(p,at(n+1,next),C.line,1.2));
        nodes.push(dot(...p,12,{fill:n===target?C.light:C.paper,stroke:C.teal,width:1.35})+label(p[0],p[1]+4,count,C.ink,13));
      });
    }
    let art=mark('coin-positive-lead',seg([41,30],[41,248],C.gold,1.4,'5 4')+
      label(41,270,'d = 0',C.gold,14)+label(389,65,'d → d + 1',C.blue,18)+label(389,93,'d → d − 1',C.teal,18)+lines.join('')+nodes.join(''));
    if(step>=2)art+=mark('coin-fill-fourth-row',label(390,137,'2, 1',C.blue,17));
    if(step>=3)art+=mark('coin-fill-last-row',label(390,174,'5 + 4 + 1 = 10',C.teal,18));
    if(step===4)art+=mark('coin-valid-sequence-fraction',frac(358,221,10,32,{color:C.blue,size:18})+label(390,225,'=',C.ink,17)+frac(427,221,5,16,{color:C.teal,size:22}));
    return art;
  }
  coinLead.prompt=['개수 차가 0에 닿는 경로를 빼면서 표를 채워 보자.','Fill the table while discarding all paths that reach zero lead.','填写路径表，排除领先次数降到零的路径。'];

  function chordLimit(step,t){
    const o=[141,150],r=110,p=polar(o,r,0),q=polar(o,r,120),u=polar(o,r,-120),m=polar(o,r/2,60);
    let art=mark('unit-circle-chord-perpendicular',dot(...o,r,{fill:'#f4f7fa',stroke:C.line})+
      dot(...o,r/2,{fill:C.paper,stroke:C.blue,width:1.4})+seg(p,q,C.ink,2)+draw(o,m,progress(step,1,t),C.blue,2.25)+
      point(o,'O',-12,17)+point(p,'P',12,5)+point(q,'Q',-9,-7)+point(m,'T',9,12));
    if(step>=2)art+=mark('unit-circle-tangent-angle',seg(o,p,C.line,1.3)+seg(o,q,C.line,1.3)+seg(p,u,C.line,1.3)+
      chain(arc(o,32,0,60),C.gold,1.5)+label(380,111,'60° × 2 = 120°',C.gold,19));
    if(step===3)art+=mark('unit-circle-allowed-arc',chain(arc(o,r,-120,-120+240*progress(step,3,t)),C.teal,3.1)+
      label(367,155,'240°',C.teal,20)+frac(347,220,240,360,{color:C.teal,size:18})+label(382,225,'=',C.ink,15)+frac(415,220,2,3,{color:C.teal,size:20}));
    return art;
  }
  chordLimit.prompt=['현에 내린 수선의 길이가 1이 되는 위치를 찾아보자.','Find the position where the perpendicular distance to the chord is one.','找出圆心到弦的垂直距离恰好为 1 的位置。'];

  function discriminant(step,t){
    const o=[52,230],a=[272,230],b=[272,71],c=[52,71],p=[52+220*2/3,71];
    let art=mark('roots-discriminant',label(366,81,'u² − 4v² ≥ 0',C.blue,20)+label(365,117,'u ≥ 2v',C.teal,21));
    if(step>=2)art+=mark('roots-sample-rectangle',poly([o,a,b,c],C.ink,'#f3f6f8')+poly([o,a,b,p],C.teal,C.light,1.3)+
      draw(o,p,progress(step,2,t),C.blue,2.2)+label(158,253,'30',C.ink,15)+label(144,61,'20',C.blue,15)+label(34,150,'10',C.ink,15)+
      label(285,235,'u',C.ink,15)+label(53,60,'v',C.ink,15));
    if(step===3)art+=mark('roots-probability-area',frac(350,205,200,300,{color:C.blue,size:17})+label(389,210,'=',C.ink,17)+frac(426,205,2,3,{color:C.teal,size:21}));
    return art;
  }
  discriminant.prompt=['실근이 생기는 조건을 직사각형 안에서 표시해 보자.','Shade the part of the rectangle that gives real roots.','在长方形内标出方程有实根的区域。'];

  function tangentSemicircles(step,t){
    const r=15/8,u=36,x=43,y=86,h=3*u,w=6*u;
    const a=[x,y],b=[x+w,y],c=[x+w,y+h],d=[x,y+h],p=[x+u*r,y],q=[x+w-u*r,y+h],s=[q[0],p[1]];
    const e=[x+2*u*r,y],f=[x+w-2*u*r,y+h],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];
    let art=mark('semicircles-centres',poly([a,b,c,d],C.ink)+
      '<path d="M'+a.join(' ')+' A'+u*r+' '+u*r+' 0 0 0 '+e.join(' ')+' Z" fill="#dce9f4" stroke="#325e93"/>'+
      '<path d="M'+f.join(' ')+' A'+u*r+' '+u*r+' 0 0 1 '+c.join(' ')+' Z" fill="#d9eeea" stroke="#006963"/>'+
      point(m,'T',-9,6)+point(p,'O₁',-8,-10)+point(q,'O₂',10,18)+draw(p,q,progress(step,1,t),C.gold,2)+label(370,85,'O₁O₂ = 2r',C.gold,20));
    if(step>=2)art+=mark('semicircles-right-triangle',seg(p,s,C.blue,1.75,'4 3')+seg(s,q,C.teal,1.75,'4 3')+
      label(372,132,'(6 − 2r)² + 3² = (2r)²',C.blue,17));
    if(step===3)art+=mark('semicircles-radius',label(362,179,'45 − 24r = 0',C.teal,19)+frac(376,222,15,8,{color:C.teal,size:22}));
    return art+[[a,'A',-9,-7],[b,'B',10,-7],[c,'C',9,13],[d,'D',-10,13],[e,'E',3,-8],[f,'F',-4,13]].map(([v,n,dx,dy])=>point(v,n,dx,dy)).join('');
  }
  tangentSemicircles.prompt=['두 반원의 중심을 이은 선분과 가로·세로 거리로 직각삼각형을 만들어 보자.','Build a right triangle from the centre distance and its two components.','用圆心连线及它的水平、竖直分量组成直角三角形。'];

  function gridPath(step,t){
    const at=([x,y])=>[62+47*x,244-47*y];
    let art=mark('path-one-direction-in-column',Array.from({length:25},(_,i)=>dot(...at([i%5,Math.floor(i/5)]),2,{fill:C.muted})).join('')+
      seg(at([0,0]),at([4,0]),C.ink,1.2)+draw(at([1,0]),at([1,2]),progress(step,1,t),C.teal,3)+
      [1,2,3,4].map(n=>label(43,248-47*n,n,C.ink,13)).join(''));
    if(step>=2)art+=mark('path-height-sequence',chain([[1,0],[1,2],[2,2],[2,3],[3,3],[3,0]].map(at),C.teal,3)+
      [[1,2],[2,3]].map(p=>dot(...at(p),4.5,{fill:C.gold})).join('')+label(366,79,'(2, 3)',C.gold,20));
    if(step>=3)art+=mark('path-multiply-choices',label(378,136,'(5 − d) × 4ᵈ',C.blue,20));
    if(step===4)art+=mark('path-count-all-widths',label(368,197,'16 + 48 + 128 + 256',C.teal,17)+write(370,243,['448'],t,{size:23}));
    return art;
  }
  gridPath.prompt=['오른쪽으로 움직이는 두 높이를 먼저 고르고 경로를 완성해 보자.','Choose the heights of two rightward steps, then complete the path.','先选两次右移的高度，再完成整条路径。'];

  function cardFan(step,t){
    const a=[0,0],b=[1,0],c=[1,Math.sqrt(3)],d=[0,Math.sqrt(3)],f=[Math.sqrt(3),1],h=[1,2-1/Math.sqrt(3)];
    const rotate=(p,ang)=>[p[0]*Math.cos(ang)-p[1]*Math.sin(ang),p[0]*Math.sin(ang)+p[1]*Math.cos(ang)];
    const card=[a,b,c,d],fan=[a,f,h,c];
    const at=([x,y])=>[73+89*x,214-89*y],ring=([x,y])=>[145+51*x,149-51*y];
    if(step===1)return mark('fan-twelve-rotations',[...Array(12).keys()].map(i=>poly(card.map(p=>ring(rotate(p,i*Math.PI/6))),C.line,'none',1)).join('')+
      poly(fan.map(ring),C.teal,C.light)+label(370,106,'360° ÷ 30°',C.blue,20));
    let art=mark('fan-twelve-rotations',label(393,47,'12 × 30°',C.blue,17));
    art+=mark('fan-intersection-h',poly(card.map(at),C.blue,'#e0edf6',1.6)+poly(card.map(p=>at(rotate(p,-Math.PI/6))),C.teal,'none',1.7)+
      [[a,'A',-11,4],[b,'B',5,15],[c,'C',4,-10],[d,'D',-8,-10],[f,'F',10,2],[h,'H',14,-2]].map(([p,n,x,y])=>point(at(p),n,x,y)).join('')+
      label(386,82,'x + √3 y = 2√3',C.blue,16));
    if(step>=3)art+=mark('fan-sector-boundary',chain(arc(at(a),89*2/Math.sqrt(3),30,60),C.gold,1.4)+poly(fan.map(at),C.teal,'none',3)+
      label(384,125,'2 ÷ √3 < √3',C.teal,19));
    if(step>=4)art+=mark('fan-subtract-notch',poly([f,h,c].map(at),C.gold,'#f1dec7',1.6)+
      label(387,173,'HC = 4 ÷ √3 − 2',C.gold,17)+label(385,202,'S(△AFC) = 1',C.teal,17));
    if(step===5)art+=mark('fan-total-area',write(381,256,['20√3 − 24'],t,{size:23}));
    return art+(step>=3?point(at(h),'H',13,7):'');
  }
  cardFan.prompt=['두 대각선 사이의 한 부분에 남는 삼각형과 빠지는 삼각형을 비교해 보자.','In one sector, compare the full triangle with the inward notch.','在一个扇区内，比较完整三角形与需要减去的凹口。'];

  window.GFIELDProcessAMC10B2026=Object.freeze({
    5:chordRegions,10:rotatedLines,11:cornerTriangles,12:coinLead,13:chordLimit,
    15:discriminant,21:tangentSemicircles,22:gridPath,25:cardFan
  });
})();
