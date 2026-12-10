(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const common=window.GFIELDProcessAMC10A2025;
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
  const arc=(o,r,a,b)=>Array.from({length:33},(_,i)=>polar(o,r,mix(a,b,i/32)));

  function inscribedBisector(step,t){
    const a=[76,221],u=7.2,b=[a[0]+9*u,a[1]],d=polar(a,24*u,60);
    const x=(a[0]+b[0])/2;
    const y=(d[0]**2+d[1]**2-a[0]**2-a[1]**2-2*x*(d[0]-a[0]))/(2*(d[1]-a[1]));
    const ob=[x,y],radius=Math.hypot(x-a[0],y-a[1]);
    const f=[mix(b[0],d[0],3/11),mix(b[1],d[1],3/11)];
    const af=[(f[0]-a[0]),(f[1]-a[1])],acLength=2*((ob[0]-a[0])*af[0]+(ob[1]-a[1])*af[1])/(af[0]**2+af[1]**2);
    const c=[a[0]+acLength*af[0],a[1]+acLength*af[1]],e=polar(ob,radius,153);
    let art=dot(...ob,radius,{fill:'#f4f8fa',stroke:C.line,width:1.6})+poly([a,b,d],C.blue)+seg(e,b,C.line,1.3)+seg(e,d,C.line,1.3);
    art+=mark('inscribed-two-thirty-degree-angles',draw(a,c,progress(step,1,t),C.teal,2)+seg(e,c,C.line,1.3)+
      path(arc(a,32,0,30),C.teal,1.6)+path(arc(a,46,30,60),C.gold,1.6)+
      label(389,83,'30° + 30° = 60°',C.teal,19));
    if(step>=2)art+=mark('inscribed-cosine-rule-chord',draw(b,d,progress(step,2,t),C.blue,3)+
      label(73,244,'9',C.blue,15)+label(71,167,'24',C.blue,15)+label(389,137,'BD² = 441',C.blue,20));
    if(step===3)art+=mark('inscribed-angle-bisector-ratio',point(f,'F',15,8,C.teal)+label(388,181,'BF : FD = 3 : 8',C.teal,20)+
      frac(388,232,63,11,{color:C.teal,size:20}));
    return art+[[a,'A',-9,14],[b,'B',8,15],[c,'C',13,12],[d,'D',13,-6],[e,'E',-13,1]].map(([p,n,x,y])=>point(p,n,x,y)).join('');
  }
  inscribedBisector.prompt=['두 원주각이 만드는 각의 이등분선을 찾아 BD가 나뉘는 비를 구해 보자.','Find the bisector from the inscribed angles and use it to divide BD.','从圆周角找出角平分线，并求它分割 BD 的比。'];

  function realIntercept(step,t){
    const at=([x,y])=>[41+53*x,233-38*y];
    const [w,z,r]=[[2,1],[3,4],[5/3,0]].map(at);
    let art=seg(at([0,0]),at([4.3,0]),C.line)+seg(at([0,-.65]),at([0,5.25]),C.line);
    art+=mark('complex-two-plotted-powers',point(w,'(2, 1)',22,12,C.blue)+point(z,'(3, 4)',19,-10,C.blue)+
      label(382,99,'w² = 3 + 4i',C.blue,21));
    if(step===2)art+=mark('complex-real-axis-intercept',draw(at([1.45,-.65]),at([3.35,5.05]),progress(step,2,t),C.teal,2.3)+
      dot(...r,4.5,{fill:C.gold})+label(382,153,'y = 3x − 5',C.teal,22)+frac(381,208,5,3,{color:C.gold,size:23}));
    return art;
  }
  realIntercept.prompt=['복소평면에 w와 w²를 찍고, 두 점을 잇는 직선이 실수축과 만나는 점을 찾아보자.','Plot w and w², then find where their line meets the real axis.','描出 w 和 w²，找出两点连线与实轴的交点。'];

  function arcRadii(step,t){
    const o=[124,146],inner=69,outer=135,a=43;
    const [pa,pb,pc,pd]=[polar(o,inner,-a),polar(o,outer,-a),polar(o,outer,a),polar(o,inner,a)];
    let art=seg(o,pa,C.line,1.6,'5 5')+seg(o,pd,C.line,1.6,'5 5')+seg(pa,pb,C.ink)+seg(pd,pc,C.ink);
    art+=mark('arc-complementary-central-angles',path(arc(o,inner,a,360-a),C.blue,2.5)+
      path(arc(o,outer,-a,a),C.gold,2.5)+path(arc(o,33,-a,a),C.teal,1.8)+label(o[0]+45,o[1]+6,'θ',C.teal,17)+
      label(387,83,'θ + (2π − θ) = 2π',C.blue,19));
    if(step>=2)art+=mark('arc-reciprocal-radius-equation',frac(316,140,1,'r',{size:16,color:C.teal})+
      label(350,147,'+',C.teal)+frac(399,140,1,'r + 2π',{size:15,color:C.teal})+label(461,146,'= 1',C.teal,20));
    if(step===3)art+=mark('arc-radius-positive-root',label(387,195,'r² + (2π − 2)r − 2π = 0',C.blue,16)+
      label(386,239,'1 − π + √(1 + π²)',C.teal,21));
    return art+[[pa,'A',7,13],[pb,'B',11,11],[pc,'C',11,-7],[pd,'D',11,-8],[o,'O',-11,16]].map(([p,n,x,y])=>point(p,n,x,y)).join('');
  }
  arcRadii.prompt=['큰 호와 작은 호의 중심각을 더하면 한 바퀴가 되는 것을 표시해 보자.','Mark the two central angles that make one full turn.','标出合起来正好是一整周的两个圆心角。'];

  function orthocentre(step,t){
    const at=([x,y])=>[52+7*x,268-7*y];
    const [a,b,c,h]=[[2,31],[8,27],[18,27],[2,3]].map(at);
    let art=poly([a,b,c],C.blue,'#e8f0f7')+point(a,'A',-12,-8)+point(b,'B',-10,11)+point(c,'C',13,6);
    art+=mark('orthocentre-first-altitude',draw(a,[a[0],at([0,0])[1]],progress(step,1,t),C.gold,2.2)+
      label(386,85,'x = 2',C.gold,21));
    if(step>=2)art+=mark('orthocentre-second-altitude',draw(b,h,progress(step,2,t),C.teal,2.3)+seg(b,at([10,35]),C.teal,1.4,'4 4')+
      label(387,138,'y − 27 = 4(x − 8)',C.teal,20));
    if(step===3)art+=mark('orthocentre-coordinate-sum',point(h,'(2, 3)',35,10,C.teal)+write(389,222,['2 + 3 = 5'],t,{size:24}));
    return art;
  }
  orthocentre.prompt=['BC가 수평임을 이용해 A에서 내린 높이부터 표시해 보자.','Use the horizontal side BC to mark the first altitude through A.','利用 BC 水平的条件，先画过 A 的高。'];

  function noFive(step,t,locale){
    const x=33,y=110,u=34;
    let art=Array.from({length:13},(_,i)=>rect(x+i*u,y,30,34,{fill:i<5?'#e4edf6':i>=8?'#f4e4d4':'#fff',stroke:C.line,rx:4})+
      label(x+15+i*u,y+23,i+1,C.ink,16)).join('');
    art+=mark('no-five-disjoint-runs',seg([x,96],[x+4*u+30,96],C.blue,2.5)+seg([x+8*u,96],[x+12*u+30,96],C.gold,2.5)+
      label(248,66,['두 묶음에서 하나씩 빼요','Omit one number from each block','每组至少删去一个数'][locale],C.blue,19));
    if(step>=2)art+=mark('no-five-omission-spacing',[5,9].map(n=>{
      const xx=x+(n-1)*u;
      return rect(xx,y,30,34,{fill:'#d9eeea',stroke:C.teal,width:2,rx:4})+label(xx+15,y+23,n,C.teal,16);
    }).join('')+label(248,183,'x ≤ 5     y − x ≤ 5     y ≥ 9',C.teal,22));
    if(step===3)art+=mark('no-five-three-choices',label(180,229,'(4, 9)   (5, 9)   (5, 10)',C.blue,18)+
      frac(339,224,3,78,{color:C.teal,size:18})+label(378,231,'=',C.teal)+frac(421,224,1,26,{color:C.teal,size:19}));
    return art;
  }
  noFive.prompt=['처음과 끝뿐 아니라, 빠진 두 수 사이에도 연속한 다섯 수가 남지 않게 해 보자.','Break any run of five at each end and between the two omissions.','两端和两个删去的数之间，都不能留下连续五个数。'];

  function ellipseTouch(step,t,locale){
    const ellipse=(x,rx,ry,c,fill)=>'<ellipse cx="'+x+'" cy="140" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2"/>';
    const right=295,large=132.5,small=24,e=(large-small)/(large+small),factor=Math.sqrt(1-e*e);
    const f=[right-large*(1+e),140],g=[right-large*(1-e),140],h=[right-small*(1-e),140],end=[right,140];
    let art=ellipse(right-large,large,large*factor,C.blue,'#f1f6fa')+ellipse(right-small,small,small*factor,C.gold,'#f6eadb')+seg([40,140],[315,140],C.line,1.25)+
      point(f,'F',-5,16)+point(g,'G',-8,20)+point(h,'H',8,19)+point(end,'T',12,-8,C.gold);
    art+=mark('ellipse-axis-area-ratio',label(392,84,'√2025 = 45',C.blue,22));
    if(step>=2)art+=mark('ellipse-common-tangent-focus',draw(g,end,progress(step,2,t),C.teal,3)+seg([right,101],[right,127],C.gold,1.8,'4 3')+
      label(392,139,'a₁(1 − e) = a₂(1 + e)',C.teal,16)+
      label(164,233,['축척을 단순화한 그림','Diagram not to scale','示意图不按比例'][locale],C.muted,15));
    if(step===3)art+=mark('ellipse-eccentricity',label(363,201,'e =',C.teal,21)+frac(416,195,22,23,{color:C.teal,size:21}));
    return art;
  }
  ellipseTouch.prompt=['공통 초점 G에서 오른쪽 접점까지의 거리를 두 타원에서 각각 나타내 보자.','Express the distance from the shared focus G to the right tangency point in both ellipses.','分别用两个椭圆的参数表示公共焦点 G 到右侧切点的距离。'];

  function translatedRoots(step,t){
    const at=([x,y])=>[147+44*x,147-43*y],p=at([-2,0]),q=at([1,2]),r=at([1,-2]);
    let art=seg(at([-2.75,0]),at([2.85,0]),C.line)+seg(at([0,-2.7]),at([0,2.6]),C.line);
    art+=mark('complex-roots-translate',label(382,80,'u = z + 2i',C.blue,23)+label(380,107,'u³ + u + 10 = 0',C.blue,18));
    if(step>=2)art+=mark('complex-roots-three-points',poly([p,q,r],C.blue,'#e5edf5')+
      point(p,'−2',-11,16,C.blue)+point(q,'1 + 2i',25,-7,C.blue)+point(r,'1 − 2i',25,14,C.blue));
    if(step===3)art+=mark('complex-roots-triangle-area',draw(p,at([1,0]),progress(step,3,t),C.gold,2.5)+seg(q,r,C.teal,3)+
      label(123,136,'3',C.gold,15)+label(201,156,'4',C.teal,15)+write(386,215,['4 × 3 ÷ 2 = 6'],t,{size:21}));
    return art;
  }
  translatedRoots.prompt=['평행이동한 복소평면에서 세 근을 표시하고, 세로 밑변과 수평 높이를 찾아보자.','Plot the translated roots and identify the vertical base and horizontal height.','在平移后的复平面上标出三根，并找出竖直底边与水平的高。'];

  function roofSolid(step,t,locale){
    const at=([x,y,z])=>[41+16*x+6*y,242-5*x+4*y-12*z];
    const [a,b,c,d,g,h,p,q,r,s]=[[0,0,0],[0,8,0],[13,8,0],[13,0,0],[3,4,12],[10,4,12],
      [3,0,0],[3,8,0],[10,0,0],[10,8,0]].map(at);
    const [gg,hh]=[[3,4,0],[10,4,0]].map(at);
    let art=poly([a,b,c,d],C.line,'#f6f8fa')+seg(a,d,C.muted,1.4,'5 4')+seg(b,c,C.blue,1.6)+
      seg(a,g,C.blue)+seg(b,g,C.blue)+seg(g,h,C.blue)+seg(h,c,C.blue)+seg(h,d,C.blue);
    art+=mark('roof-ridge-insets',label(389,70,'13 = 3 + 7 + 3',C.blue,20)+label((g[0]+h[0])/2,(g[1]+h[1])/2-9,'7',C.blue,15));
    if(step>=2)art+=mark('roof-height-right-triangle',draw(g,gg,progress(step,2,t),C.gold,2.8)+seg(a,gg,C.gold,1.7,'4 3')+
      label(391,118,'√(13² − 3² − 4²)',C.gold,19)+label(390,142,'= 12',C.gold,20));
    if(step>=3)art+=mark('roof-prism-and-pyramids',poly([p,q,g],C.teal,'#d8ebe8')+poly([r,s,h],C.teal,'#d8ebe8')+
      seg(p,r,C.teal)+seg(q,s,C.teal)+seg(g,h,C.teal)+seg(h,hh,C.gold,1.7,'4 3')+
      label(390,186,['삼각기둥과 두 각뿔','Prism and two pyramids','三棱柱和两个棱锥'][locale],C.teal,17));
    if(step===4)art+=mark('roof-total-volume',write(393,248,['336 + 192 = 528'],t,{size:19}));
    return art;
  }
  roofSolid.prompt=['능선의 양 끝을 지나는 단면을 표시하고, 가운데와 양끝의 부피를 각각 구해 보자.','Mark the section through each ridge endpoint to identify the middle and the two ends.','标出经过顶部棱两端的两个截面，再分别求中间与两端的体积。'];

  function probabilityPyramid(step,t,locale){
    const at=([x,y,z])=>[69+122*x+59*y,232-25*x+26*y-123*z];
    const o=at([0,0,0]),a=at([1,0,0]),b=at([1,.5,0]),c=at([1,.5,.5]),d=at([1,0,.5]);
    const cube=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
    let art=cube.flatMap((p,i)=>[1,2,4].filter(bit=>!(i&bit)).map(bit=>seg(at(p),at(cube[i+bit]),C.line,1.5))).join('');
    art+=mark('probability-unit-cube',point(o,'0',-12,16)+point(a,'x = 1',24,-8,C.blue)+
      label(393,76,['부피로 확률 구하기','Probability as volume','用体积表示概率'][locale],C.blue,18));
    if(step>=2)art+=mark('probability-growing-square-section',poly([a,b,c,d],C.teal,'#d9eeea')+
      [b,c,d].map(p=>draw(o,p,progress(step,2,t),C.teal,2.1)).join('')+
      frac(397,132,'x',2,{color:C.teal,size:19}));
    if(step===3)art+=mark('probability-three-pyramids',label(324,220,'3 ×',C.ink,22)+frac(373,214,1,12,{size:18})+
      label(414,220,'=',C.ink,20)+frac(461,214,1,4,{color:C.teal,size:20}));
    return art;
  }
  probabilityPyramid.prompt=['x를 고정하고 y와 z의 범위를 그려 정사각형 단면이 어떻게 자라는지 보자.','Fix x and draw the range of y and z to see how the square section grows.','固定 x，画出 y、z 的范围，观察正方形截面如何变大。'];

  function ringOfCircles(step,t){
    const v=Math.sqrt(6)+Math.sqrt(2),u=25,o=[142,149],centres=Array.from({length:12},(_,i)=>polar(o,u*v,15+i*30));
    const [a,b]=centres,mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
    let art=dot(...o,u*(v-1),{fill:'#edf5f4',stroke:C.teal,width:1.7})+centres.map(p=>dot(...p,u,{fill:'none',stroke:C.blue,width:1.5})).join('');
    art+=mark('ring-twelve-centres',poly(centres,C.blue,'none',1.2)+centres.map(p=>dot(...p,2.4,{fill:C.blue})).join('')+label(392,83,'360° ÷ 12 = 30°',C.blue,19));
    if(step>=2)art+=mark('ring-half-chord',poly([o,a,b],C.gold,'none',2)+draw(o,mid,progress(step,2,t),C.gold,2.3)+
      path(arc(o,39,15,30),C.gold,2)+label(o[0]+48,o[1]-14,'15°',C.gold,14)+
      label(358,146,'sin 15° =',C.gold,17)+frac(442,141,1,'r + 1',{color:C.gold,size:16}));
    if(step===3)art+=mark('ring-radius-value',label(392,203,'r = √6 + √2 − 1',C.teal,20)+write(393,245,['7'],t,{size:23}));
    return art;
  }
  ringOfCircles.prompt=['이웃한 두 원의 중심 사이를 잇고, 중심각을 반으로 나누어 직각삼각형을 만들자.','Join two neighbouring centres and halve the central angle to form a right triangle.','连接两个相邻圆心，把圆心角平分成两个直角三角形。'];

  function rationalDomains(step,t,locale){
    const y=99, xs=[103,179,294,371];
    const axis=seg([32,y],[467,y],C.line,1.7);
    const closed=(x,c)=>dot(x,y,5,{fill:c,stroke:c,width:2});
    const open=(x,c)=>dot(x,y,5,{fill:C.paper,stroke:c,width:2});
    let art=axis;
    art+=mark('domain-closed-zeros',draw([xs[0],y],[xs[1],y],progress(step,1,t),C.blue)+
      closed(xs[0],C.blue)+closed(xs[1],C.blue)+label(xs[0],y+23,'a',C.blue,16)+label(xs[1],y+23,'b',C.blue,16)+
      label(141,67,['분자의 영점','Zeros of the numerator','分子的零点'][locale],C.blue,16));
    if(step>=2)art+=mark('domain-open-poles',draw([xs[2],y],[xs[3],y],progress(step,2,t),C.gold)+
      open(xs[2],C.gold)+open(xs[3],C.gold)+label(xs[2],y+23,'c',C.gold,16)+label(xs[3],y+23,'d',C.gold,16)+
      label(333,67,['분모의 영점','Zeros of the denominator','分母的零点'][locale],C.gold,16));
    if(step>=3)art+=mark('domain-cancelled-formula',frac(250,163,'(x − a)(x − b)','(x − c)(x − d)',{color:C.teal,size:19}));
    if(step>=4)art+=mark('domain-repeated-pole-five-functions',label(159,218,['공통근: c 또는 d','Shared root: c or d','公共根：c 或 d'][locale],C.blue,16)+
      label(159,247,['함수 5개','5 functions','5 个函数'][locale],C.blue,17));
    if(step>=5)art+=mark('domain-extra-hole-three-positions',[63,235,425].map(x=>open(x,C.muted)).join('')+
      label(352,218,['공통근: 나머지 수','Shared root: fifth value','公共根：第五个数'][locale],C.gold,16)+
      label(350,247,['함수 3개','3 functions','3 个函数'][locale],C.gold,17));
    if(step===6)art+=mark('domain-eight-functions',write(253,279,['5 + 3 = 8'],t,{size:23}));
    return art;
  }
  const writeMath=(x,y,value,t,size=22)=>window.GFIELDInk2023.write(x,y,[value],t,{size});

  function matchLogarithmicCoefficients(step,t){
    let art=mark('log-model-expand-one-product',label(250,53,'v = k nᵃmᵇ',C.blue,23)+
      label(250,105,'log v = log k + a log n + b log m',C.ink,19));
    if(step>=2)art+=mark('log-model-identify-exponents',label(133,163,'n = 5  →  b = 2',C.blue,18)+
      label(367,163,'m = 25  →  a = 4',C.teal,18));
    if(step===3)art+=mark('log-model-constant-and-sum',label(136,220,'k × 25² = 10⁴',C.blue,20)+
      label(136,248,'k = 16',C.teal,19)+writeMath(371,243,'16 + 4 + 2 = 22',t,20));
    return art;
  }
  matchLogarithmicCoefficients.stepCount=3;

  const countHeadings=[['가능한 (b, c) 개수','순서대로 고른 경우'],['Valid (b, c) pairs','Orders per selection'],['符合条件的 (b, c) 数对数','每组的排列数']];
  function countOrderedProductTriples(step,t,locale){
    let art=mark('products-sort-three-positive-values',label(250,51,'1 ≤ a < b < c ≤ 8',C.blue,22)+
      label(250,91,'ab > c',C.teal,20));
    if(step===2)art+=mark('products-two-automatic-inequalities',label(138,184,'ac ≥ c > b',C.blue,20)+
      label(362,184,'bc ≥ c > a',C.teal,20));
    if(step>=3){
      const x=i=>181+i*53;
      art+=mark('products-count-by-smallest-value',label(250,120,'b + 1 ≤ c ≤ min(8, ab − 1)',C.ink,16)+
        label(100,161,'a',C.muted,15)+label(94,194,countHeadings[locale][0],C.muted,14)+
        [0,11,10,6,3,1].map((v,i)=>label(x(i),161,String(i+1),C.blue,16)+label(x(i),194,String(v),C.teal,17)).join(''));
    }
    if(step===4)art+=mark('products-six-orders-per-selection',label(128,245,countHeadings[locale][1],C.muted,15)+
      writeMath(347,250,'31 × 6 = 186',t,24));
    return art;
  }
  countOrderedProductTriples.stepCount=4;

  function combineSymmetricCubicTerms(step,t){
    let art=mark('cubic-pairs-root-coefficients',label(146,45,'a + b + c = 0',C.blue,18)+
      label(362,45,'ab + bc + ca = k',C.teal,18)+label(250,81,'abc = −1',C.ink,18));
    if(step>=2)art+=mark('cubic-pairs-factor-a-common-product',label(250,133,'a³b² + a²b³ = a²b²(a + b) = −a²b²c',C.blue,17)+
      label(250,179,'−abc(ab + bc + ca)',C.teal,22));
    if(step===3)art+=mark('cubic-pairs-equal-k',label(175,244,'−(−1)k',C.blue,21)+writeMath(323,244,'= k',t,26));
    return art;
  }
  combineSymmetricCubicTerms.stepCount=3;

  function selectPowersOfTwo(step,t){
    if(step===1)return mark('powers-of-two-exclude-zero-exponents',label(250,92,'964 = 4 × 241',C.blue,25)+
      label(250,160,'2ᵃ ≠ 964',C.ink,23)+label(250,220,'k, m ≥ 1',C.teal,22));
    let art=mark('powers-of-two-cancel-geometric-sums',label(97,65,'q = 2ᵏ',C.blue,18)+
      label(200,69,'2ᵃ ×',C.ink,18)+frac(270,62,'qᵐ⁺¹ + 1','q + 1',{color:C.blue,size:19})+
      label(354,69,'= 964',C.ink,18)+label(443,69,'a = 2',C.teal,17));
    if(step>=3)art+=mark('powers-of-two-divisors-of-two-forty',label(250,119,'q | 240',C.teal,18)+
      [2,4,8,16].map((value,i)=>{
        const x=107+i*95,works=step===4&&i===3;
        return rect(x-39,143,78,41,{fill:works?C.light:C.paper,stroke:works?C.teal:C.line,width:1.2})+
          label(x,170,String(value),works?C.teal:C.blue,18)+(step===4?label(x,209,String(241*(value+1)-1),works?C.teal:C.muted,16):'');
      }).join(''));
    if(step===4)art+=mark('powers-of-two-only-sixteen-cubed',label(388,235,'16³',C.teal,17)+
      writeMath(250,270,'2 + 4 + 2 = 8',t,23));
    return art;
  }
  selectPowersOfTwo.stepCount=4;

  window.GFIELDProcessAMC12A2025=Object.freeze({
    1:common[1],2:common[2],3:common[4],4:common[8],5:common[13],6:common[14],7:matchLogarithmicCoefficients,
    8:inscribedBisector,9:realIntercept,10:arcRadii,11:orthocentre,12:common[18],13:noFive,14:ellipseTouch,
    15:common[21],16:common[23],17:translatedRoots,18:countOrderedProductTriples,19:combineSymmetricCubicTerms,
    20:roofSolid,21:selectPowersOfTwo,22:probabilityPyramid,23:common[24],24:ringOfCircles,25:rationalDomains
  });
})();
