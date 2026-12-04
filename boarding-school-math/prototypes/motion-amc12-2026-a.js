(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,group,mix,part}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const common=window.GFIELDProcessAMC10A2026;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const poly=(p,c,f='none',w=2)=>'<polygon points="'+p.map(q=>q.join(',')).join(' ')+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  const point=(p,n,x,y,color=C.ink)=>dot(...p,3,{fill:color})+label(p[0]+x,p[1]+y,n,color,14);
  const hex=(o,r)=>Array.from({length:6},(_,i)=>[o[0]+r*Math.cos(i*Math.PI/3),o[1]+r*Math.sin(i*Math.PI/3)]);

  function joinedBoxes(step,t){
    const x=60,y=54,w=180,h=175,wall=14;
    const timber='#e8d8bc';
    const block=(x,y,w,h)=>rect(x,y,w,h,{fill:timber,stroke:C.gold,width:1.25});
    let art=mark('box-cavity-section',rect(x,y,w,h,{stroke:C.ink})+
      [block(x,y,wall,h),block(x+w-wall,y,wall,h),block(x+wall,y,w-2*wall,wall),block(x+wall,y+h-wall,w-2*wall,wall)].join('')+
      seg([x,y+h/2],[x+wall,y+h/2],C.ink,2)+seg([x+w-wall,y+h/2],[x+w,y+h/2],C.ink,2)+
      seg([x+wall,y+h/2],[x+w-wall,y+h/2],C.muted,1,'5 4')+
      label(152,252,'b − 2',C.gold,17)+label(255,148,'2a − 2',C.gold,15)+
      label(371,84,'(2a − 2, b − 2, c − 2)',C.blue,17));
    if(step>=2)art+=mark('box-longest-dimension',label(374,128,'2a − 2 = c',C.teal,20)+
      draw([150,y+wall+3],[150,y+h-wall-3],progress(step,2,t),C.teal,2));
    if(step>=3)art+=mark('box-match-remaining',label(373,173,'b − 2 = a',C.teal,19)+label(373,202,'c − 2 = b',C.teal,19));
    if(step===4)art+=mark('box-dimensions-result',write(374,254,['6 + 8 + 10 = 24'],t,{size:20}));
    return art;
  }
  joinedBoxes.prompt=['두 상자를 맞댄 단면에서 나무판의 두께를 어느 방향에서 빼야 할까?','Use a cross-section to see which wall thicknesses reduce the cavity.','观察对接的截面，找出各方向需要扣除的板厚。'];

  function sphereSections(step,t){
    const u=13.1;
    const at=([x,y,z])=>[133+u*(x-y*.59),223-u*(z+x*.23+y*.25)];
    const origin=at([0,0,0]),centre=at([Math.sqrt(32),Math.sqrt(65),Math.sqrt(72)]);
    const project=[
      at([0,Math.sqrt(65),Math.sqrt(72)]),at([Math.sqrt(32),0,Math.sqrt(72)]),at([Math.sqrt(32),Math.sqrt(65),0])
    ];
    const axes=[[13,0,0],[0,11,0],[0,0,14]],grad=[C.blue,C.teal,C.gold];
    let art=mark('sphere-perpendicular-planes',[
      poly([origin,at(axes[0]),at([13,11,0]),at(axes[1])],C.line,'#edf3f9',.9),
      poly([origin,at(axes[1]),at([0,11,14]),at(axes[2])],C.line,'#f9f7eb',.9),
      poly([origin,at(axes[0]),at([13,0,14]),at(axes[2])],C.line,'#eaf4f2',.9)
    ].join('')+point(origin,'P',-13,17)+point(centre,'O',13,-7)+label(382,73,'d² + r² = 9²',C.blue,20));
    if(step>=2)art+=mark('sphere-three-perpendicular-lengths',project.map((p,i)=>draw(centre,p,progress(step,2,t),grad[i],2.5)+
      dot(...p,3,{fill:grad[i]})).join('')+
      ['9² − 7² = 32','9² − 4² = 65','9² − 3² = 72'].map((l,i)=>label(376,116+27*i,l,grad[i],17)).join(''));
    if(step===3)art+=mark('sphere-centre-distance',seg(origin,centre,C.ink,2.1,'4 3')+
      label(375,219,'OP² = 32 + 65 + 72',C.teal,18)+write(374,252,['13'],t,{size:24}));
    return art;
  }
  sphereSections.prompt=['교점 P를 원점으로 두고 구의 중심 O에서 세 평면에 수선을 내려 보자.','Put P at the origin and draw a perpendicular from O to each plane.','以 P 为原点，从 O 向三个平面分别作垂线。'];

  function trigRoots(step,t){
    const o=[134,154],r=94;
    const polar=a=>[o[0]+r*Math.cos(a),o[1]-r*Math.sin(a)];
    let art=mark('trig-unit-circle',dot(...o,r,{fill:'#f6f8fa',stroke:C.line,width:1.3})+
      seg([25,o[1]],[243,o[1]],C.line,1)+seg([o[0],45],[o[0],263],C.line,1)+
      label(358,76,'sin(2x)(2cos x + 1)',C.blue,18)+label(356,116,'cos x(2cos x + 1)',C.teal,18));
    if(step>=2)art+=mark('trig-three-factors',label(358,194,'(2cos x + 1) cos x (2sin x − 1) = 0',C.ink,14));
    if(step===3){
      const families=[[[2*Math.PI/3,4*Math.PI/3],C.blue],[[Math.PI/2,3*Math.PI/2],C.teal],[[Math.PI/6,5*Math.PI/6],C.gold]];
      art+=mark('trig-six-distinct-roots',families.map(([values,color])=>values.map(a=>{
        const p=polar(a);
        return draw(o,p,progress(step,3,t),color,1.6)+dot(...p,5,{fill:color});
      }).join('')).join('')+write(357,244,['2 + 2 + 2 = 6'],t,{size:20}));
    }
    return art;
  }
  trigRoots.prompt=['각 인수가 0이 되는 각을 단위원 위에서 확인해 보자.','Locate the angles where each factor is zero on the unit circle.','在单位圆上标出使各因式为零的角。'];

  function cookieRegion(step,t){
    const o=[145,147],radius=112,p=hex(o,radius);
    const midpoint=[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2];
    const candidate=[178,159];
    let art=mark('cookie-triangle-areas',poly(p,C.ink,'#f6f5ef')+poly([candidate,p[0],p[1]],C.blue,'#e1edf5')+
      p.map(q=>seg(candidate,q,C.line,1.3)).join('')+
      point(candidate,'P',-8,15)+seg(o,midpoint,C.muted,1.25,'5 4')+
      label(177,171,'h',C.muted,14)+label(366,78,'A = 3sh',C.blue,20));
    const normal=[Math.sqrt(3)/2,.5],distance=(midpoint[0]-candidate[0])*normal[0]+(midpoint[1]-candidate[1])*normal[1];
    const foot=[candidate[0]+distance*normal[0],candidate[1]+distance*normal[1]];
    if(step>=2)art+=mark('cookie-minimum-height',draw(candidate,foot,progress(step,2,t),C.blue,1.5)+label(209,166,'t',C.blue,15)+
      label(371,126,'st ÷ 2 ≥ 3sh ÷ 10',C.blue,18)+
      label(368,156,'t ≥ 3h ÷ 5',C.teal,19));
    if(step>=3)art+=mark('cookie-inner-hexagon',poly(hex(o,radius*mix(1,.4,progress(step,3,t))),C.teal,C.light)+
      point(o,'',0,0,C.teal)+label(373,205,'2h ÷ 5',C.teal,20));
    if(step===4)art+=mark('cookie-area-probability',label(342,249,'(2 ÷ 5)² =',C.teal,20)+frac(416,243,'4','25',{color:C.teal,size:20}));
    return art;
  }
  cookieRegion.prompt=['조각이 충분히 크려면 점 P는 각 변에서 얼마나 떨어져 있어야 할까?','Find the distance P must keep from every side so all slices are large enough.','要让每一块都足够大，点 P 至少要离各边多远？'];

  function birdTree(step,t){
    const p=[[151,52],[99,107],[203,107],[74,162],[124,162],[179,162],[228,162],[74,217]];
    let art=mark('bird-left-right-subflocks',[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7]].map(([a,b])=>seg(p[a],p[b],b<3?C.teal:C.line,2)).join('')+
      p.map((q,i)=>dot(...q,i===0?8:6,{fill:i===0?C.gold:[1,3,4,7].includes(i)?C.blue:C.teal})).join('')+
      label(98,245,'4',C.blue,18)+label(204,245,'3',C.teal,18)+label(371,65,'T(1) = 1',C.blue,19));
    if(step>=2)art+=mark('bird-recurrence',label(373,111,'T(n − 1)',C.blue,18)+label(373,140,'T(i) × T(n − 1 − i)',C.teal,17));
    if(step>=3)art+=mark('bird-subflock-counts',label(373,182,'1, 1, 2, 4, 9, 21',C.blue,19));
    if(step===4)art+=mark('bird-total-formations',label(373,223,'21 + 9 + 8 + 8 + 9 + 21',C.ink,17)+write(373,264,['76'],t,{size:24}));
    return art;
  }
  birdTree.prompt=['대열 맨 앞의 새를 기준으로 왼쪽 무리와 오른쪽 무리를 따로 세어 보자.','Count the left and right subflocks separately at the head of the formation.','从队伍最前面的鸟开始，分别数出左右小群的队形。'];

  function trapezoidCircles(step,t){
    const r=14-4*Math.sqrt(10),s=26-8*Math.sqrt(10),h=3*r,u=51;
    const at=([x,y])=>[44+u*x,259-u*y];
    const [a,b,c,d]=[[0,0],[4,0],[4,h-3],[0,h]].map(at);
    const o=at([r,r]),q=at([4-s,s]);
    const ob=at([r,0]),qb=at([4-s,0]),od=at([1.6*r,h-1.2*r]),qc=at([4-.4*s,h-3+.3*s]);
    let art=mark('trapezoid-two-tangent-circles',poly([a,b,c,d],C.ink,'#f6f8fa')+
      dot(...o,u*r,{fill:'#dbe8f5',stroke:C.blue,width:1.7})+
      dot(...q,u*s,{fill:C.light,stroke:C.teal,width:1.7})+
      [[a,'A',-11,16],[b,'B',9,16],[c,'C',12,-1],[d,'D',-11,-5],[o,'O₁',-12,-5],[q,'O₂',11,11]].map(([p,n,x,y])=>point(p,n,x,y)).join('')+
      label(348,56,'tan(D ÷ 2) = ½',C.blue,17)+label(348,83,'tan(C ÷ 2) = 2',C.teal,17));
    if(step>=2)art+=mark('trapezoid-vertex-tangents',[ob,qb,od,qc].map(p=>dot(...p,3.3,{fill:C.gold})).join('')+
      label(359,119,'2r, s ÷ 2',C.gold,18));
    if(step>=3)art+=mark('trapezoid-equal-common-tangents',seg(o,q,C.muted,1.35,'5 3')+
      draw(ob,qb,progress(step,3,t),C.gold,3)+draw(od,qc,progress(step,3,t),C.gold,3)+label(365,152,'2√(rs)',C.gold,19));
    if(step>=4)art+=mark('trapezoid-equations',label(363,186,'s = 2r − 2',C.blue,18)+label(365,216,'√r + √s = 2',C.blue,18));
    if(step===5)art+=mark('trapezoid-centre-distance',label(351,261,'40 − 12√10',C.teal,20)+write(446,266,['62'],t,{size:22}));
    return art;
  }
  trapezoidCircles.prompt=['AB와 DC에서 두 접점 사이의 길이가 왜 같은지 비교해 보자.','Compare the contact-point separations along AB and DC.','比较 AB 和 DC 上两切点间的距离。'];

  window.GFIELDProcessAMC12A2026=Object.freeze({
    2:common[3],10:common[15],14:joinedBoxes,16:common[21],17:common[22],
    18:sphereSections,19:trigRoots,21:cookieRegion,22:birdTree,24:trapezoidCircles
  });
})();
