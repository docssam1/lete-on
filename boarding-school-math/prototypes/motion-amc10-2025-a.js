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

  const writeMath=(x,y,value,t,size=22)=>window.GFIELDInk2023.write(x,y,[value],t,{size});

  const rideLabels=[
    ['출발점에서의 거리 (mi)','시각','앤디','벳시'],
    ['Distance from start (mi)','Time','Andy','Betsy'],
    ['离出发点的距离（英里）','时刻','安迪','贝齐']
  ];
  function compareCyclistDistances(step,t,locale){
    const labels=rideLabels[locale], at=(time,distance)=>[49+57*time,237-distance*6.05];
    const start=at(0,0),intersection=at(3,24);
    let art=mark('cyclists-distance-lines',label(153,42,labels[0],C.muted,15)+
      seg(start,at(3.7,0),C.muted,1.2)+seg(start,at(0,30),C.muted,1.2)+
      [0,1].map((hour,i)=>{
        const [x,y]=at(hour,0);
        return dot(x,y,2.4,{fill:C.muted})+label(x,y+20,['1:30','2:30'][i],C.muted,14);
      }).join('')+label(267,258,labels[1],C.muted,14)+
      draw(start,at(3.4,27.2),progress(step,1,t),C.blue,2.2)+
      draw(at(1,0),at(3.35,28.2),progress(step,1,t),C.teal,2.2)+
      label(370,76,labels[2],C.blue,17)+label(370,108,'8(t + 1)',C.blue,19)+
      label(370,153,labels[3],C.teal,17)+label(370,185,'12t',C.teal,19));
    if(step===2)art+=mark('cyclists-equal-after-two-hours',seg(intersection,at(3,0),C.gold,1.2,'4 3')+
      seg(intersection,at(0,24),C.gold,1.2,'4 3')+dot(...intersection,5,{fill:C.gold})+
      label(at(3,0)[0],257,'4:30',C.gold,14)+
      label(32,97,'24',C.gold,14)+writeMath(370,223,'t = 2',t,21)+label(370,257,'4:30',C.teal,22));
    return art;
  }
  compareCyclistDistances.stepCount=2;

  const nutNames=[
    ['처음 혼합물','추가 혼합물','땅콩','캐슈너트'],
    ['Initial mix','Added mix','Peanuts','Cashews'],
    ['原有混合坚果','加入的混合坚果','花生','腰果']
  ];
  function trackNutMix(step,t,locale){
    const labels=nutNames[locale],nut=step===3?labels[3]:labels[2];
    const bars=[
      [labels[0],'10 lb',step===3?'20%':'50%',step===3?.2:.5],
      [labels[1],step===3?'5 lb':'x lb',step===3?'40%':'20%',step===3?.4:.2]
    ];
    let art=mark('nut-mix-component-bars',label(379,36,nut,C.muted,16)+bars.map(([name,mass,share,ratio],i)=>{
      const y=64+i*63;
      return label(86,y+24,name,C.muted,15)+
        rect(154,y,211,36,{fill:C.paper,stroke:C.line,width:1.2})+
        rect(154,y,211*ratio,36,{fill:i?C.light:'#e1ebf5',stroke:i?C.teal:C.blue,width:1.2})+
        label(154+211*ratio/2,y+24,share,i?C.teal:C.blue,15)+label(420,y+24,mass,C.ink,16);
    }).join(''));
    if(step===1)art+=mark('nut-mix-peanut-amounts',label(250,218,'5 + 0.2x',C.blue,22));
    if(step===2)art+=mark('nut-mix-equate-forty-percent',label(250,200,'5 + 0.2x = 0.4(10 + x)',C.blue,20)+
      writeMath(250,245,'x = 5',t));
    if(step===3)art+=mark('nut-mix-four-pounds-of-cashews',label(250,201,'10 × 0.2 + 5 × 0.4',C.blue,20)+
      writeMath(250,247,'2 + 2 = 4',t,24));
    return art;
  }
  trackNutMix.stepCount=3;

  function compareLongestSideCases(step,t){
    const a=[74,172],b=[202,172],c=[138,48],d=[281,172],e=[451,172],f=[366,96];
    let art=mark('isosceles-two-longest-sides',poly([a,b,c],C.blue,step===1?'#e1ebf5':C.paper)+
      label(86,118,'2025',C.blue,16)+label(189,118,'2025',C.blue,16)+label(138,196,'k',C.ink,17)+
      label(138,225,'1 ≤ k ≤ 2025',C.blue,18));
    if(step>=2)art+=mark('isosceles-one-longest-side',poly([d,e,f],C.teal,C.light)+
      label(310,126,'a',C.teal,18)+label(423,126,'a',C.teal,18)+label(366,196,'2025',C.ink,16)+
      label(365,53,'2a > 2025',C.teal,18)+label(366,225,'1013 ≤ a ≤ 2024',C.teal,18));
    if(step===3)art+=mark('isosceles-add-disjoint-cases',writeMath(250,270,'2025 + 1012 = 3037',t,24));
    return art;
  }
  compareLongestSideCases.stepCount=3;

  const teamNames=[['학생 팀','교사 팀'],['Students','Teachers'],['学生队','教师队']];
  function solveTeamAverages(step,t,locale){
    const names=teamNames[locale],row=(i,formula,color)=>label(91,75+i*70,names[i],color,17)+
      label(287,75+i*70,formula,color,19)+seg([38,87+i*70],[460,87+i*70],C.line,1);
    let art=mark('team-ages-student-equation',row(0,'12s + a = 14(s + 1)',C.blue)+label(288,112,'a = 2s + 14',C.blue,18));
    if(step>=2)art+=mark('team-ages-teacher-equation',row(1,'55t + a = 52(t + 1)',C.teal)+
      label(287,182,'a = 52 − 3t',C.teal,18)+label(141,222,'2s + 3t = 38',C.ink,18));
    if(step===3)art+=mark('team-ages-solve-and-substitute',label(141,253,'2s + 2t = 30',C.muted,18)+
      label(363,220,'t = 8, s = 7',C.teal,17)+writeMath(363,257,'a = 28',t,23));
    return art;
  }
  solveTeamAverages.stepCount=3;

  function findPolynomialRemainders(step,t){
    let art=mark('polynomial-remainders-at-one-and-two',label(250,46,'P(x) = x³ + x² + ax + b',C.ink,20)+
      label(125,94,'x − 1   →   P(1) = 4',C.blue,18)+label(372,94,'x − 2   →   P(2) = 6',C.teal,18));
    if(step>=2)art+=mark('polynomial-remainders-linear-system',label(125,147,'a + b = 2',C.blue,21)+
      label(372,147,'2a + b = −6',C.teal,21)+draw([163,172],[338,172],progress(step,2,t),C.gold,1.7));
    if(step===3)art+=mark('polynomial-remainders-difference-eighteen',label(250,211,'a = −8, b = 10',C.teal,19)+
      writeMath(250,250,'b − a = 18',t,24));
    return art;
  }
  findPolynomialRemainders.stepCount=3;

  const truthLabels=[['참이라고 가정한 개수','실제로 참인 개수'],['Assumed true count','Actual true count'],['假设真命题个数','实际真命题个数']];
  function testTruthCounts(step,t,locale){
    const slot=i=>214+54*i;
    let art=mark('truth-statements-four-conditions',label(250,50,'n ≥ 1,   n ≥ 2,   n ≤ 2,   n ≤ 3',C.ink,22)+
      label(107,110,truthLabels[locale][0],C.muted,15)+[0,1,2,3,4].map(n=>label(slot(n),110,String(n),C.blue,18)).join('')+
      seg([32,124],[459,124],C.line,1));
    if(step>=2)art+=mark('truth-statements-evaluate-counts',label(107,158,truthLabels[locale][1],C.muted,15)+
      [2,3,4,3,2].map((count,i)=>label(slot(i),158,String(count),i===3?C.teal:C.ink,19)).join(''));
    if(step===3)art+=mark('truth-statements-one-false',rect(slot(3)-18,88,36,83,{fill:'none',stroke:C.teal,width:1.6,rx:3})+
      writeMath(250,233,'4 − 3 = 1',t,24));
    return art;
  }
  testTruthCounts.stepCount=3;

  const sequenceLabels=[['등차수열','등비수열'],['Arithmetic','Geometric'],['等差数列','等比数列']];
  function compareSequenceEndpoints(step,t,locale){
    const slot=i=>202+68*i;
    const row=(values,y,color)=>values.map((v,i)=>label(slot(i),y,v,color,19)).join('');
    let art=mark('sequences-same-fourth-term',label(96,69,sequenceLabels[locale][0],C.muted,16)+
      label(96,118,sequenceLabels[locale][1],C.muted,16)+
      row(step===3?['1','22','43','64']:['1','1 + d','1 + 2d','z'],69,C.blue)+
      row(step===3?['1','4','16','64']:['1','p','p²','p³'],118,C.teal)+
      seg([37,86],[459,86],C.line,1));
    if(step===1)art+=mark('sequences-common-difference',label(194,199,'z = p³',C.teal,21)+
      label(294,199,'d =',C.blue,19)+frac(344,193,'z − 1','3',{color:C.blue,size:19}));
    if(step===2)art+=mark('sequences-smallest-admissible-ratio',
      ['2 → 8','3 → 27','4 → 64'].map((value,i)=>{
        const x=113+137*i;
        return rect(x-57,161,114,48,{fill:i===2?C.light:C.paper,stroke:i===2?C.teal:C.line,width:1.2})+
          label(x,192,value,i===2?C.teal:C.muted,18);
      }).join('')+label(386,245,'64 − 1 = 3 × 21',C.teal,17));
    if(step===3)art+=mark('sequences-sum-of-five-terms',writeMath(250,221,'22 + 43 + 64 + 4 + 16 = 149',t,20));
    return art;
  }
  compareSequenceEndpoints.stepCount=3;

  const digitLabels=[['짝수이면서 소수','짝수','소수','나머지 자리'],['Even and prime','Even','Prime','Other slots'],['既是偶数又是质数','偶数','质数','其余数位']];
  function countEvenPrimeDigits(step,t,locale){
    const names=digitLabels[locale],chips=(x,y,values,color)=>values.map((v,i)=>{
      const pos=x+43*(i-(values.length-1)/2);
      return rect(pos-17,y-22,34,31,{fill:C.paper,stroke:color,width:1.2})+label(pos,y,v,color,16);
    }).join('');
    let art=mark('prime-even-digit-two',label(250,50,names[0],C.muted,17)+chips(250,92,['2'],C.teal)+
      label(250,145,'4 × 2³ = 32',C.teal,21));
    if(step===2)art=mark('prime-even-separate-positions',label(122,48,names[1],C.muted,17)+
      label(377,48,names[2],C.muted,17)+chips(122,95,['4','6','8'],C.blue)+chips(377,95,['3','5','7'],C.teal)+
      label(250,165,'4 × 3 × 3 × 3',C.ink,22)+label(250,222,names[3],C.muted,17)+chips(250,260,['1','9'],C.ink));
    if(step===3)art=mark('prime-even-add-two-counts',label(250,93,'4 × 3 × 3 × 3 × 2² = 432',C.blue,22)+
      writeMath(250,216,'32 + 432 = 464',t,25));
    return art;
  }
  countEvenPrimeDigits.stepCount=3;

  const coinHeader=[['가장 많은 동전 수','배치 수'],['Largest jar count','Placements'],['最多的罐内硬币数','放置方式数']];
  function groupCoinPlacements(step,t,locale){
    const names=coinHeader[locale];
    let art=mark('coin-jars-three-together',label(245,44,names[0],C.muted,16)+label(396,44,names[1],C.muted,16)+
      [[3,0,0],[2,1,0],[1,1,1]].slice(0,step===1?1:3).map((counts,i)=>{
        const y=78+50*i;
        return counts.map((n,j)=>{
          const x=46+j*47;
          return rect(x-17,y-18,34,31,{fill:n?C.light:C.paper,stroke:n?C.teal:C.line,width:1.2})+
            label(x,y+3,String(n),n?C.teal:C.muted,16);
        }).join('')+label(245,y+3,String(3-i),C.blue,18)+label(396,y+3,String([3,18,6][i]),C.teal,18);
      }).join(''));
    if(step===2)art+=mark('coin-jars-remaining-placements',writeMath(250,245,'27 − 3 − 6 = 18',t,23));
    if(step===3)art+=mark('coin-jars-weighted-average',frac(185,225,'3 × 3 + 2 × 18 + 1 × 6','27',{color:C.blue,size:15})+
      label(312,231,'=',C.muted,17)+frac(352,225,'51','27',{size:17,color:C.ink})+
      label(394,231,'=',C.muted,17)+frac(434,225,'17','9',{color:C.teal,size:21}));
    return art;
  }
  groupCoinPlacements.stepCount=3;

  function extractCommonDivisor(step,t){
    let art=mark('paired-remainders-subtract',label(250,46,'273436 − 16 = 273420',C.blue,18)+
      label(250,80,'272760 − 15 = 272745',C.teal,18)+label(250,122,'273420 − 272745 = 675',C.ink,19));
    if(step>=2)art+=mark('paired-remainders-euclidean-steps',label(250,167,'272745 = 675 × 404 + 45',C.blue,19)+
      label(250,200,'675 = 45 × 15',C.teal,19));
    if(step===3)art+=mark('paired-remainders-tens-digit',label(152,253,'N = 45 > 16',C.blue,18)+writeMath(398,252,'4',t,25));
    return art;
  }
  extractCommonDivisor.stepCount=3;

  function combineReciprocalRoots(step,t){
    let art=mark('reciprocal-roots-positive-discriminant',label(250,42,'kx² − 4x − 3',C.ink,21)+
      label(250,80,'16 + 12k > 0',C.blue,19));
    if(step===1)art+=mark('reciprocal-roots-no-common-zero',
      label(250,156,'(k − j)x² = 0   ⇒   x = 0',C.blue,21)+label(250,202,'Pₖ(0) = −3 ≠ 0',C.teal,20));
    if(step>=2)art+=mark('reciprocal-roots-sum-and-product',label(89,128,'r + s =',C.blue,18)+
      frac(149,123,'4','k',{color:C.blue,size:18})+label(223,128,'rs =',C.blue,18)+
      frac(271,123,'−3','k',{color:C.blue,size:18})+
      frac(349,123,'r + s','rs',{color:C.ink,size:17})+label(400,129,'=',C.muted,17)+
      frac(449,123,'−4','3',{size:17,color:C.teal}));
    if(step===3)art+=mark('reciprocal-roots-harmonic-mean',label(99,216,'2025 ×',C.ink,17)+
      frac(166,208,'−4','3',{size:18,color:C.teal})+label(238,216,'= −2700',C.teal,17)+
      frac(360,208,'4050','−2700',{size:18,color:C.blue})+label(411,216,'=',C.muted,17)+
      frac(451,208,'−3','2',{size:20,color:C.teal}));
    return art;
  }
  combineReciprocalRoots.stepCount=3;

  const rowLabels=[['줄','둘째 수','셋째 수'],['Row','Second entry','Third entry'],['行','第二个数','第三个数']];
  function followDoublingRows(step,t,locale){
    const names=rowLabels[locale],header=(x,i)=>label(x,46,names[i],C.muted,15),
      shown=[[0,3,1],[1,2,4],[2,1,6],[3,0,7]];
    let art=mark('doubling-rows-boundary-sum',header(70,0)+header(161,1)+header(265,2)+
      (step===1?shown.slice(0,1):shown).map(([n,x,y],i)=>{
        const top=84+39*i;
        return label(70,top,String(n),C.muted,17)+label(161,top,String(x),C.blue,17)+
          label(265,top,String(y),C.teal,17);
      }).join('')+label(403,83,'−1 + 1 = 0',C.muted,17));
    if(step>=2)art+=mark('doubling-rows-find-row-twelve',label(402,123,'3 × 2¹² = 12288',C.blue,16)+
      label(402,159,'3 − n',C.blue,19));
    if(step===3)art+=mark('doubling-rows-third-entry',label(223,219,'1 + 3 + 2 + ··· − 8',C.ink,20)+
      writeMath(388,220,'= −29',t,24));
    return art;
  }
  followDoublingRows.stepCount=3;

  const setLabels=[['서로소인 두 집합','11부터 20까지'],['Disjoint sets','From 11 to 20'],['互不相交的两个集合','从 11 到 20']];
  function boundSumFreeSet(step,t,locale){
    const names=setLabels[locale];
    let art=mark('sum-free-upper-ten-exhibit',label(250,38,names[1],C.muted,16)+
      Array.from({length:10},(_,i)=>{
        const x=59+42.5*i;
        return rect(x-19,61,38,34,{fill:C.light,stroke:C.teal,width:1.15})+label(x,84,String(i+11),C.teal,15);
      }).join(''));
    if(step===1)art+=label(250,163,'11 + 11 = 22 > 20',C.ink,21);
    if(step>=2)art+=mark('sum-free-complementary-differences',label(250,129,names[0],C.muted,16)+
      rect(49,148,177,48,{fill:'#e1ebf5',stroke:C.blue,width:1.2})+label(139,178,'S',C.blue,21)+
      rect(274,148,177,48,{fill:C.light,stroke:C.teal,width:1.2})+label(362,177,'{m − x : x ∈ S, x < m}',C.teal,15));
    if(step===3)art+=mark('sum-free-inequality',label(154,243,'k + (k − 1) ≤ 20',C.ink,18)+
      writeMath(382,247,'k ≤ 10',t,24));
    return art;
  }
  boundSumFreeSet.stepCount=3;

  function intersectAltitudeAndBisector(step,t){
    const at=(u,v)=>[54+u*2.5,239-v*2.5];
    const b=at(0,0),a=at(80,0),c=at(17.5,25*Math.sqrt(11)/2);
    const foot=at(17.5,0),p=at(17.5,17.5*Math.sqrt(11)/5);
    let art=mark('bisector-altitude-coordinate-triangle',poly([b,a,c],C.ink,'#f3f6f8',1.7)+
      point(b,'B',-10,19)+point(a,'A',11,14)+point(c,'C',-11,-10)+
      label(352,64,'160u = 2800',C.blue,19)+label(318,98,'u =',C.blue,17)+frac(372,93,'35','2',{size:18,color:C.blue}));
    if(step>=2)art+=mark('bisector-altitude-vertical-coordinate',label(310,141,'v =',C.teal,18)+
      frac(375,136,'25√11','2',{color:C.teal,size:18})+label(402,174,'BC = 45',C.muted,16));
    if(step>=3)art+=mark('bisector-altitude-direction',draw(b,p,progress(step,3,t),C.blue,2.5)+
      frac(363,200,'√11','5',{color:C.blue,size:17}));
    if(step===4)art+=mark('bisector-altitude-distance',seg(c,foot,C.teal,1.4,'5 4')+point(p,'P',11,-8,C.teal)+
      label(319,253,'BP =',C.teal,19)+writeMath(391,254,'21',t,24));
    return art;
  }
  intersectAltitudeAndBisector.stepCount=4;

  const sideLabels=[['왼쪽에 놓기','오른쪽에 놓기','쓰지 않기'],['On the left','On the right','Leave out'],['放左边','放右边','不选']];
  function countSinglePeakNumbers(step,t,locale){
    const names=sideLabels[locale];
    let art=mark('single-peak-digits-rise-and-fall',[[77,141,'1'],[162,104,'3'],[250,62,'5'],[337,104,'4'],[422,141,'2']].map(([x,y,v],i)=>
      rect(x-23,y-19,46,35,{fill:i===2?C.light:C.paper,stroke:i===2?C.teal:C.line,width:1.15})+
      label(x,y+4,v,i===2?C.teal:C.muted,18)).join(''));
    if(step>=2)art+=mark('single-peak-digits-three-choices',names.map((v,i)=>label(111+i*139,177,v,C.muted,16)).join('')+
      label(250,218,'3ᵏ⁻¹',C.blue,22));
    if(step===3)art+=mark('single-peak-digits-geometric-sum',label(89,263,'1 + 3 + ⋯ + 3⁸',C.ink,16)+
      label(176,263,'=',C.muted,15)+frac(230,256,'3⁹ − 1','2',{size:17,color:C.blue})+
      writeMath(355,263,'= 9841',t,23));
    return art;
  }
  countSinglePeakNumbers.stepCount=3;

  window.GFIELDProcessAMC10A2025=Object.freeze({
    1:compareCyclistDistances,2:trackNutMix,3:compareLongestSideCases,4:solveTeamAverages,
    5:peaks,6:trisectors,7:findPolynomialRemainders,8:testTruthCounts,9:cubicThree,10:semicircleChord,
    11:compareSequenceEndpoints,12:countEvenPrimeDigits,13:nestedSquares,14:circularSeats,15:rectangleCut,
    16:groupCoinPlacements,17:extractCommonDivisor,18:combineReciprocalRoots,19:followDoublingRows,
    20:siloTangent,21:boundSumFreeSet,22:tangentFour,23:intersectAltitudeAndBisector,
    24:countSinglePeakNumbers,25:middleLength
  });
})();
