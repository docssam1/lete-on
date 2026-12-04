// Independent diagram of the coordinate conditions. Annotations appear only on the relevant step.
(() => {
  const tr=(ko,en,zh)=>[ko,en,zh], esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const navy='#243953', teal='#006c65', copper='#954813', faint='#d9e2e9';
  const title=tr('직선과 직사각형의 교점','Where lines meet a rectangle','直线与长方形边界的交点');
  // The original and the exercise have different coordinates. In each plot x and y use one scale.
  function plot({a,b,ab,cd,box,zoom,step,marked=[],cdProbe=false,name,language}){
    const [xmin,xmax,ymin,ymax]=zoom, scale=Math.min(390/(xmax-xmin),254/(ymax-ymin));
    const x0=(500-(xmax-xmin)*scale)/2, y0=(337-(ymax-ymin)*scale)/2;
    const x=v=>x0+(v-xmin)*scale, y=v=>y0+(ymax-v)*scale;
    let h='';
    const line=(x1,y1,x2,y2,stroke,w=1,d='')=>'<line x1="'+x(x1)+'" y1="'+y(y1)+'" x2="'+x(x2)+'" y2="'+y(y2)+'" stroke="'+stroke+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
    const text=(v,w,msg,an='middle',dx=0,dy=0,size=12,col=navy)=>'<text x="'+(x(v)+dx)+'" y="'+(y(w)+dy)+'" font-size="'+size+'" font-weight="550" text-anchor="'+an+'" fill="'+col+'">'+esc(msg)+'</text>';
    const point=(v,w,col,r=3.6)=>'<circle cx="'+x(v)+'" cy="'+y(w)+'" r="'+r+'" fill="'+col+'" stroke="white" stroke-width="1.4"/>';
    for(let i=Math.ceil(xmin);i<=xmax;i++){h+=line(i,ymin,i,ymax,faint);if((xmin>0||i%2===0)&&i!==0)h+=text(i,ymin,i,'middle',0,17);}
    for(let j=Math.ceil(ymin);j<=ymax;j++){h+=line(xmin,j,xmax,j,faint);if(ymin>0||j%2===0)h+=text(xmin,j,j,'end',-8,4);}
    if(xmin<=0)h+=line(0,ymin,0,ymax,navy,1.6);if(ymin<=0)h+=line(xmin,0,xmax,0,navy,1.6);
    h+=text(xmax,ymin,'x','start',10,4,15)+text(xmin,ymax,'y','middle',0,-9,15);
    const [x1,y1,x2,y2]=box;
    h+='<rect x="'+x(x1)+'" y="'+y(y2)+'" width="'+((x2-x1)*scale)+'" height="'+((y2-y1)*scale)+'" fill="#d7e6f7" fill-opacity=".8" stroke="'+navy+'" stroke-width="2.5"/>';
    function extended(fn,color,pattern) {
      let xs=[xmin,xmax,(ymin-fn(0))/(fn(1)-fn(0)),(ymax-fn(0))/(fn(1)-fn(0))].filter(v=>v>=xmin-.001&&v<=xmax+.001&&fn(v)>=ymin-.001&&fn(v)<=ymax+.001).sort((a,b)=>a-b);
      if(xs.length>=2)h+=line(xs[0],fn(xs[0]),xs.at(-1),fn(xs.at(-1)),color,2.6,pattern);
    }
    if(step>=1)extended(ab,teal,'');if(step>=2)extended(cd,copper,'7 4');
    if(xmin===0)for(const [pts,labels,col] of [[a,['A','B'],teal],[b,['C','D'],copper]]){
      for(let j=0;j<2;j++){const [u,v]=pts[j];h+=point(u,v,col)+text(u,v,labels[j],'start',6,-6,12,col);}
    }
    if(xmin>0 && step){h+=text(xmax,ab(xmax),'AB','start',6,-3,13,teal);if(step>=2)h+=text(xmax,cd(xmax),'CD','start',6,-3,13,copper);}
    if(cdProbe){const v=cd(x1);h+=line(x1,y1,x1,v,copper,2,'2 3')+point(x1,v,copper,4.8)+text(x1,v,'(15, 2.5)','end',-8,12,14,copper);}
    for(const [u,v,label,dy] of marked)h+=point(u,v,teal,5.8)+text(u,v,label,'start',8,dy||-8,14);
    return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(name)+'" width="100%" viewBox="0 0 500 337" style="display:block;background:white;font-family:system-ui,sans-serif"><title>'+esc(name)+'</title>'+h+'</svg>';
  }
  const problem={
    program:'amc8',year:2023,form:'',number:7,answer:'B',result:'1',title,
    hint:tr("각 직선의 두 점에서 x와 y가 얼마나 변하는지 구해 보세요. x = 0인 점의 y좌표는 y절편이에요.", "Find the change in x and the change in y for each pair of points. The point with x = 0 gives the y-intercept.", "分别求每组两点的横坐标和纵坐标的变化量。横坐标为 0 的点给出 y 轴截距。"),
    idea:tr("두 직선의 방정식에 x = 15를 대입한 뒤, 기울기의 부호로 x가 16까지 커지는 동안 y가 어떻게 변하는지 확인해요.", "Substitute x = 15 into both equations, then use the sign of each slope to see how y changes as x increases to 16.", "先把 x = 15 代入两条直线的方程，再根据斜率的正负判断 x 增加到 16 时 y 如何变化。"),
    steps:[
      {title:tr("직선 AB의 방정식", "Equation of line AB", "直线 AB 的方程"),
        line:tr("기울기는 y의 증가량을 x의 증가량으로 나눈 값이에요. A(0, 0)에서 B(3, 1)까지는 y가 1, x가 3만큼 증가하므로 기울기는 1/3이에요. A의 좌표에서 y절편이 0이므로 직선 AB의 방정식은 y = x/3이에요.", "From A(0, 0) to B(3, 1), y increases by 1 and x increases by 3. The slope, change in y divided by change in x, is 1/3. Point A gives a y-intercept of 0, so line AB has equation y = x/3.", "从 A(0, 0) 到 B(3, 1)，纵坐标增加 1，横坐标增加 3。斜率是纵坐标的变化量除以横坐标的变化量，得到 1/3。由 A 点得 y 轴截距是 0，所以直线 AB 的方程是 y = x/3。")},
      {title:tr("직선 CD의 방정식", "Equation of line CD", "直线 CD 的方程"),
        line:tr("C(0, 10)에서 D(2, 9)까지는 y가 1만큼 감소하고 x가 2만큼 증가해요. 따라서 기울기는 −1/2이에요. C의 좌표에서 y절편이 10이므로 직선 CD의 방정식은 y = 10 − x/2이에요.", "From C(0, 10) to D(2, 9), y decreases by 1 and x increases by 2, so the slope is −1/2. Point C gives a y-intercept of 10, so line CD has equation y = 10 − x/2.", "从 C(0, 10) 到 D(2, 9)，纵坐标减少 1，横坐标增加 2，所以斜率是 −1/2。由 C 点得 y 轴截距是 10，因此直线 CD 的方程是 y = 10 − x/2。")},
      {title:tr("직사각형의 범위에서 교점 확인", "Check for intersections within the rectangle’s width", "在长方形的横坐标范围内确定交点"),
        line:tr("직사각형의 둘레에서는 15 ≤ x ≤ 16이고 3 ≤ y ≤ 5예요. x = 15를 대입하면 AB는 y = 5라서 왼쪽 위 꼭짓점 (15, 5)에 닿고, x > 15이면 y > 5라서 윗변보다 높아요. CD는 x = 15에서 y = 2.5이고, 오른쪽으로 갈수록 낮아져 15 ≤ x ≤ 16에서 항상 y < 3이에요. 따라서 둘레와 만나는 점은 (15, 5) 한 개예요.", "Every point on the rectangle has 15 ≤ x ≤ 16 and 3 ≤ y ≤ 5. Substituting x = 15 gives y = 5 on AB, the upper-left corner (15, 5). For x > 15, AB has y > 5. On CD, substituting x = 15 gives y = 2.5. CD decreases as x increases, so y < 3 throughout 15 ≤ x ≤ 16. The only intersection is therefore (15, 5).", "长方形边界上的点都满足 15 ≤ x ≤ 16 和 3 ≤ y ≤ 5。代入 x = 15，直线 AB 上的 y = 5，正好经过左上顶点 (15, 5)。当 x > 15 时，AB 上的 y > 5。把 x = 15 代入 CD，得 y = 2.5。因为 CD 随 x 增大而下降，所以在 15 ≤ x ≤ 16 内始终有 y < 3。因此唯一的交点是 (15, 5)。")}
    ]
  };
  problem.draw=(stage,i)=>plot({a:[[0,0],[3,1]],b:[[0,10],[2,9]],ab:x=>x/3,cd:x=>10-x/2,box:[15,3,16,5],zoom:stage>=2?[13,17,1,7]:[0,17,0,11],step:stage,cdProbe:stage===2,marked:stage?[[15,5,'(15, 5)',-10]]:[],name:stage?problem.steps[stage-1].title[i]:title[i],language:i});
  window.GFIELDStudyScenes=Object.freeze({...window.GFIELDStudyScenes,amc2023q7:problem});
  window.GFIELDStudy2023Geometry=(lang,worked=false)=>plot({a:[[0,1],[4,3]],b:[[0,8],[4,6]],ab:x=>1+x/2,cd:x=>8-x/2,box:[8,2,12,5],zoom:worked?[7,13,1,7]:[0,13,0,9],step:worked?2:0,marked:worked?[[8,5,'(8, 5)',-8],[8,4,'(8, 4)',15],[12,2,'(12, 2)',-8]]:[],name:title[['ko','en','zh-Hans'].indexOf(lang)]||title[0]});
})();
