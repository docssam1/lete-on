// The drawings follow the explanation steps and original question numbers for this form.
(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const shared=window.GFIELDProcessAMC10B2024;
  const words=(locale,ko,en,zh)=>[ko,en,zh][locale];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const reveal=(name,body,t)=>mark(name,group(body,'opacity="'+t+'"'));
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const polygon=(points,stroke=C.ink,fill='none',width=2)=>
    '<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const point=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const radians=degrees=>degrees*Math.PI/180;
  const rotate=(centre,r,angle)=>[centre[0]+r*Math.cos(radians(angle)),centre[1]-r*Math.sin(radians(angle))];
  function ray(a,b,t,color,width=3){
    const end=point(a,b,t);
    const angle=Math.atan2(end[1]-a[1],end[0]-a[0]);
    const tip=side=>[end[0]-8*Math.cos(angle+side*.55),end[1]-8*Math.sin(angle+side*.55)];
    return t>0?segment(a,end,color,width)+segment(end,tip(1),color,width)+segment(end,tip(-1),color,width):'';
  }
  function arc(origin,r,from,to,color,width=2){
    const a=rotate(origin,r,from),b=rotate(origin,r,to);
    return '<path d="M '+a.join(' ')+' A '+r+' '+r+' 0 0 0 '+b.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="'+width+'"/>';
  }
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color);
  const rightAngle=(point,a,b,color=C.blue)=>{
    const close=p=>{
      const dist=Math.hypot(p[0]-point[0],p[1]-point[1]);
      return [point[0]+(p[0]-point[0])*12/dist,point[1]+(p[1]-point[1])*12/dist];
    };
    const p=close(a),q=close(b),corner=[p[0]+q[0]-point[0],p[1]+q[1]-point[1]];
    return segment(p,corner,color)+segment(corner,q,color);
  };

  function complements(step,t,locale){
    const x=38, unit=4.48, tick=angle=>x+angle*unit;
    let scene=label(240,43,words(locale,'두 각의 합은 90°','Each pair adds to 90°','每对角的和为90°'),C.muted,20);
    scene+=segment([x,155],[tick(90),155],C.line,2);
    for(const degree of [0,1,14,44,45,46,76,89,90]){
      scene+=segment([tick(degree),147],[tick(degree),163],degree===0?C.line:C.muted,1.45);
    }
    for(const [a,b,level,color] of [[1,89,99,C.blue],[14,76,112,C.teal],[44,46,130,C.gold]]){
      const xa=tick(a),xb=tick(b);
      scene+=reveal('pair-'+a,'<path d="M '+xa+' 152 Q '+(xa+xb)/2+' '+(level-37)+' '+xb+' 152" fill="none" stroke="'+color+'" stroke-width="2"/>'+
        label(xa-(a===44?13:0),183,a+'°',color,14)+label(xb+(a===44?13:0),183,b+'°',color,14),
        step===1?part(t,.05,.75):1);
    }
    if(step===1)scene+=label(240,252,'sin² θ + cos² θ = 1',C.teal,22);
    if(step>=2){
      scene+=reveal('unpaired-terms',dot(tick(45),155,4,{fill:C.teal})+dot(tick(90),155,4,{fill:C.teal})+
        label(86,222,words(locale,'44쌍','44 pairs','44对'),C.blue)+
        label(209,222,'sin² 45°',C.teal)+label(316,222,'sin² 90°',C.teal)+
        label(86,260,'44 × 1',C.blue)+frac(209,253,'1','2',{color:C.teal})+label(316,260,'1',C.teal),
        step===2?part(t,0,.75):1);
    }
    if(step===3)scene+=mark('sine-mean',label(419,222,words(locale,'평균','Mean','平均值'),C.muted)+
      frac(420,253,'91','180',{color:C.teal,size:21}));
    return scene;
  }
  complements.prompt=['합이 90°인 각끼리 짝지어 사인 제곱의 평균을 구해 보자.',
    'Pair complementary angles to find the mean of their squared sines.',
    '把互余的角配对，求正弦平方的平均值。'];

  function complexArea(step,t,locale){
    const o=[184,252], unit=22, theta=Math.asin(.75)*180/Math.PI;
    const z=rotate(o,2*unit,theta), z2=rotate(o,4*unit,2*theta), z3=rotate(o,8*unit,3*theta);
    let scene=segment([27,o[1]],[290,o[1]],C.line,1.5)+segment([o[0],66],[o[0],280],C.line,1.5);
    if(step>=2)scene+=reveal('complex-triangles',polygon([o,z,z2],C.blue,'#dcecf8')+
      polygon([o,z2,z3],C.gold,'#f5e5d1')+arc(o,27,theta,2*theta,C.blue)+arc(o,42,2*theta,3*theta,C.gold)+
      label(198,214,'θ',C.blue,15)+label(160,215,'θ',C.gold,15),step===2?part(t,0,.8):1);
    else scene+=polygon([o,z,z2,z3])+segment(o,z2,C.line,1.8,'4 4');
    scene+=vertex(o,'O',-12,21)+vertex(z,'z',17,0)+vertex(z2,'z²',5,-11)+vertex(z3,'z³',-6,-13);
    if(step===1)scene+=mark('power-rays',label(373,128,'|z| = 2',C.ink)+label(373,172,'|z²| = 4',C.ink)+label(373,216,'|z³| = 8',C.ink));
    if(step===2)scene+=label(371,167,words(locale,'두 끼인각이 θ','Both angles are θ','两个夹角都是 θ'),C.ink,17);
    if(step>=3){
      scene+=mark('complex-area-sum',label(374,105,words(locale,'두 넓이의 합','Total area','面积之和'),C.muted,17)+
        label(373,144,'4 sin θ + 16 sin θ',C.ink,16)+label(374,177,'20 sin θ = 15',C.teal,20)+
        label(340,211,'sin θ =',C.teal,16)+frac(403,206,'3','4',{color:C.teal,size:17}));
    }
    if(step===4){
      const foot=[z[0],o[1]];
      scene+=mark('imaginary-coordinate',segment(z,foot,C.teal,3,'4 3')+rightAngle(foot,o,z,C.teal)+
        write(371,259,['2 × ',['3','4'],' = ',['3','2']],t,{size:19}));
    }
    return scene;
  }
  complexArea.prompt=['복소평면에서 대각선을 그리고 두 삼각형의 넓이를 더해 보자.',
    'Draw the diagonal in the complex plane and add the two triangle areas.',
    '在复平面上作出对角线，再把两个三角形的面积相加。'];

  function rotatedHexagon(step,t,locale){
    const o=[149,153], R=105, theta=Math.atan(5*Math.sqrt(3)/11)*180/Math.PI;
    const angle=[210,210+theta,330,330+theta,90,90+theta];
    const positions=angle.map(a=>rotate(o,R,a));
    let scene=dot(...o,R,{fill:'none',stroke:C.line,width:1.3});
    if(step>=2){
      scene+=reveal('six-wedges',positions.map((p,i)=>polygon([o,p,positions[(i+1)%6]],i%2?C.gold:C.blue,i%2?'#f5e5d1':'#dcecf8',1.5)).join(''),
        step===2?part(t,0,.75):1);
      scene+=arc(o,29,210,210+theta,C.blue)+arc(o,46,210+theta,330,C.gold);
    }
    scene+=polygon([positions[0],positions[2],positions[4]],C.blue,'none',1.8)+
      polygon([positions[1],positions[3],positions[5]],C.teal,'none',1.8)+
      polygon(positions,C.ink,'none',1.8)+dot(...o,3,{fill:C.ink})+label(o[0]+8,o[1]-11,'O');
    scene+=positions.map((p,i)=>vertex(p,'ADBECF'[i],[-14,-8,15,15,9,-13][i],[-3,21,14,-8,-10,-8][i])).join('');
    if(step>=2)scene+=rect(105,172,20,22,{rx:4,fill:'#eef5fc'})+label(115,188,'θ',C.blue,16)+
      rect(137,195,79,22,{rx:4,fill:'#fff3e6'})+label(177,211,'120° − θ',C.gold,15);
    if(step===1)scene+=mark('hexagon-radius',ray(o,positions[4],part(t,0,.74),C.blue)+
      label(355,140,words(locale,'외접원의 반지름','Circumradius','外接圆半径'),C.muted,18)+
      label(315,184,'R =',C.blue,20)+frac(374,178,'14','√3',{color:C.blue,size:20}));
    if(step===2)scene+=label(375,154,words(locale,'중심각이 두 종류','Two central angles','两种圆心角'),C.muted,17);
    if(step>=3)scene+=mark('hexagon-area',label(370,93,words(locale,'육각형 넓이','Hexagon area','六边形面积'),C.muted,17)+
      label(373,132,'98√3 cos β = 91√3',C.ink,16)+label(373,166,'β = 60° − θ',C.gold,19)+
      label(334,205,'cos β =',C.teal,16)+frac(390,200,'13','14',{color:C.teal,size:16}));
    if(step===4)scene+=mark('hexagon-tangent',label(332,271,'tan θ =',C.teal)+frac(404,265,'5√3','11',{color:C.teal,size:21}));
    return scene;
  }
  rotatedHexagon.prompt=['회전 중심을 기준으로 여섯 삼각형의 중심각과 넓이를 비교해 보자.',
    'Compare the six central angles and the areas of their triangles.',
    '比较旋转中心处的六个圆心角及相应三角形的面积。'];

  function medianArea(step,t,locale){
    const a=[85,231], b=[252,231], angle=step>=3?90:58;
    const c=rotate(a,167*42/40,angle), m=point(b,c,.5), far=[b[0]+c[0]-a[0],b[1]+c[1]-a[1]];
    let scene=polygon([a,b,c],C.ink,step>=3?'#d9eeea':'#f6f9fc');
    if(step===1)scene+=mark('median-vector',segment(b,far,C.blue,1.6,'4 4')+segment(c,far,C.blue,1.6,'4 4')+
      ray(a,far,part(t,.12,.8),C.blue,2)+vertex(far,'P',13,-4,C.blue)+
      label(385,142,'2x = AP',C.blue,20));
    scene+=segment(a,m,C.teal,3)+dot(...m,3.5,{fill:C.teal});
    if(step<3)scene+=arc(a,27,0,angle,C.gold)+label(a[0]+34,a[1]-13,'θ',C.gold,17);
    scene+=vertex(a,'A',-11,23)+vertex(b,'B',12,13)+vertex(c,'C',-7,-12)+label(m[0]+17,m[1]+1,'M',C.teal,17);
    scene+=label((a[0]+b[0])/2,255,'40')+label((a[0]+c[0])/2-19,(a[1]+c[1])/2,'42')+
      label((a[0]+m[0])/2+7,(a[1]+m[1])/2-13,'x',C.teal,20);
    if(step===2)scene+=mark('median-interval',label(366,122,'−1 < cos θ < 1',C.gold)+
      label(369,160,'1 < x < 41',C.teal,23)+label(367,193,words(locale,'끝값은 제외','Endpoints excluded','不包括端点'),C.muted,17));
    if(step>=3)scene+=mark('median-right-angle',rightAngle(a,b,c,C.gold)+
      label(369,119,words(locale,'넓이가 가장 클 때','Largest area','面积最大时'),C.muted,17)+
      label(364,155,'840 × 1 = 840',C.teal,21)+label(366,192,'2x = 58',C.ink)+label(366,225,'x = 29',C.teal,20));
    if(step===4)scene+=mark('median-final-sum',write(251,279,['1 + 41 + 840 + 29 = 911'],t,{size:20}));
    return scene;
  }
  medianArea.prompt=['두 변의 끼인각이 바뀔 때 중선 길이와 넓이가 어떻게 달라지는지 보자.',
    'Follow the median length and area as the angle between the fixed sides changes.',
    '观察夹角变化时，中线长度与三角形面积怎样变化。'];

  function pyramid(step,t,locale){
    const o=[143,198], v=[143,55], r=107;
    const positions=Array.from({length:8},(_,i)=>{
      const theta=radians(155+45*i);
      return [o[0]+r*Math.cos(theta),o[1]-42*Math.sin(theta)];
    });
    const a=positions[0],b=positions[1],d=positions[3];
    let scene=polygon(positions,C.muted,'#eaf0f5',1.6);
    scene+=positions.map((p,i)=>segment(v,p,C.line,1.4,i===0||i===3?null:'4 4')).join('');
    scene+=segment(o,a,C.blue,2.3)+segment(o,d,C.blue,2.3)+
      vertex(a,'A',-14,0)+vertex(b,'B',-13,14)+vertex(d,'D',12,15)+vertex(o,'O',-12,17)+vertex(v,'V',1,-13);
    scene+=segment(a,v,C.ink,2.4)+segment(v,d,C.ink,2.4);
    if(step===1)scene+=mark('pyramid-base-angle',label(368,142,'3 × 45° = 135°',C.blue,20)+
      label(369,173,words(locale,'밑면의 중심각 AOD','Base angle AOD','底面圆心角 AOD'),C.muted,17));
    if(step>=2){
      scene+=reveal('pyramid-height',segment(v,o,C.gold,2.8,'4 3')+label(o[0]+13,(o[1]+v[1])/2,'h',C.gold,20)+
        rightAngle(v,a,d,C.teal)+label(366,88,'VA ⟂ VD',C.teal,20)+label(367,123,'R² cos 135° + h² = 0',C.ink,16),
        step===2?part(t,0,.75):1);
    }
    if(step>=3)scene+=mark('pyramid-cosine-rule',segment(a,b,C.gold,3)+
      label((a[0]+b[0])/2-10,(a[1]+b[1])/2+4,'1',C.gold)+label(366,175,'(2 − √2)R² = 1',C.blue,18));
    if(step===4)scene+=mark('pyramid-height-squared',label(327,238,'h² =',C.teal,20)+
      frac(397,231,'1 + √2','2',{color:C.teal,size:22}));
    return scene;
  }
  pyramid.prompt=['밑면의 중심각과 옆모서리가 이루는 직각을 높이에 연결해 보자.',
    'Relate the central angle in the base and the perpendicular edges to the height.',
    '利用底面的圆心角和两条互相垂直的侧棱求高。'];

  function stripedBalls(step,t,locale){
    const columns=[33,104,216,354,447], headings=[
      'R',words(locale,'빨간 공 고르기','Choose red','选红球'),
      words(locale,'공통 비율','Striped share','条纹比例'),
      words(locale,'무늬 배치','Patterns','花纹数'),
      words(locale,'합계','Count','合计')
    ];
    const rows=[
      ['0, 6','1','—','64','128'],
      ['1, 5','6','0, 1','2','24'],
      ['2, 4','15','0, ½, 1','14','420'],
      ['3','20','0, ⅓, ⅔, 1','20','400']
    ];
    const visible=[0,2,3,4,4][step-1], highlight=step===2?[0,1]:step===3?[2]:step===4?[3]:[];
    let scene=rect(16,43,447,212,{rx:8,fill:'#fff',stroke:C.line})+
      label(245,25,words(locale,'R은 빨간 공의 수','R is the number of red balls','R 为红球个数'),C.muted,18);
    for(const [i,x] of columns.entries())scene+=label(i===4?x-10:x,69,headings[i],C.muted,15);
    for(const [i,row] of rows.entries()){
      const y=81+i*43;
      if(highlight.includes(i))scene+=rect(19,y+1,441,40,{rx:4,fill:'#e0efec'});
      scene+=segment([20,y],[459,y],C.line,1);
      if(i>=visible)continue;
      const actual=highlight.includes(i)?part(t,.02,.6):1;
      scene+=reveal('stripe-row-'+(i+1),row.map((entry,j)=>label(columns[j]+(j===4?-10:0),y+26,entry,j===4?C.teal:C.ink,17)).join(''),actual);
    }
    if(step===1)scene+=mark('stripe-shares',label(242,143,words(locale,'빨간 공과 파란 공의 줄무늬 비율이 같아야 해.','The red and blue groups must have equal stripe shares.','红球组与蓝球组的条纹比例必须相同。'),C.ink,17)+
      label(245,201,'4⁶ = 4096',C.teal,22));
    if(step===5)scene+=mark('stripes-probability',label(161,282,'128 + 24 + 420 + 400 = 972',C.ink,16)+
      frac(342,275,'972','4096',{color:C.teal,size:15})+label(387,279,'=',C.teal,17)+
      frac(426,275,'243','1024',{color:C.teal,size:15}));
    return scene;
  }
  stripedBalls.prompt=['빨간 공이 몇 개인지에 따라 줄무늬의 비율과 경우의 수를 표로 정리해 보자.',
    'Use the number of red balls to organise the striped shares and assignment counts.',
    '按红球个数列表，比较可行的条纹比例并统计安排数。'];

  window.GFIELDProcessAMC12B2024=Object.freeze({
    7:shared?.[11],9:shared?.[14],11:complements,12:complexArea,19:rotatedHexagon,
    20:medianArea,23:pyramid,25:stripedBalls
  });
})();
