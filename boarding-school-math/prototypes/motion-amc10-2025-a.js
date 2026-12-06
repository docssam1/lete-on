(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const shape=(tag,points,color,fill,width)=>'<'+tag+' points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(p,c,f='none',w=2)=>shape('polygon',p,c,f,w);
  const path=(p,c,w=2)=>shape('polyline',p,c,'none',w);
  const point=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,15);
  const rad=a=>a*Math.PI/180;
  const polar=([x,y],r,a)=>[x+r*Math.cos(rad(a)),y-r*Math.sin(rad(a))];
  const arc=(o,r,a,b)=>Array.from({length:25},(_,i)=>polar(o,r,mix(a,b,i/24)));

  function peaks(step,t,locale){
    const values=[1];
    for(let top=2;top<=5;top++){
      for(let n=2;n<=top;n++)values.push(n);
      for(let n=top-1;n>=1;n--)values.push(n);
    }
    const at=(i,n)=>[32+12*i,206-28*n], peaks=[0,1,4,9,16];
    let art=path(values.map((n,i)=>at(i,n)),C.line,1.8);
    art+=mark('peak-down-and-up',path(values.slice(4,10).map((n,j)=>at(j+4,n)),C.blue,2.6)+
      label(420,103,'(k − 1) + k',C.blue,19)+label(420,129,'= 2k − 1',C.blue,19));
    if(step>=2)art+=mark('peak-odd-position-gaps',peaks.map((i,j)=>point(at(i,values[i]),i+1,j===0?-4:7,j===0?24:-11,C.gold)).join('')+
      label(420,174,'1 + (k − 1)²',C.gold,20));
    if(step===3)art+=mark('peak-index-2025',label(259,230,['순번 2026에서 46','46 at position 2026','峰值 46 在第 2026 项'][locale],C.blue,18)+write(263,270,['2025 → 45'],t,{size:23}));
    return art;
  }
  peaks.prompt=['봉우리 사이에서 내려가는 횟수와 올라가는 횟수를 따로 세어 보자.','Count the downward and upward moves between consecutive peaks.','分别数出相邻峰值之间下降和上升的步数。'];

  function trisectors(step,t){
    const a=[34,240],b=[262,240],o=[148,240-228*Math.sqrt(3)/6],apex=[148,240-114*Math.sqrt(3)];
    const turn=([x,y],angle)=>{
      const dx=x-o[0],dy=y-o[1],r=rad(angle);
      return [o[0]+dx*Math.cos(r)-dy*Math.sin(r),o[1]+dx*Math.sin(r)+dy*Math.cos(r)];
    };
    const lower=[148,240-114*Math.tan(rad(20))],upper=[148,240-114*Math.tan(rad(40))];
    const lowerCorners=[0,120,240].map(angle=>turn(lower,angle)),upperCorners=[0,120,240].map(angle=>turn(upper,angle));
    const hex=[...lowerCorners,...upperCorners].sort((p,q)=>Math.atan2(p[1]-o[1],p[0]-o[0])-Math.atan2(q[1]-o[1],q[0]-o[0]));
    let art=poly([a,b,apex],C.line)+poly(hex,C.line,'#f4f7fa');
    art+=mark('trisector-twenty-degree-rays',[0,120,240].map((angle,i)=>
      draw(turn(a,angle),lowerCorners[i],progress(step,1,t),C.blue,1.8)+draw(turn(b,angle),lowerCorners[i],progress(step,1,t),C.blue,1.8)+
      dot(...lowerCorners[i],3.1,{fill:C.blue})).join('')+
      path(arc(lower,20,20,160),C.blue,2)+label(387,100,'180° − 20° − 20°',C.blue,19)+label(387,128,'= 140°',C.blue,20));
    if(step>=2)art+=mark('trisector-forty-degree-rays',[0,120,240].map((angle,i)=>
      draw(turn(a,angle),upperCorners[i],progress(step,2,t),C.gold,1.8)+draw(turn(b,angle),upperCorners[i],progress(step,2,t),C.gold,1.8)+
      dot(...upperCorners[i],3.1,{fill:C.gold})).join('')+
      path(arc(upper,17,220,320),C.gold,2)+label(387,172,'180° − 40° − 40°',C.gold,19)+label(387,200,'= 100°',C.gold,21));
    if(step===3)art+=mark('trisector-smallest-hexagon-angle',poly(hex,C.teal,'none',2.8)+write(387,252,['100°'],t,{size:25}));
    return art+point(a,'A',-12,13)+point(b,'B',12,13)+point(apex,'C',0,-11);
  }
  trisectors.prompt=['밑변과 20°를 이루는 반직선 쌍과 40°를 이루는 쌍을 색을 달리해 살펴보자.','Compare the two rays at 20° to the base with the two rays at 40°.','分别观察与底边成 20° 和成 40° 的两对射线。'];

  function cubicThree(step,t){
    const f=x=>100*x*(x-1)*(x-2),at=([x,y])=>[53+82*x,149-.185*y];
    const curve=Array.from({length:101},(_,i)=>{const x=-.26+i*.0332;return at([x,f(x)]);});
    let art=seg(at([-.31,0]),at([3.12,0]),C.line,1.5)+seg(at([0,-210]),at([0,660]),C.line,1.5)+path(curve,C.blue,2);
    art+=mark('cubic-level-line',draw(at([-.24,25]),at([3.07,25]),progress(step,1,t),C.gold,2)+label(346,147,'25',C.gold,15)+
      label(398,75,'u = 1 − a',C.blue,21));
    if(step>=2)art+=mark('cubic-three-brackets',[0,.5,1,2,3].map(x=>{
      const [sx,sy]=at([x,f(x)]);
      return dot(sx,sy,3.3,{fill:C.blue})+label(sx,191,x,C.muted,14);
    }).join('')+label(403,119,'f(0.5) = 37.5',C.blue,16)+label(401,174,'f(3) = 600',C.blue,16));
    if(step===3){
      const rootIn=([a,b])=>{
        for(let i=0;i<25;i++){
          const mid=(a+b)/2;
          if((f(a)-25)*(f(mid)-25)>0)a=mid;
          else b=mid;
        }
        return (a+b)/2;
      };
      art+=mark('cubic-three-solutions',[[0,.5],[.5,1],[2,3]].map(interval=>dot(...at([rootIn(interval),25]),5,{fill:C.teal})).join('')+
        write(408,233,['3'],t,{size:28}));
    }
    return art;
  }
  cubicThree.prompt=['함숫값이 25보다 작은 점과 큰 점을 찍고, 수평선과 만나는 곳을 찾아보자.','Mark points above and below 25, then locate the crossings of the horizontal line.','标出函数值在 25 上方和下方的点，再找与水平线的交点。'];

  function semicircleChord(step,t){
    const o=[151,226],u=12,[a,b,c,d,h]=[[-10,0],[10,0],[-8,6],[8,6],[0,6]].map(([x,y])=>[o[0]+u*x,o[1]-u*y]);
    const curve=(r)=>'M '+(o[0]-u*r)+' '+o[1]+' A '+(u*r)+' '+(u*r)+' 0 0 1 '+(o[0]+u*r)+' '+o[1]+' Z';
    let art='<path d="'+curve(10)+' '+curve(6)+'" fill="'+(step===3?'#d9eeea':'#edf3f8')+'" fill-rule="evenodd" stroke="'+C.blue+'" stroke-width="2"/>';
    art+=mark('semicircle-chord-touch',seg(c,d,C.ink,1.8)+draw(o,h,progress(step,1,t),C.gold,2.3)+
      label(o[0]-12,194,'r',C.gold,19)+label(o[0],h[1]-13,'16',C.ink,16));
    if(step>=2)art+=mark('semicircle-chord-right-triangle',poly([o,h,d],C.teal,'none',2.4)+
      path([[h[0]+9,h[1]],[h[0]+9,h[1]+9],[h[0],h[1]+9]],C.teal,1.4)+
      label(203,144,'8',C.teal,17)+label(203,199,'R',C.teal,17)+label(389,111,'R² − r² = 64',C.teal,23));
    if(step===3)art+=mark('semicircle-chord-area',write(385,198,['32π'],t,{size:27}));
    return art+point(a,'A',-10,16)+point(b,'B',9,16)+point(c,'C',-10,-9)+point(d,'D',13,-5)+point(o,'O',0,18);
  }
  semicircleChord.prompt=['작은 반원의 반지름이 현의 높이와 같은 것을 보고, 큰 반지름과 연결해 보자.','Use the height of the chord as the small radius and relate it to the large radius.','把弦到直径的距离作为小半径，再与大半径联系起来。'];

  function nestedSquares(step,t){
    const [x,y]=[138,145], k=.75;
    const squares=Array.from({length:8},(_,i)=>{
      const half=105*k**i;
      return rect(x-half,y-half,2*half,2*half,{fill:i%2===0?'#d9eeea':'#fff',stroke:C.teal,width:1.3});
    }).join('');
    let art=mark('nested-square-first-strip',squares+label(388,91,'1 − k²',C.teal,24));
    if(step>=2)art+=mark('nested-square-self-similarity',rect(x-105*k*k,y-105*k*k,210*k*k,210*k*k,{fill:'none',stroke:C.gold,width:3})+
      label(383,146,'S = 1 − k² + k⁴S',C.gold,20));
    if(step===3)art+=mark('nested-square-side-scale',label(351,218,'k =',C.teal,24)+frac(403,212,3,4,{color:C.teal,size:23}));
    return art;
  }
  nestedSquares.prompt=['색칠 띠 하나와 흰 띠 하나를 지나면 같은 그림이 얼마나 작아지는지 보자.','Remove one shaded strip and one white strip to see the smaller copy.','去掉一圈阴影和一圈空白，观察相同图案缩小了多少。'];

  function circularSeats(step,t,locale){
    const o=[151,147],p=Array.from({length:6},(_,i)=>polar(o,85,90-i*60));
    let art=dot(...o,66,{fill:'#f1f5f8',stroke:C.line})+p.map((q,i)=>dot(...q,14,{fill:'#fff',stroke:C.blue})+label(q[0],q[1]+5,i+1,C.blue,14)).join('');
    art+=mark('chair-pairs-total',label(383,83,'15 × 6 = 90',C.blue,22));
    if(step>=2)art+=mark('chair-pairs-adjacent',path(arc(o,109,30,90),C.gold,3)+
      path(arc(o,109,210,270),C.teal,2.6)+path(arc(o,112,150,210),C.teal,2.6)+
      path(arc(o,109,270,330),C.teal,2.6)+
      label(382,130,['자리 쌍 6가지와 3가지','6 student pairs, 3 teacher pairs','学生座位对 6 种，教师座位对 3 种'][locale],C.gold,15)+
      label(383,160,'6 × 3 = 18',C.teal,20));
    if(step===3)art+=mark('chair-pairs-probability',frac(333,219,18,90,{size:18})+label(377,225,'=',C.ink,19)+frac(423,219,1,5,{size:19,color:C.teal}));
    return art;
  }
  circularSeats.prompt=['학생이 앉는 두 자리를 고정한 뒤, 남은 네 자리에서 이웃한 쌍을 표시해 보자.','Fix the students’ seats, then mark adjacent pairs among the four remaining seats.','固定学生的一对座位，再标出其余四席中的相邻座位对。'];

  function rectangleCut(step,t){
    // Rotate the coordinate construction so AD is vertical as in the paper.
    const at=([x,y])=>[224+31*(-.8*x+.6*y),50+31*(.6*x+.8*y)];
    const [a,b,c,d,e,f]=[[0,0],[0,1],[.75,1],[3,4],[7,1],[7,0]].map(at);
    let art=poly([a,b,e,f],C.blue,'#f2f6fa')+seg(a,d,C.line,1.5)+seg(d,e,C.line,1.5);
    art+=mark('rectangle-cut-equal-legs',draw(a,d,progress(step,1,t),C.gold,2.4)+draw(d,e,progress(step,1,t),C.gold,2.4)+
      path([[d[0]-10,d[1]],[d[0]-10,d[1]-10],[d[0],d[1]-10]],C.gold,1.4)+label(381,90,'AD = DE = 5',C.gold,20));
    if(step>=2)art+=mark('rectangle-cut-quarter-turn',path(arc(d,25,90,180),C.blue,2)+
      label(381,149,'(u, v) → (v, −u)',C.blue,19)+label(383,177,'D = (3, 4)',C.blue,19));
    if(step===3)art+=mark('rectangle-cut-triangle-area',poly([a,b,c],C.teal,'#d9eeea')+label(376,224,'BC',C.teal,20)+
      frac(425,220,3,4,{color:C.teal,size:16})+label(374,260,'[ABC]',C.teal,19)+frac(427,254,3,8,{color:C.teal,size:17}));
    return art+[[a,'A',-5,-12],[b,'B',11,4],[c,'C',12,8],[d,'D',7,15],[e,'E',-10,14],[f,'F',-10,4]].map(([p,n,x,y])=>point(p,n,x,y)).join('');
  }
  rectangleCut.prompt=['직각삼각형 ADE의 두 직각변을 찾고, C가 직선 AD와 변 BE를 만나는 위치를 보자.','Find both legs of right triangle ADE, then locate C where AD meets BE.','找出直角三角形 ADE 的两条直角边，再确定 AD 与 BE 的交点 C。'];

  function siloTangent(step,t){
    const at=([x,y])=>[145+4.7*x,142-4.7*y],o=at([0,0]), g=(20*Math.sqrt(21)-75)/3;
    const a=at([-20,-15]),b=at([20,-g]),m=(15-g)/40,j=-(15+g)/2;
    const x=-m*j/(1+m*m),q=at([x,m*x+j]);
    let art=seg(at([-26,0]),at([27,0]),C.line)+seg(at([0,-25]),at([0,23]),C.line)+
      dot(...o,47,{fill:'#f3f7fa',stroke:C.blue,width:2});
    art+=mark('silo-two-locations',draw(a,b,progress(step,1,t),C.gold,2.4)+point(a,'(−20, −15)',17,24,C.gold)+point(b,'(20, −g)',11,15,C.gold));
    if(step>=2)art+=mark('silo-perpendicular-radius',draw(o,q,progress(step,2,t),C.teal,3)+point(q,'T',-12,13,C.teal)+
      label(391,79,'OT = 10',C.teal,19));
    if(step>=3)art+=mark('silo-positive-root',label(390,126,'3g² + 150g − 925 = 0',C.blue,17)+
      frac(390,174,'20√21 − 75',3,{color:C.blue,size:18}));
    if(step===4)art+=mark('silo-coefficient-sum',write(387,249,['119'],t,{size:25}));
    return art+point(o,'O',9,-10);
  }
  siloTangent.prompt=['시선에 수직인 반지름을 먼저 긋고, 그 길이가 10임을 이용해 보자.','Draw the perpendicular radius to the sightline and use its length of 10.','先作垂直于视线的半径，再使用半径为 10 的条件。'];

  function tangentFour(step,t){
    const r=6/23,u=31;
    const at=([x,y])=>[126+u*x,236-u*y];
    const [p,q,h,s]=[[0,0],[3,0],[0,4],[1-r/3,1-r/2]].map(at);
    let art=[[p,1],[q,2],[h,3],[s,r]].map(([pos,rr],i)=>dot(...pos,rr*u,{fill:i===3?'#d9eeea':'none',stroke:i===3?C.teal:C.blue,width:1.7})).join('');
    art+=mark('tangent-three-centres',poly([p,q,h],C.blue)+label(175,257,'3',C.blue,16)+label(111,175,'4',C.blue,16)+label(187,166,'5',C.blue,16));
    if(step>=2)art+=mark('tangent-centre-distances',[[p,'1 + r',-44,11],[q,'2 + r',34,-18],[h,'3 + r',-43,29]].map(([o,n,x,y])=>
      draw(o,s,progress(step,2,t),C.gold,2)+label(o[0]+x,o[1]+y,n,C.gold,15)).join('')+dot(...s,3.4,{fill:C.teal}));
    if(step>=3)art+=mark('tangent-centre-coordinates',label(359,91,'x = 1 −',C.teal,19)+frac(424,86,'r',3,{size:15,color:C.teal})+
      label(358,132,'y = 1 −',C.teal,19)+frac(424,126,'r',2,{size:15,color:C.teal}));
    if(step===4)art+=mark('tangent-inner-radius',label(355,211,'r =',C.teal,23)+frac(415,204,6,23,{size:23,color:C.teal}));
    return art;
  }
  tangentFour.prompt=['세 바깥 원의 중심을 잇고, 안쪽 중심까지의 거리 세 개를 비교해 보자.','Join the outer centres and compare their three distances to the inner centre.','连接三个外圆圆心，再比较它们到内圆圆心的距离。'];

  function middleLength(step,t){
    const x=49,y=243,u=178,a=[x,y],b=[x+u,y],s=[x+u/2,y-u*Math.sqrt(3)/2],m=[x+u/2,y];
    const semicircle=arc(a,u,60,0),leftArc=arc(a,u,90,60);
    let art=rect(x,y-u,u,u,{fill:'#f7fafb',stroke:C.line,width:1.8});
    art+=mark('middle-length-two-boundaries',seg(m,[m[0],y-u],C.teal,2,'5 4')+path(arc(a,u,90,0),C.blue,2)+
      point(a,'A',-8,15)+point(b,'B',8,15)+point(s,'S',-11,10,C.teal));
    if(step>=2)art+=mark('middle-length-sector-piece',poly([m,...semicircle],C.blue,'#dce9f5')+
      seg(a,s,C.gold,1.8)+label(389,92,'BP < AP < AB',C.blue,19)+frac(342,129,'π',6,{size:16,color:C.blue})+
      label(383,135,'−',C.blue,19)+frac(427,129,'√3',8,{size:16,color:C.blue}));
    if(step>=3)art+=mark('middle-length-complement-piece',poly([[x,y-u],[m[0],y-u],...leftArc.slice().reverse()],C.gold,'#f4e1cd')+
      label(388,183,'AB < AP < BP',C.gold,19));
    if(step===4)art+=mark('middle-length-total-probability',frac(389,222,'6 + π − 3√3',12,{color:C.teal,size:20})+write(388,273,['25'],t,{size:21}));
    return art;
  }
  middleLength.prompt=['AP와 BP가 같은 경계, AP와 AB가 같은 경계를 그리고 두 영역을 따로 표시해 보자.','Draw the boundaries AP = BP and AP = AB, then identify the two favourable regions.','画出 AP = BP 与 AP = AB 两条边界，再分别找出两个符合条件的区域。'];

  window.GFIELDProcessAMC10A2025=Object.freeze({
    5:peaks,6:trisectors,9:cubicThree,10:semicircleChord,13:nestedSquares,14:circularSeats,15:rectangleCut,
    20:siloTangent,22:tangentFour,25:middleLength
  });
})();
